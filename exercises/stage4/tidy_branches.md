# Exercise: Delete the merged branches, keep the rest

## Goal

The folder has four branches: `main`, `add-footer`, `fix-typo` and `experiment`. Two of them are merged into `main`. Delete those two. Keep `experiment`, which has work that `main` does not.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab). Go to the exercise folder:

```bash
cd ~/learn_git_github/playground/tidy_branches
```

Press `x` in the course window any time to get a fresh copy of this folder.

## Steps

**1. See all branches.**

```bash
git branch -v
```

**2. Make sure you are on `main`.**

```bash
git switch main
```

**3. List the branches that are merged into `main`.**

```bash
git branch --merged
```

You should see `add-footer`, `fix-typo` and `main`. Ignore `main`.

**4. Delete the two merged branches.** Use the safe `-d`.

```bash
git branch -d add-footer fix-typo
```

**5. Try the safe delete on `experiment`, to see Git refuse.** Do not use `-D`.

```bash
git branch -d experiment
```

**6. Check what is left.** You should see `experiment` and `main`.

```bash
git branch
```

**7.** Go back to the course window and press `v`.

## What the verifier checks

- `add-footer` is gone.
- `fix-typo` is gone.
- `experiment` still exists, with its own commit that `main` does not have.
- `main` still has the `Add footer` commit.
- You are on `main`.

## If it fails

| What you see | Fix |
|--------------|-----|
| `error: the branch 'experiment' is not fully merged` (older git: `error: The branch 'experiment' is not fully merged.`) | That is correct. Do not delete `experiment`. |
| `error: cannot delete branch 'main' used by worktree at ...` | You tried to delete the branch you are on. Do not delete `main`. |
| You deleted `experiment` | Press `x` for a fresh copy, then do the steps again. |
| `error: branch 'add-footer' not found` | It is already deleted. Move on to the next branch. |

## After you pass

Press `n` to finish the stage. A short quiz follows.
