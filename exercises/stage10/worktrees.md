# Exercise: Fix a bug in a second worktree

## Goal

You are halfway through an edit to `about.txt` on `main`. The menu has a typo (`Capuccino`) that must be fixed on the branch `hotfix`. Make a worktree for `hotfix` in a folder next to `app`, fix the typo there, and commit it. Do not touch your half-done edit.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab). Go to the exercise folder, then into the repo:

```bash
cd ~/learn_git_github/playground/worktrees/app
```

Press `x` in the course window any time to get a fresh copy of the whole `worktrees` folder.

## Steps

**1. Look at where you are.** You are on `main` with an edit you do not want to commit yet. The branch `hotfix` exists.

```bash
git status -sb
git branch
```

```
## main
 M about.txt
```

**2. Add a worktree for `hotfix`.** The new folder will be `playground/worktrees/hotfix`, next to `app`.

```bash
git worktree add ../hotfix hotfix
```

**3. List the worktrees.** You should see two lines.

```bash
git worktree list
```

**4. Go into the new folder.** Check the branch, then open `menu.txt`.

```bash
cd ../hotfix
git status -sb
cat menu.txt
```

**5. Fix the typo.** Change `Capuccino` to `Cappuccino` with `nano menu.txt` (save with **Ctrl + O**, **Enter**, exit with **Ctrl + X**). Or replace the whole file at once:

```bash
printf 'Espresso 2.50\nCappuccino 3.50\nLatte 3.80\n' > menu.txt
git diff
```

**6. Commit the fix.** The message must be exactly `Fix cappuccino typo`. Your hash will differ from the one in the book.

```bash
git commit -am "Fix cappuccino typo"
```

**7. Go back and check that your edit is still there.** `about.txt` is still modified. You never stashed anything. Leave the worktree in place.

```bash
cd ../app
git status -sb
git log --oneline hotfix
```

**8.** Go back to the course window and press `v`.

## What the verifier checks

- `git worktree list` shows a worktree at `playground/worktrees/hotfix`.
- That worktree has the branch `hotfix` checked out.
- The newest commit on `hotfix` has the subject `Fix cappuccino typo`.

## If it fails

| What you see | Fix |
|--------------|-----|
| `fatal: not a git repository` | You are not inside `app`. Run `cd ~/learn_git_github/playground/worktrees/app`. |
| `fatal: ... is already used by worktree` | The worktree exists already. Run `git worktree list` and use that folder. |
| `fatal: '../hotfix' already exists` | A folder with that name is in the way. Press `x` for a fresh copy and start again. |
| The verifier says the worktree is missing | Run `git worktree add ../hotfix hotfix` from inside `app`, not from `worktrees`. |
| The verifier says the subject is wrong | Run `git commit --amend -m "Fix cappuccino typo"` inside `../hotfix`. |
| `nothing to commit` | The file was not changed. Fix `menu.txt` first, then run `git commit -am` again. |

## After you pass

Clean up if you like. This removes the folder but keeps the branch and its commit. Then press `n` to move on.

```bash
git worktree remove ../hotfix
```
