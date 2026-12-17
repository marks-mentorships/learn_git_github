# git reflog: get back a lost commit

## A commit is not gone after reset

In Stage 3 you used `git reset --hard` to move a branch back. The commits after that point left the branch. They did not leave your computer.

Git keeps a diary of where `HEAD` has been. It is the **reflog**. Every commit, switch, reset, merge and rebase adds a line.

```bash
git reflog
```

```
0ca72b0 HEAD@{0}: reset: moving to HEAD~1
f109120 HEAD@{1}: commit: Add pricing page
0ca72b0 HEAD@{2}: commit: Add about page
d13d075 HEAD@{3}: commit (initial): Add home page
```

- The first column is the short hash of the commit `HEAD` pointed at.
- `HEAD@{N}` means "where `HEAD` was N moves ago". `HEAD@{0}` is now.
- The rest says what happened: `commit`, `reset`, `checkout`, `rebase` and so on.
- The newest line is at the top.

Here Sam committed `Add pricing page`, then ran `git reset --hard HEAD~1` by mistake. `git log` no longer shows the pricing commit, but line `HEAD@{1}` does.

![The output of git reflog with four lines, newest first. The line f109120 HEAD@{1}: commit: Add pricing page is highlighted and labelled the lost commit, still listed.](../../images/stage9/reflog_rescue/01_reflog_list.png)

## Why the commit is still there

`reset` only moves the branch name. The commit object stays in the `.git` folder. No branch points at it, but the reflog does, so Git keeps it.

![After git reset --hard HEAD~1, main points at 0ca72b0 Add about page. The commit f109120 Add pricing page has a dashed outline and no branch pointing at it, but HEAD@{1} in the reflog still names it.](../../images/stage9/reflog_rescue/02_lost_not_gone.png)

## Rescue it: put a branch on it

Do not move `main` yet. First give the lost commit a name, so it cannot be lost again:

```bash
git branch rescue f109120
```

- `git branch rescue <hash>` creates a branch called `rescue` at that commit. You stay where you are.
- You can also write `git branch rescue HEAD@{1}`.

Check it:

```bash
git log -1 --format=%s rescue
```

```
Add pricing page
```

**Alternative:** `git switch -c rescue f109120` creates the branch and moves you onto it in one step.

![Three commits d13d075, 0ca72b0 and f109120. main points at 0ca72b0. A new branch rescue, in blue, points at f109120 Add pricing page, which is highlighted.](../../images/stage9/reflog_rescue/03_rescue_branch.png)

Now decide what to do with `rescue`. Merge it, cherry-pick from it, or move `main` forward with `git merge rescue`.

**Quick undo of a reset.** If you know the reset was a mistake and nothing else changed, `git reset --hard HEAD@{1}` puts the current branch back. It moves your branch and overwrites your files, so a safe `git branch rescue` first is the gentler habit.

## Other things the reflog saves

- **A deleted branch.** `git branch -D old-idea` prints `Deleted branch old-idea (was 3f2a9c1).` That hash is your way back: `git branch old-idea 3f2a9c1`. If you missed it, `git reflog` still lists the branch's commits on `commit:` lines.
- **A rebase that went wrong.** The line before `rebase (start)` is where the branch was.
- **An amended commit.** The old version is the line before `commit (amend)`.

## Limits

- The reflog is **local**. `git push` does not send it and a fresh clone starts empty. If you lose the commit on another computer, this computer's reflog cannot help.
- Entries expire. By default, after 90 days, and after 30 days for commits no branch reaches. Git removes them only when it cleans up, so rescue the same day when you can.
- It records where `HEAD` and branches moved. Changes you never committed (edits or staged files lost to `reset --hard`) are not in it.

![Two boxes. Local only: it lives in your .git folder, git push never sends it, a fresh clone starts empty. Entries expire: about 90 days by default, 30 days for commits no branch reaches, so rescue the same day.](../../images/stage9/reflog_rescue/04_reflog_limits.png)

## Common mistakes

- **Panicking and running more `reset --hard` commands.** Each one adds a reflog line, but stop and read `git reflog` first.
- **Using `git log` to look for the commit.** `git log` follows branches. Use `git reflog`.
- **Rescuing by moving `main`.** Name the commit first with `git branch rescue <hash>`, then decide.
- **Expecting the reflog to save uncommitted edits.** It only knows commits.

Press `n` and do the exercise.
