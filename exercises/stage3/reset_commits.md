# Exercise: Remove a broken experiment

## Goal

The last two commits on `main` are a broken experiment. Remove them completely: the commits, the staged changes and the files they added. The branch must end at `Add tax column`.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows: **Ctrl + Shift + D**, which duplicates your Ubuntu tab).

```bash
cd ~/learn_git_github/playground/reset_commits
git log --oneline
ls
```

You should see five commits and a file `layout.md`.

## Steps

**1. Find the good commit.** It is the last one before the two `Experiment` commits. Count how many commits you want to remove.

```bash
git log --oneline
```

**2. Reset the branch back, throwing the experiment away.**

```bash
git reset --hard HEAD~2
```

**3. Check the result.**

```bash
git log --oneline
git status
ls
```

You should see three commits, a clean folder, and no `layout.md`.

**4.** Go back to the course window and press `v`.

## What the verifier checks

- The newest commit on `main` is `Add tax column`.
- No commit starting with `Experiment` is left on `main`.
- `git status` is clean: nothing staged, nothing modified, no untracked files.
- `layout.md` is gone from the folder.
- `budget.csv` has the good tax numbers.

## If it fails

| What you see | Fix |
|---|---|
| `layout.md` is still listed, status shows `??` | You used `--mixed`, which keeps the files. Press `x` for a fresh copy and use `--hard`. |
| Status shows `M` and `A` in the first column (staged) | You used `--soft`, which keeps the changes staged. Run `git reset --hard HEAD` to clear them. |
| Only one Experiment commit is gone | Run `git reset --hard HEAD~1` once more. |
| Too many commits are gone | Press `x` for a fresh copy and count again. |

## After you pass

Press `x` any time you want a fresh copy of the playground folder. Press `n` to move on.
