# GitHub Actions: a check on every push

So far you ran every check by hand: `git status`, `git log`, a look at the file. **GitHub Actions** is GitHub's robot. You write down what to check, and GitHub runs it for you on every push.

A check that runs by itself on every change is called **continuous integration**, or **CI**. A broken change shows up in minutes, not weeks.

![Four boxes left to right: you run git push origin main, GitHub sees a push event, a fresh runner called ubuntu-latest runs ci.yml (highlighted), and a green tick means the run passed.](../../images/stage11/actions_ci/01_push_to_run.png)

Some words you will see:

- A **workflow** is one YAML file that describes what to run.
- An **event** is what starts it: a push, a pull request, a timer.
- A **job** is a group of steps that run on one machine.
- A **runner** is the machine GitHub gives the job. It starts empty and is thrown away after the run.
- A **run** is one execution of a workflow.

Private repos on the Free plan get a monthly allowance of free Actions time, and public repos run free. The workflow below takes seconds, so it will not cost you anything.

## Where the file goes

GitHub only looks in one folder: `.github/workflows/` at the top of the repo. Every `.yml` file there is a workflow. The name of the file is up to you. This course uses `ci.yml`.

## The file, line by line

```yaml
name: CI
on: [push, pull_request]
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - name: Check files
        run: |
          test -f README.md
          test -f CONTRIBUTING.md
```

![The ci.yml file on the left with a note for each line on the right: name is shown in the Actions tab, on says when it runs and is highlighted, the job called check, runs-on is the machine, checkout copies the repo, and each command must exit 0.](../../images/stage11/actions_ci/02_yaml_lines.png)

- `name: CI` is the label you see in the Actions tab and in `gh run list`.
- `on: [push, pull_request]` lists the events. A push to any branch starts a run, and so does opening or updating a pull request.
- `jobs:` holds the jobs. This file has one, named `check`. You pick the name. Remember it: branch rules call it a **status check** and use this name.
- `runs-on: ubuntu-latest` picks the runner: a fresh Linux machine.
- `uses: actions/checkout@v7` runs a ready-made **action**. This one copies your repo onto the runner. Without it the machine is empty and has no `README.md`. `@v7` is the newest major version at the time of writing. Older versions such as `@v4` still run.
- `run:` gives shell commands. The `|` means "several lines follow".
- `test -f README.md` succeeds when the file exists. It prints nothing. A command that ends with **exit code 0** passes. Any other code fails the step and the run.

YAML uses spaces to show structure. Indent with spaces, never tabs. Two spaces per level is the habit.

## Watch a run

After you push, GitHub starts the run within seconds.

```bash
gh run list --limit 3
```

```
STATUS  TITLE            WORKFLOW  BRANCH  EVENT  ID           ELAPSED  AGE
*       Add CI workflow  CI        main    push   49912345678  3s       3s
```

![A gh run list table with three rows: a star for still running, a cross for failed on the highlighted row Break the check, and a tick for passed on Add CI workflow. A legend explains the three symbols.](../../images/stage11/actions_ci/03_run_list.png)

- `*` means the run is still going. A tick means it passed. `X` means it failed.
- The newest run is the top row. Your IDs and times will differ.

To follow one run until it ends:

```bash
gh run watch
```

`gh` asks which run. Pick the top one with the arrow keys and press **Enter**. It redraws the steps as they finish. Add `--exit-status` and the command ends with a failure code when the run fails.

To see the run on github.com:

```bash
gh run view --web
```

You can also open the **Actions** tab of the repo.

## When a run fails

A failed run is normal. It is the whole point of CI. Say you change the check to `test -f LICENSE` and push. The repo has no `LICENSE` file, so the step fails. You get an email from GitHub, and `gh run list` shows `X`.

Print only the failed steps:

```bash
gh run view --log-failed
```

`gh` asks which run. Pick the failed one.

```
check	Check files	2026-12-17T09:12:03.4521873Z ##[group]Run test -f LICENSE
check	Check files	2026-12-17T09:12:03.4523011Z test -f LICENSE
check	Check files	2026-12-17T09:12:03.4559290Z shell: /usr/bin/bash -e {0}
check	Check files	2026-12-17T09:12:03.4560122Z ##[endgroup]
check	Check files	2026-12-17T09:12:03.4781204Z ##[error]Process completed with exit code 1.
```

![A gh run view --log-failed output with five lines. Each line starts with the job check and the step Check files. The last line, ##[error] Process completed with exit code 1, is highlighted, and an arrow marks test -f LICENSE as the command that ran.](../../images/stage11/actions_ci/04_failed_log.png)

Read it from the bottom.

1. The last line, `##[error]`, says the step failed with exit code 1.
2. The lines above it show the command that ran: `##[group]Run ...` and the line after it.
3. The first two columns are the **job** (`check`) and the **step** (`Check files`).

Fix the file, commit, and push. A new run starts. Runs never change after the fact: each push makes a new one.

## Common mistakes

- **The file is in the wrong folder.** It must be `.github/workflows/ci.yml` at the top of the repo. A typo such as `.github/workflow/` makes GitHub ignore it, and `gh run list` stays empty.
- **A tab in the YAML.** YAML does not allow tabs. GitHub shows a failed run with a "workflow file issue" note and no logs. Replace tabs with spaces.
- **Wrong indentation.** `steps:` must sit under the job, and each `- ` item under `steps:`. Compare with the file above.
- **No `actions/checkout` step.** The runner has no files, so `test -f README.md` fails.
- **Forgot to push.** A commit on your laptop starts nothing. Run `git push`.
- **Push rejected for a missing `workflow` scope.** This happens when `git` pushes over HTTPS with a `gh` login that lacks the scope. Run `gh auth refresh -s workflow`, then push again.

Press `n` and do the exercise.
