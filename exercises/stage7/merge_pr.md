# Exercise: Merge a pull request

## Goal

Squash-merge your open PR `Add about page`, delete its branch, and pull the result so `about.md` is on your local `main`.

## Before you start

This exercise uses your practice repo. Open a **second terminal tab** (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab) and go to the repo:

```bash
cd ~/git-learn-practice
```

The PR from the last exercise must still be open. Check:

```bash
gh pr list
```

You should see `Add about page` on branch `add-about`.

## Steps

**1. Merge the PR.** This squashes the commit into `main` and deletes the branch.

```bash
gh pr merge add-about --squash --delete-branch
```

It prints three lines that start with a check mark: `Squashed and merged pull request ...#1 (Add about page)`, `Deleted local branch add-about and switched to branch main`, `Deleted remote branch add-about`.

You were on `add-about`, so `gh` switched you to `main` and ran `git pull --ff-only` for you. Your `main` is already up to date.

**2. Make sure you are on `main` and pull.**

```bash
git switch main
git pull
```

You should see `Already up to date.` That is fine: `gh` already pulled. If you merged on github.com instead, you see `Fast-forward` and `about.md | 3 +++`.

**3. Check the files.**

```bash
ls
```

`about.md` is in the list.

**4. Check the history.** The newest commit is `Add about page (#1)`, and the branch is gone.

```bash
git log --oneline -3
git branch
```

Only `main` is left in `git branch`.

**5.** Go back to the course window and press `v`.

## What the verifier checks

- Your practice repo `git-learn-practice` has a **merged** pull request from the branch `add-about`, titled `Add about page`.
- `about.md` is on your **local** `main`.

## If it fails

| What you see | Fix |
|--------------|-----|
| `no pull requests found for branch "add-about"` | The PR was already merged on the website, or you are in the wrong folder. Run `gh pr list --state all`. |
| `gh` asks "What merge method would you like to use?" | You left out `--squash`. Pick **Squash and merge** with the arrow keys. |
| The verifier says `Merge the PR: gh pr merge add-about --squash --delete-branch` | Run `gh pr list --state open`. If it is still open, run the merge command again. |
| The verifier says `about.md is not on your local main.` | Your `main` is behind. Run `git switch main` and `git pull`. |
| `error: Your local changes would be overwritten` on pull | You have uncommitted edits. Run `git status`, commit or restore them, then pull. |
| `fatal: not a git repository` | You are in the wrong folder. Run the `cd` command from "Before you start". |

## After you pass

Press `n` to move on.
