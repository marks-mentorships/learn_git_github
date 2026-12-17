# git worktree

You are halfway through an edit on `main`. A bug report comes in, and the fix belongs on the branch `hotfix`. Git will not switch branches over your half-done work. The usual answer is `git stash`. A **worktree** is another answer: a second folder with a second branch checked out, from the same repo.

![Two folders. app/ has branch main and a half-done edit to about.txt and holds the real .git folder. hotfix/ has branch hotfix and a .git file that points back to app/.git. Both arrows lead to one shared history.](../../images/stage10/worktrees/01_two_folders.png)

## Add a worktree

Run this inside the repo folder:

```bash
git worktree add ../hotfix hotfix
```

```
Preparing worktree (checking out 'hotfix')
HEAD is now at 19edd18 Add about text
```

- `git worktree add` makes a new folder and checks a branch out in it.
- `../hotfix` is the path of the new folder. `..` means "next to the current folder", so it sits beside `app/`.
- `hotfix` is the existing branch to check out there.

To make a new branch at the same time, add `-b`: `git worktree add -b fix-tax ../fix-tax`.

The new folder is a normal project folder. Its `.git` is a small file that points back to the real one in `app/.git`. There is still only one history, so a commit made in either folder is visible from both.

## Why not stash?

![Two lists of steps. With stash: git stash, git switch hotfix, fix it and commit, git switch main, git stash pop. With a worktree: git worktree add ../hotfix hotfix, fix it and commit in ../hotfix, git worktree remove ../hotfix. The note says your edit in app/ never moved.](../../images/stage10/worktrees/02_stash_vs_worktree.png)

With a worktree your half-done edit stays exactly where it was. Nothing is put away, so nothing can be forgotten or conflict when you bring it back. It also helps when you want to run two branches side by side, for example to compare two versions of an app.

## See your worktrees

```bash
git worktree list
```

```
/Users/sam/learn_git_github/playground/worktrees/app     19edd18 [main]
/Users/sam/learn_git_github/playground/worktrees/hotfix  19edd18 [hotfix]
```

![The output of git worktree list: one line per folder with the folder path, the short commit hash and the branch in square brackets. The hotfix line is highlighted.](../../images/stage10/worktrees/03_worktree_list.png)

Your paths start differently (`/home/sam/...` on WSL). Each line is a folder, the commit it is on, and its branch.

## Work in it, then remove it

`cd` into the new folder and work as usual: edit, `git add`, `git commit`. Those commits go on `hotfix`.

When the work is merged and you no longer need the folder:

```bash
git worktree remove ../hotfix
```

- It deletes the folder and forgets the worktree. The branch and its commits stay.
- It refuses if the folder has changes you have not committed. Add `--force` only if you really want to throw them away.
- If you deleted the folder by hand instead, run `git worktree prune` to clean up Git's list.

## One branch, one folder

Git lets a branch be checked out in only one worktree at a time. Two folders on the same branch could overwrite each other's work.

![A box app/ on branch main and a box hotfix/ on branch hotfix. Running git switch hotfix inside app/ fails with: fatal: 'hotfix' is already used by worktree at an earlier path.](../../images/stage10/worktrees/04_one_branch_one_folder.png)

If you try, Git stops with a message such as `fatal: 'hotfix' is already used by worktree at ...`. Older Git versions say `already checked out at` instead. Remove the other worktree first, or use a different branch.

## Common mistakes

- **Ran the command outside the repo.** `fatal: not a git repository` means you are not inside the repo folder. `cd` into `app` first.
- **Path without `../`.** `git worktree add hotfix hotfix` puts the new folder inside the current one. Put it beside the repo with `../hotfix`.
- **Deleted the folder with `rm` or Finder.** The branch stays locked until you run `git worktree prune`.
- **Branch is already in use.** Each branch can live in one folder only. Run `git worktree list` to see where.
- **WSL: worktree under `/mnt/c`.** Keep both folders in your Linux home. Windows folders are slow and mix up file permissions.

Press `n` and do the exercise.
