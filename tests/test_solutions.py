"""Seed each local exercise, check it fails, run tests/solutions/<id>.sh, check it passes.

Runs in a temp course root that is itself a git repo (like a real clone), with a temp HOME
and global config, so the tests never touch your own ~/.gitconfig.
Parametrized by item id: `pytest tests/test_solutions.py -k "add_commit or ignore_files"`.
"""

import os
import shutil
import subprocess
from pathlib import Path
from types import SimpleNamespace

import pytest
import yaml

from cli import curriculum
from verifier import shell

ROOT = Path(__file__).resolve().parent.parent
SOLUTIONS = ROOT / "tests" / "solutions"
# Exercises about the learner's own machine or GitHub account: no offline solution.
NO_SOLUTION = {"ready_check", "practice_repo", "push_pull", "rejected_push",
               "first_pr", "merge_pr", "close_issue", "actions_ci", "releases"}
STAGES = yaml.safe_load((ROOT / "curriculum.yaml").read_text())["stages"]
EXERCISES = [i for s in STAGES for i in s["items"] if i["type"] == "exercise" and i["id"] not in NO_SOLUTION]


@pytest.fixture
def course(tmp_path, monkeypatch):
    croot, home = tmp_path / "course", tmp_path / "home"
    home.mkdir()
    (home / ".gitconfig").write_text(  # a learner who passed ready_check
        "[user]\n\tname = Test Learner\n\temail = learner@example.com\n"
        "[init]\n\tdefaultBranch = main\n[pull]\n\trebase = false\n")
    for k, v in {"HOME": str(home), "GIT_CONFIG_GLOBAL": str(home / ".gitconfig"), "GIT_CONFIG_NOSYSTEM": "1",
                 "GIT_EDITOR": "true", "GIT_TERMINAL_PROMPT": "0", "SHELL": "/bin/bash", "LC_ALL": "C"}.items():
        monkeypatch.setenv(k, v)
    croot.mkdir()
    subprocess.run(["git", "init", "-q"], cwd=croot, check=True)  # the course clone is a repo too
    (croot / "answers").mkdir()
    monkeypatch.setattr(shell, "ROOT", croot)
    monkeypatch.setattr(curriculum, "SEED_DIR", ROOT / "seed")
    monkeypatch.setattr(curriculum, "PLAYGROUND", croot / "playground")
    monkeypatch.setattr(curriculum, "ANSWERS_DIR", croot / "answers")
    return croot


def _checks(item: dict) -> list:
    tests = []
    for rule in item["shell_checks"]["rules"]:
        tests += shell.RULE_HANDLERS[rule["type"]](rule, item["id"])
    return tests


@pytest.mark.parametrize("item", EXERCISES, ids=[i["id"] for i in EXERCISES])
def test_solution(item, course):
    solution = SOLUTIONS / f"{item['id']}.sh"
    assert solution.is_file(), f"missing tests/solutions/{item['id']}.sh"
    assert curriculum.seed_exercise(SimpleNamespace(id=item["id"], type="exercise")), f"missing seed/{item['id']}/"
    work = course / "playground" / item["id"]
    assert not (work / "setup.sh").exists()

    before = _checks(item)
    assert before and not all(t.passed for t in before), "checks pass before the exercise is done"

    run = subprocess.run(["bash", str(solution)], cwd=work, capture_output=True, text=True,
                         env={**os.environ, "ANSWERS": str(course / "answers")}, timeout=60)
    assert run.returncode == 0, f"solution failed:\n{run.stdout}\n{run.stderr}"

    failed = [f"{t.name}: {t.message}" for t in _checks(item) if not t.passed]
    assert not failed, "checks fail after the solution:\n" + "\n".join(failed)
    shutil.rmtree(work, ignore_errors=True)
