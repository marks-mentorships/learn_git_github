"""ShellVerifier — check the student's terminal work (files, answers, shell config).

Reads `shell_checks.rules` from the matching curriculum.yaml item and dispatches
each rule by `type`. One rule = one TestResult. Any rule may set `message:`,
shown when the rule fails.

    - id: my_exercise
      type: exercise
      verifier: shell
      shell_checks:
        rules:
          - {type: path_exists, path: playground/my_exercise/out.txt, kind: file}
          - {type: shell_output, cmd: "echo $EDITOR", expect: "^nano$", message: "Did you source ~/.zshrc?"}

          - {type: git_output, repo: playground/my_exercise, args: "log --format=%s", expect: "^Add notes$"}

Rule types: path_exists, path_absent, file_contains, file_mode, answer_equals,
shell_output, command_exists, git_output. Paths expand `~`; relative paths resolve against the repo root.
"""

import contextlib
import os
import re
import shlex
import signal
import stat
import subprocess
from pathlib import Path
from typing import Callable

from learn_engine import BaseVerifier, TestResult, VerifyResult, find_item_spec

ROOT = Path(os.environ.get("COURSE_ROOT", Path(__file__).parent.parent))
SHELL_TIMEOUT = 10  # seconds
# OSC (e.g. ESC]111ESC\ from terminal shell integration), CSI colour codes, other 2-byte escapes
_ESCAPES = re.compile(r"\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)|\x1b\[[0-?]*[ -/]*[@-~]|\x1b[@-Z\\-_]")
_RC_DONE = "TL_RC_DONE"  # printed to stderr after the rc files ran: what they print there is not the command's error


def _path(p: str) -> Path:
    return ROOT / os.path.expanduser(p)  # absolute paths ignore ROOT


def _result(rule: dict, name: str, ok: bool, fail_msg: str, why: str = "") -> list[TestResult]:
    """`why` goes under the rule's own message: the check got no answer, so the learner's work may be fine."""
    msg = rule.get("message", fail_msg) + (f"\n{why}" if why else "")
    return [TestResult(name=name, passed=ok, message="" if ok else msg)]


# ---------------------------------------------------------------------------
# Rule handlers: (rule, item_id) -> [TestResult]
# ---------------------------------------------------------------------------

def _check_path_exists(rule: dict, item_id: str) -> list[TestResult]:
    p, kind = _path(rule["path"]), rule.get("kind", "file")
    ok = p.is_dir() if kind == "dir" else p.is_file()
    return _result(rule, f"path_exists:{rule['path']}", ok, f"{kind} `{rule['path']}` not found")


def _check_path_absent(rule: dict, item_id: str) -> list[TestResult]:
    ok = not (_path(rule["path"]).exists() or _path(rule["path"]).is_symlink())
    return _result(rule, f"path_absent:{rule['path']}", ok, f"`{rule['path']}` should not exist")


def _check_file_contains(rule: dict, item_id: str) -> list[TestResult]:
    p = _path(rule["path"])
    ok = p.is_file() and re.search(rule["pattern"], p.read_text(errors="ignore"), re.M) is not None
    return _result(rule, f"file_contains:{rule['path']}", ok,
                   f"`{rule['path']}` is missing or does not match /{rule['pattern']}/")


def _check_file_mode(rule: dict, item_id: str) -> list[TestResult]:
    p, want = _path(rule["path"]), str(rule["mode"])
    got = format(stat.S_IMODE(p.stat().st_mode), "o") if p.exists() else None
    return _result(rule, f"file_mode:{rule['path']}", got == want,
                   f"`{rule['path']}` is mode {got}, expected {want}" if got else f"`{rule['path']}` not found")


def _check_answer_equals(rule: dict, item_id: str) -> list[TestResult]:
    p = ROOT / "answers" / f"{item_id}.txt"
    got = p.read_text(errors="ignore").strip() if p.is_file() else None
    ok = got == str(rule["expected"]).strip()
    return _result(rule, "answer_equals", ok,
                   f"answers/{item_id}.txt not found" if got is None else "answer does not match yet")


def _take_terminal_back() -> None:
    """Make the course the terminal's foreground program again, or its next prompt suspends it.

    A shell started with -i takes the terminal. If the last command replaces the shell, as gh does, nobody gives it back.
    """
    mask = signal.pthread_sigmask(signal.SIG_BLOCK, {signal.SIGTTOU})  # or the next line suspends the course itself
    with contextlib.suppress(OSError):  # not started from a terminal
        os.tcsetpgrp(0, os.getpgrp())
    signal.pthread_sigmask(signal.SIG_SETMASK, mask)


