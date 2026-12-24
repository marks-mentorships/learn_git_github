"""Load the course through learn_engine and check every item and every offline exercise.

Each offline exercise is seeded, must fail untouched, and must pass after tests/solutions/<id>.sh.
Runs in a temp course root that is itself a git repo (like a real clone), with a temp HOME
and global config, so the tests never touch your own ~/.gitconfig.
Parametrized by item id: `pytest tests/test_engine_smoke.py -k "add_commit or ignore_files"`.
"""

import os
import shutil
import subprocess
import sys
from pathlib import Path

import pytest
import yaml
from learn_engine import Course
from learn_engine.exercises import seed_exercise
from learn_engine.session import run_verifier
from typer.testing import CliRunner

from cli import main
from verifier import shell

ROOT = main.ROOT
SOLUTIONS = ROOT / "tests" / "solutions"
PRACTICE_REPO = "needs GitHub: checks the learner's own git-learn-practice repo with gh"
LIVE = {
    "ready_check": "needs GitHub: checks this computer's global git config and gh login",
    **dict.fromkeys(["practice_repo", "push_pull", "rejected_push", "first_pr",
                     "merge_pr", "close_issue", "actions_ci", "releases"], PRACTICE_REPO),
}
STAGES = yaml.safe_load((ROOT / "curriculum.yaml").read_text())["stages"]
EXERCISES = [i["id"] for s in STAGES for i in s["items"] if i["type"] == "exercise"]


def _load(root: Path) -> Course:
    return Course(root, name="git-learn", verifiers={"shell": shell.ShellVerifier},
                  playground=True, seed_env=main.SEED_ENV)


@pytest.fixture
def course(tmp_path, monkeypatch) -> Course:
    croot, home = tmp_path / "course", tmp_path / "home"
    home.mkdir()
    (home / ".gitconfig").write_text(  # a learner who passed ready_check
        "[user]\n\tname = Test Learner\n\temail = learner@example.com\n"
        "[init]\n\tdefaultBranch = main\n[pull]\n\trebase = false\n")
    for k, v in {"HOME": str(home), "GIT_CONFIG_GLOBAL": str(home / ".gitconfig"), "GIT_CONFIG_NOSYSTEM": "1",
                 "GIT_EDITOR": "true", "GIT_TERMINAL_PROMPT": "0", "SHELL": "/bin/bash", "LC_ALL": "C"}.items():
        monkeypatch.setenv(k, v)
    monkeypatch.delenv("COURSE_ROOT", raising=False)
    croot.mkdir()
    subprocess.run(["git", "init", "-q"], cwd=croot, check=True)  # the course clone is a repo too
    (croot / "answers").mkdir()
    shutil.copy(ROOT / "curriculum.yaml", croot)
    shutil.copytree(ROOT / "seed", croot / "seed")
    monkeypatch.setattr(shell, "ROOT", croot)
    return _load(croot)


def test_every_item_resolves():
    course = _load(ROOT)
    for item in course.items:
        assert item.lesson_path.is_file(), item.id
        if item.type == "exercise":
            assert item.exercise_path.is_file(), item.id
            assert item.hints, item.id
            assert item.verifier in course.verifiers, item.id


def test_list_command(tmp_path, monkeypatch):
    monkeypatch.setenv("STATE_DIR", str(tmp_path))
    result = CliRunner().invoke(main.app, ["list"])
    assert result.exit_code == 0 and "Welcome to Git and GitHub" in result.output


def test_missing_engine_says_how_to_install_it():
    run = subprocess.run([sys.executable, "-c", "import sys; sys.modules['learn_engine'] = None; import cli.main"],
                         cwd=ROOT, capture_output=True, text=True)
    assert run.returncode == 1
    assert "uv pip install -e ." in run.stderr and "Traceback" not in run.stderr


def test_cli_seeds_the_hashes_the_lessons_show(course):
    env = {**os.environ, "COURSE_ROOT": str(course.root), "STATE_DIR": str(course.root)}
    subprocess.run([sys.executable, "-m", "cli.main", "--go", "log_search"], cwd=ROOT, env=env,
                   stdin=subprocess.DEVNULL, check=True, capture_output=True)
    log = subprocess.run(["git", "log", "-1", "--format=%h"], cwd=course.root / "playground" / "log_search",
                         check=True, capture_output=True, text=True).stdout.strip()
    assert log in (ROOT / "lessons/stage2/log_search.md").read_text()


@pytest.mark.parametrize("item_id", [
    pytest.param(i, marks=pytest.mark.skip(reason=LIVE[i])) if i in LIVE else i for i in EXERCISES])
def test_solution(item_id, course):
    solution = SOLUTIONS / f"{item_id}.sh"
    assert solution.is_file(), f"missing tests/solutions/{item_id}.sh"
    item = course.get_item(item_id)
    assert seed_exercise(course, item), f"missing seed/{item_id}/"
    work = course.root / "playground" / item_id
    assert not (work / "setup.sh").exists()

    before = run_verifier(course, item)
    assert before.tests and not before.passed, "checks pass before the exercise is done"

    run = subprocess.run(["bash", str(solution)], cwd=work, capture_output=True, text=True,
                         env={**os.environ, "ANSWERS": str(course.root / "answers")}, timeout=60)
    assert run.returncode == 0, f"solution failed:\n{run.stdout}\n{run.stderr}"

    after = run_verifier(course, item)
    failed = [f"{t.name}: {t.message}" for t in after.failed_tests]
    assert after.passed, "checks fail after the solution:\n" + "\n".join(failed)


SOLVED = SOLUTIONS / "blocked_push.sh"


@pytest.mark.parametrize("script, first_message", [
    pytest.param("cd laptop; git push", "A new commit that deletes it does not help", id="nothing_changed"),
    pytest.param("cd laptop; git rm -q data/raw.csv; git commit -qm 'Remove raw export'; git push",
                 "A new commit that deletes it does not help", id="deleted_in_a_new_commit"),
    pytest.param("cd laptop; git rebase -q --onto origin/main c81506c main; git push",
                 "You removed a whole commit", id="dropped_the_commit"),
    pytest.param(SOLVED.read_text().split("git rm")[0], "git rm --cached data/raw.csv", id="stopped_with_the_file_still_in"),
    pytest.param(SOLVED.read_text().split("git rebase --continue")[0], "run git rebase --continue", id="rebase_left_open"),
    pytest.param(SOLVED.read_text().split("git rm")[0].replace("cd laptop", "cd laptop; git rm -q --cached data/raw.csv; git commit -qm 'Remove raw export'"),
                 "If Git said data/raw.csv would be overwritten, press x", id="stopped_on_the_untracked_file"),
    pytest.param(SOLVED.read_text().split("git add .gitignore")[0] + "git push -q", "Run git add .gitignore", id="ignore_not_committed"),
    pytest.param(SOLVED.read_text().split("git push")[0], "Run git push", id="only_the_push_is_left"),
])
def test_blocked_push_says_the_next_step(script, first_message, course):
    item = course.get_item("blocked_push")
    seed_exercise(course, item)
    subprocess.run(["bash", "-c", script], cwd=course.root / "playground" / "blocked_push", capture_output=True, timeout=60)
    messages = [t.message for t in run_verifier(course, item).failed_tests]
    assert first_message in messages[0]
    # "start again" throws work away: say it only to a learner who lost a commit
    assert any("start again" in m for m in messages) == ("whole commit" in first_message)
