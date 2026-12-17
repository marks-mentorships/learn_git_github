# Exercise: Merge a branch with a fast-forward

## Goal

The branch `fix-typo` has two commits that fix typos. `main` has not moved. Merge `fix-typo` into `main` so that `main` has the fixes and no merge commit is made.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab). Go to the exercise folder:

```bash
cd ~/learn_git_github/playground/merge_fast_forward
```

Press `x` in the course window any time to get a fresh copy of this folder.

## Steps

**1. See the two branches.** `fix-typo` should be two commits ahead of `main`.

```bash
git log --oneline --graph --all
```

```
* 86b1355 (fix-typo) Fix typo on about page
* ff7080e Fix typo on home page
* 68226c4 (HEAD -> main) Add about page
* c6c33db Add home page
```

**2. Make sure you are on `main`.** The receiving branch is the one you stand on.

```bash
git switch main
```

**3. Merge `fix-typo`.**

```bash
git merge fix-typo
```

Look for the word `Fast-forward` in the output.

**4. Look at the history again.** It should be one straight line.

```bash
git log --oneline --graph --all
```

**5.** Go back to the course window and press `v`.

## What the verifier checks

- `main` has every commit that `fix-typo` has.
- `fix-typo` has every commit that `main` has.
- `main` has no merge commit.
- The newest commit on `main` is `Fix typo on about page`.

## If it fails

| What you see | Fix |
|--------------|-----|
| `Already up to date.` | You merged from the wrong side. Run `git switch main`, then `git merge fix-typo`. |
| `merge: fix-typ - not something we can merge` | Typo in the branch name. Run `git branch` and copy it. |
| The verifier says there is a merge commit | You used `--no-ff`, or the history changed. Press `x` and run `git merge fix-typo` on `main`. |
| An editor opened | The merge was not a fast-forward. Press `x` and start fresh. |

## After you pass

Press `n` to move on.