def _check_shell_output(rule: dict, item_id: str) -> list[TestResult]:
    name = f"shell_output:{rule['cmd']}"
    shell = os.environ.get("SHELL", "/bin/bash")
    try:  # -ilc: login + interactive, so the student's real rc file is loaded
        run = subprocess.run([shell, "-ilc", f"echo {_RC_DONE} >&2; {rule['cmd']}"], capture_output=True, text=True,
                             stdin=subprocess.DEVNULL, timeout=SHELL_TIMEOUT)
    except subprocess.TimeoutExpired:
        return _result(rule, name, False, f"`{rule['cmd']}` did not finish",
                       f"The command took longer than {SHELL_TIMEOUT}s. Is your network slow, or does your terminal start slowly?")
    except OSError as e:
        return _result(rule, name, False, f"`{rule['cmd']}` did not run", f"Could not run {shell}: {e}")
    finally:
        _take_terminal_back()
    out = _ESCAPES.sub("", run.stdout)  # rc files / terminal integration can prepend escape codes
    err = _ESCAPES.sub("", run.stderr.split(_RC_DONE)[-1]).strip()
    return _result(rule, name, re.search(rule["expect"], out, re.M) is not None,
                   f"`{rule['cmd']}` printed {out.strip()!r}, expected /{rule['expect']}/",
                   f"The command failed with: {err.splitlines()[0]}" if run.returncode and err else "")


def _check_command_exists(rule: dict, item_id: str) -> list[TestResult]:
    cmd = rule["command"]
    probe = {"type": "shell_output", "cmd": f"command -v {cmd} >/dev/null 2>&1 && echo TL_FOUND", "expect": "^TL_FOUND$",  # sentinel: rc files may print noise
             "message": rule.get("message", f"`{cmd}` is not installed (or not on your PATH)")}
    return [TestResult(name=f"command_exists:{cmd}", passed=r.passed, message=r.message)
            for r in _check_shell_output(probe, item_id)]


def _check_git_output(rule: dict, item_id: str) -> list[TestResult]:
    """Run `git -C <repo> <args>` (no shell) and match stdout. `repo` defaults to the course root.

    The ceiling stops git at playground/: an uninitialized playground/<id> must not find the
    course clone's own .git one level up and pass by accident.
    """
    repo = _path(rule.get("repo", "."))
    name = f"git_output:{rule['args']}"
    env = {**os.environ, "LC_ALL": "C", "GIT_TERMINAL_PROMPT": "0", "GIT_PAGER": "cat",
           "GIT_CEILING_DIRECTORIES": str((ROOT / "playground").resolve())}
    for var in ("GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"):
        env.pop(var, None)
    cmd = ["git", "--no-pager", "-c", "color.ui=never", "-C", str(repo), *shlex.split(rule["args"])]
    try:
        run = subprocess.run(cmd, capture_output=True, text=True, stdin=subprocess.DEVNULL,
                             env=env, timeout=SHELL_TIMEOUT)
    except subprocess.TimeoutExpired:
        return _result(rule, name, False, f"`git {rule['args']}` took longer than {SHELL_TIMEOUT}s")
    except OSError as e:
        return _result(rule, name, False, f"could not run git: {e}")
    out = run.stdout
    return _result(rule, name, re.search(rule["expect"], out, re.M) is not None,
                   f"`git {rule['args']}` in {rule.get('repo', '.')} printed {(out.strip() or run.stderr.strip())!r}, "
                   f"expected /{rule['expect']}/")


# ---------------------------------------------------------------------------
# Dispatch table
# ---------------------------------------------------------------------------

RuleHandler = Callable[[dict, str], list[TestResult]]

RULE_HANDLERS: dict[str, RuleHandler] = {
    "path_exists":    _check_path_exists,
    "path_absent":    _check_path_absent,
    "file_contains":  _check_file_contains,
    "file_mode":      _check_file_mode,
    "answer_equals":  _check_answer_equals,
    "shell_output":   _check_shell_output,
    "command_exists": _check_command_exists,
    "git_output":     _check_git_output,
}


class ShellVerifier(BaseVerifier):
    """Run the `shell_checks.rules` of the matching curriculum item."""

    def verify(self, exercise_path: str) -> VerifyResult:
        item = find_item_spec(ROOT, exercise_path)
        if not item or not item.get("shell_checks"):
            return VerifyResult(exercise_path=exercise_path, syntax_ok=True,
                                syntax_error="No shell_checks defined for this exercise in curriculum.yaml")
        tests: list[TestResult] = []
        for rule in item["shell_checks"].get("rules", []):
            handler = RULE_HANDLERS.get(rule.get("type"))
            if handler is None:
                tests.append(TestResult(f"unknown rule: {rule.get('type')}", False,
                                        f"No handler for rule type {rule.get('type')!r}"))
                continue
            try:
                tests.extend(handler(rule, item["id"]))
            except KeyError as e:
                tests.append(TestResult(rule["type"], False, f"rule is missing required field {e}"))
        return VerifyResult(exercise_path=exercise_path, syntax_ok=True, tests=tests)
