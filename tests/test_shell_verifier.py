"""One pass + one fail test per ShellVerifier rule type."""

import pytest

from verifier import shell
from verifier.shell import RULE_HANDLERS


@pytest.fixture(autouse=True)
def root(tmp_path, monkeypatch):
    monkeypatch.setattr(shell, "ROOT", tmp_path)
    return tmp_path


def run(rule, item_id="demo"):
    (res,) = RULE_HANDLERS[rule["type"]](rule, item_id)
    return res


def test_path_exists_pass(root):
    (root / "d").mkdir()
    (root / "d" / "f.txt").write_text("x")
    assert run({"type": "path_exists", "path": "d/f.txt"}).passed
    assert run({"type": "path_exists", "path": "d", "kind": "dir"}).passed


def test_path_exists_fail_and_message(root):
    (root / "d").mkdir()
    r = run({"type": "path_exists", "path": "d", "kind": "file", "message": "make it a file"})
    assert not r.passed and r.message == "make it a file"
    assert not run({"type": "path_exists", "path": "nope"}).passed


def test_path_exists_expands_tilde(root, monkeypatch):
    monkeypatch.setenv("HOME", str(root))
    (root / "a.txt").write_text("x")
    assert run({"type": "path_exists", "path": "~/a.txt"}).passed


def test_path_absent(root):
    (root / "gone.txt").write_text("x")
    assert not run({"type": "path_absent", "path": "gone.txt"}).passed
    (root / "gone.txt").unlink()
    assert run({"type": "path_absent", "path": "gone.txt"}).passed


def test_file_contains(root):
    (root / "rc").write_text("alias ll='ls -l'\n")
    assert run({"type": "file_contains", "path": "rc", "pattern": r"^alias ll="}).passed
    assert not run({"type": "file_contains", "path": "rc", "pattern": r"^alias la="}).passed
    assert not run({"type": "file_contains", "path": "missing", "pattern": "x"}).passed


def test_file_mode(root):
    f = root / "run.sh"
    f.write_text("#!/bin/sh\n")
    f.chmod(0o644)
    assert not run({"type": "file_mode", "path": "run.sh", "mode": "755"}).passed
    f.chmod(0o755)
    assert run({"type": "file_mode", "path": "run.sh", "mode": "755"}).passed
    assert not run({"type": "file_mode", "path": "missing", "mode": "755"}).passed


def test_answer_equals(root):
    rule = {"type": "answer_equals", "expected": "42"}
    assert not run(rule).passed  # no answer file yet
    (root / "answers").mkdir()
    (root / "answers" / "demo.txt").write_text("41\n")
    assert not run(rule).passed
    (root / "answers" / "demo.txt").write_text("  42\n\n")
    assert run(rule).passed


@pytest.fixture
def fake_home(root, monkeypatch):
    """Real bash, but with HOME pointing at a temp dir holding a fake rc file."""
    (root / ".bash_profile").write_text("export TL_TEST=hello\nexport PATH=\"$HOME/bin:$PATH\"\n")
    (root / "bin").mkdir()
    (root / "bin" / "mytool").write_text("#!/bin/sh\n")
    (root / "bin" / "mytool").chmod(0o755)
    monkeypatch.setenv("HOME", str(root))
    monkeypatch.setenv("SHELL", "/bin/bash")


def test_shell_output(fake_home):
    assert run({"type": "shell_output", "cmd": "echo $TL_TEST", "expect": "^hello$"}).passed
    r = run({"type": "shell_output", "cmd": "echo $TL_TEST", "expect": "^bye$", "message": "rc not loaded"})
    assert not r.passed and r.message == "rc not loaded"


def test_shell_output_timeout(fake_home, monkeypatch):
    monkeypatch.setattr(shell, "SHELL_TIMEOUT", 1)
    r = run({"type": "shell_output", "cmd": "sleep 5", "expect": "."})
    assert not r.passed and "took longer" in r.message


def test_command_exists(fake_home):
    assert run({"type": "command_exists", "command": "mytool"}).passed
    r = run({"type": "command_exists", "command": "no_such_tool_xyz"})
    assert not r.passed and "no_such_tool_xyz" in r.message


def test_escape_noise_is_stripped(fake_home, root):
    # some terminals' shell integration prints ESC]111ESC\ before output
    with open(root / ".bash_profile", "a") as f:
        f.write("printf '\\033]111\\033\\\\'\n")
    assert run({"type": "command_exists", "command": "mytool"}).passed
    assert run({"type": "shell_output", "cmd": "echo $TL_TEST", "expect": "^hello$"}).passed


def test_verify_dispatch_end_to_end(root, monkeypatch):
    (root / "curriculum.yaml").write_text(
        "stages:\n- id: s\n  title: S\n  items:\n  - id: demo\n    type: exercise\n"
        "    exercise: ex/demo.html\n    verifier: shell\n    shell_checks:\n      rules:\n"
        "        - {type: path_exists, path: f.txt}\n        - {type: bogus}\n        - {type: file_mode, path: f.txt}\n"
    )
    monkeypatch.setattr(shell, "CURRICULUM_PATH", root / "curriculum.yaml")
    (root / "ex").mkdir()
    (root / "ex" / "demo.html").write_text("")
    res = shell.ShellVerifier().verify(str(root / "ex" / "demo.html"))
    assert [t.passed for t in res.tests] == [False, False, False]
    assert "unknown rule: bogus" in res.tests[1].name
    assert "missing required field" in res.tests[2].message


def _git(*args, cwd):
    import subprocess
    env = {"GIT_AUTHOR_NAME": "T", "GIT_AUTHOR_EMAIL": "t@x", "GIT_COMMITTER_NAME": "T",
           "GIT_COMMITTER_EMAIL": "t@x", "GIT_CONFIG_GLOBAL": "/dev/null", "GIT_CONFIG_NOSYSTEM": "1",
           "PATH": "/usr/bin:/bin:/usr/local/bin:/opt/homebrew/bin"}
    subprocess.run(["git", *args], cwd=cwd, env=env, check=True, capture_output=True)


def test_git_output(root):
    repo = root / "playground" / "demo"
    repo.mkdir(parents=True)
    _git("init", "-q", "-b", "main", cwd=repo)
    (repo / "a.txt").write_text("a\n")
    _git("add", "a.txt", cwd=repo)
    _git("commit", "-qm", "Add a", cwd=repo)
    rule = {"type": "git_output", "repo": "playground/demo", "args": "log --format=%s"}
    assert run({**rule, "expect": "^Add a$"}).passed
    r = run({**rule, "expect": "^Add b$", "message": "commit b"})
    assert not r.passed and r.message == "commit b"
    assert run({"type": "git_output", "repo": "playground/demo", "args": "status --porcelain",
                "expect": r"\A\s*\Z"}).passed  # empty-output idiom


def test_git_output_does_not_walk_up_into_course_clone(root):
    # the course root is itself a git repo (a clone); an uninitialized exercise folder must not see it
    _git("init", "-q", "-b", "main", cwd=root)
    (root / "playground" / "fresh").mkdir(parents=True)
    r = run({"type": "git_output", "repo": "playground/fresh", "args": "rev-parse --is-inside-work-tree",
             "expect": "^true$"})
    assert not r.passed
    assert not run({"type": "git_output", "repo": "playground/missing", "args": "status", "expect": "."}).passed
