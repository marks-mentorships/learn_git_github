# Course card: Learn Git and GitHub

Git and GitHub for learners who finished the terminal course and know no Git. The learner types Git commands in a second terminal tab, in a practice repo. The course checks the end state of that repo, an answer in `answers/<id>.txt`, or the learner's GitHub account.

- **Command:** `git-learn`, installed in the course's `.venv`. From your shell, run it as `.venv/bin/git-learn`. If `.venv` is missing, the learner has not installed the course yet: send them to "Before you start" in `README.md`.
- **Stages and place:** `.venv/bin/git-learn list`. `>>` marks the item the course is on. Its id is the first line of `progress.txt` after the warning (no file yet: the first item).
- **Files of an item:** exercise page `exercises/stageN/<id>.md`, with the task under `## Goal`. Hints `hints/stageN/<id>.md`. Lesson pages `lessons/stageN/<id>.md` (not the `.html`). The learner's repo is `playground/<id>/` (built when the course screen shows the item). The 8 GitHub exercises of Stages 6, 7 and 11 use `~/git-learn-practice` and a private repo on the learner's account.
- **The page gives the commands:** every exercise page lists them under `## Steps`. So ask the learner what a step will change before they type it, and what `git status` or `git log` will show after.
- **Check:** `.venv/bin/git-learn verify`. It checks only the item the course is on. It exits with 0 on a fail too: read the `PASS` and `FAIL` lines. A pass is saved in the learner's progress. For a GitHub exercise and for `ready_check` the check calls `gh` with the learner's login and needs the internet.
- **See what the learner did:** you cannot see their terminal tab. Ask them to paste the command and what it printed. Look with read-only commands: `git -C playground/<id> status`, `log --oneline --graph --all`, `show`, `diff`. If `playground/<id>/.git` is missing, Git answers for the course clone instead. Do not dig an answer out of the history for them.
- **Never do the work for them:** run no Git or `gh` command that changes a repo, the learner's `~/.gitconfig` or their GitHub account. Never change `playground/`, `answers/` or `~/git-learn-practice`.
- **Must be running:** nothing.
- **Move to another item:** the learner types `git-learn --go <number from list>` in the course tab. Do not run it yourself: it opens the course screen. A jump to a `playground/` exercise is safe once `ready_check` in Stage 0 passes. The GitHub exercises build on each other: take them in order.
- **Skill map:** 10 lines. "Setup and first repo" is Stages 0 and 1. Stages 2 to 8 have one line each. "Rescue and power tools" is Stages 9 and 10. Stage 11 is the last line.
- **Closed, never open:** `tests/` (the solutions are in `tests/solutions/`), `seed/` (its `setup.sh` scripts build the histories), `curriculum.yaml` (it holds the expected answers), and the `answer` and `explanation` lines in `quiz/`.
- **Your eyes only, never show or reword:** `hints/` (Hint 3 gives the commands) and the quiz prompts. Read prompts only with `grep "prompt:" quiz/stageN.yaml`, and change the details when you use one.
- **Open:** `README.md`, `GLOSSARY.md`, `lessons/`, `exercises/`, `playground/`, `answers/`.
