# Exercise: Add a CI workflow

## Goal

Add `.github/workflows/ci.yml` to `git-learn-practice`. It runs on every push and checks that `README.md` and `CONTRIBUTING.md` exist. Push it to `main` and wait for a green tick.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab). This exercise uses your practice repo, not the playground:

```bash
cd ~/git-learn-practice
```

Inside this folder, `gh` talks to your practice repo by itself. There is no seeded folder, so `x` has nothing to reset.

## Steps

**1. Start from an up-to-date `main`.**

```bash
git switch main
git pull
```

**2. Make the workflow folder.**

```bash
mkdir -p .github/workflows
```

**3. Write the workflow.** Paste the whole block. The spaces matter.

```bash
cat > .github/workflows/ci.yml <<'EOF'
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
EOF
```

**4. Commit and push.**

```bash
git add .github/workflows/ci.yml
git commit -m "Add CI workflow"
git push
```

**5. Watch the run.** Wait a few seconds after the push, then run:

```bash
gh run watch
```

Pick the top run with the arrow keys and press **Enter**. It ends with a tick when the run passes.

**6. Check the list.**

```bash
gh run list --limit 3
```

The top row should show a tick, the workflow `CI` and the branch `main`.

**7.** Go back to the course window and press `v`.

## What the verifier checks

- `.github/workflows/ci.yml` exists in `~/git-learn-practice`.
- The newest run of `ci.yml` on `main`, in your `git-learn-practice` repo on GitHub, ended with the result `success`.

## If it fails

| What you see | Fix |
|--------------|-----|
| `gh run list` prints nothing | Wait ten seconds and try again. If it is still empty, check that the file is at `.github/workflows/ci.yml` and that you ran `git push`. |
| The run shows `X` | Run `gh run view --log-failed` and read the last line. If the failing command is `test -f CONTRIBUTING.md`, that file is not on `main`: finish the `close_issue` exercise and run `git pull`. |
| The run fails at once with a "workflow file issue" | A tab or a wrong indent in the YAML. Compare the file with step 3, fix it, and push again. |
| `refusing to allow an OAuth App to create or update workflow` | Run `gh auth refresh -s workflow`, then `git push` again. |
| The verifier says `The newest ci.yml run on main has not passed.` and `gh run list` prints nothing | The run does not exist yet, or it is not on `main`. Run `git branch --show-current` and `git push origin main`. |
| The verifier says `The newest ci.yml run on main has not passed.` and `gh run list` shows a `*` | The run is still going. Wait until `gh run list` shows a tick, then press `v`. |
| The verifier says `Save the workflow as .github/workflows/ci.yml inside ~/git-learn-practice.` | The file is missing or in the wrong place. Check it with `ls ~/git-learn-practice/.github/workflows`. |

## After you pass

Press `n` to move on.
