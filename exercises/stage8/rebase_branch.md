# Exercise: Rebase a branch onto main

## Goal

`add-search` has two commits. `main` moved on after it branched: it got a contact page and a footer. Rebase `add-search` onto `main`, so your two commits sit on top of `main`'s latest work in one straight line, with no merge commit.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab). Go to the exercise folder:

```bash
cd ~/learn_git_github/playground/rebase_branch
```

Press `x` in the course window any time to get a fresh copy of this folder.

## Steps

**1. Look at the fork.** Two lines start from `Add about page`.

```bash
git log --oneline --graph --all
```

```text
* 79c803a (main) Add footer
* bb23581 Add contact page
| * b9964cd (HEAD -> add-search) Add search styles
| * 5d904fe Add search page
|/
* 15b7505 Add about page
* 5dcd98d Add home page
```

**2. Make sure you are on `add-search`.** The branch that moves is the one you stand on.

```bash
git switch add-search
```

**3. Rebase onto `main`.**

```bash
git rebase main
```

```text
Successfully rebased and updated refs/heads/add-search.
```

**4. Look at the graph again.** One straight line. Your two commits have new hashes.

```bash
git log --oneline --graph --all
```

**5. Check what `add-search` has that `main` does not.** Only your two commits.

```bash
git log --oneline main..add-search
```

**6.** Go back to the course window and press `v`.

## What the verifier checks

- `main` is already inside `add-search` (nothing on `main` is missing from your branch).
- `add-search` has no merge commits.
- `add-search` has exactly two commits that `main` lacks: "Add search page" and "Add search styles".
- `main` has not moved. It still points at the commit "Add footer" it started on.

## If it fails

| What you see | Fix |
|--------------|-----|
| `Current branch main is up to date.` | You are on `main`. Run `git switch add-search`, then rebase. |
| The verifier says there is a merge commit | You ran `git merge main`. Press `x` and run `git rebase main` instead. |
| You are in the middle of a rebase (`git status` says "You are currently rebasing" or "interactive rebase in progress") | Run `git rebase --continue`, or `git rebase --abort` to start over. |
| The verifier says `main` has moved | You ran `git rebase add-search` while on `main`. That rebases `main`. Press `x`, run `git switch add-search`, then `git rebase main`. |
| `fatal: not a git repository` | You are in the wrong folder. Run the `cd` command from "Before you start". |

## After you pass

Press `n` to move on.
