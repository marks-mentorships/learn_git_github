# Exercise: Close an issue with a PR

## Goal

Create the issue `Add a contributing guide`. Fix it with a PR from a branch called `add-contributing`, and merge the PR so GitHub closes the issue by itself.

## Before you start

This exercise uses your practice repo. Open a **second terminal tab** (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab) and go to the repo:

```bash
cd ~/git-learn-practice
```

You should be on `main` with `about.md` in the folder (from the last exercise).

## Steps

**1. Create the issue.**

```bash
gh issue create --title "Add a contributing guide" --body "New contributors need to know how to send a change."
```

**2. Write down the issue number.** It is the last part of the address `gh` prints. Issues and PRs share numbers, so it may not be `1`. In the next steps, replace `N` with your number.

**3. Start from an up-to-date `main`, and make the branch.**

```bash
git switch main && git pull
git switch -c add-contributing
```

**4. Write `CONTRIBUTING.md`, commit and push.**

```bash
printf '# Contributing\n\n1. Make a branch.\n2. Open a pull request.\n3. Wait for a review.\n' > CONTRIBUTING.md
git add CONTRIBUTING.md
git commit -m "Add contributing guide"
git push -u origin add-contributing
```

**5. Open the PR.** The body carries the keyword. Replace `N` with your issue number.

```bash
gh pr create --title "Add contributing guide" --body "Adds CONTRIBUTING.md. Closes #N"
```

**6. Merge it and pull.**

```bash
gh pr merge add-contributing --squash --delete-branch
git switch main
git pull
```

**7. Check the issue.** It should say `CLOSED`.

```bash
gh issue view N --json state --jq .state
```

**8.** Go back to the course window and press `v`.

## What the verifier checks

- An issue titled `Add a contributing guide` in your practice repo is **closed**, and a pull request closed it.
- `CONTRIBUTING.md` is on your **local** `main`.

## If it fails

| What you see | Fix |
|--------------|-----|
| The verifier adds a second line: `The command failed with: ...` or `The command took longer than 10s.` | The check got no answer from GitHub, so your work may be fine. Fix what that line names (for example, log in with `gh auth login`), then press `v` again. |
| The verifier says `No closed issue "Add a contributing guide" that a PR closed.` and the issue is not closed | Run `gh issue view N`. If it is `OPEN`, check the PR body with `gh pr view add-contributing`: it needs `Closes #N` with your number. |
| The same message, but the issue is closed | You closed it by hand, or the PR body had no keyword. Reopen it with `gh issue reopen N`, then add a new branch and PR with `Closes #N`. |
| The PR body is wrong and the PR is still open | Fix it: `gh pr edit add-contributing --body "Adds CONTRIBUTING.md. Closes #N"`. |
| The PR merged but the issue is still open | The PR may not have merged into `main`. Run `gh pr view add-contributing --json baseRefName --jq .baseRefName`. It must say `main`. |
| The verifier says `CONTRIBUTING.md is not on your local main.` | Run `git switch main` and `git pull`. |
| `gh pr create` fails with "No commits between main and add-contributing" | You did not commit. Run steps 4 again. |
| `fatal: not a git repository` | You are in the wrong folder. Run the `cd` command from "Before you start". |

## After you pass

Press `n` to move on.
