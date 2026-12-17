# Cleaning up branches

## Why clean up

After a merge, the branch label has done its job. Old labels pile up, and soon `git branch` is a long list nobody understands. Delete branches you no longer need.

Deleting a branch deletes the **label**. It does not delete commits that other branches still reach. If `main` already has the work, nothing is lost.

## Which branches are merged?

```bash
git switch main
git branch --merged
```

```
  add-footer
  fix-typo
* main
```

`--merged` lists the branches whose commits are **all** inside the branch you are on. They are safe to delete. `main` shows up too, because it is trivially merged into itself. Never delete `main`.

The opposite list:

```bash
git branch --no-merged
```

```
  experiment
```

These branches hold work that `main` does not have yet. Think before deleting them.

![A graph with main on eb5e2f3. add-footer and fix-typo sit on commits already inside main's history, marked merged. experiment sits one commit ahead of main, marked not merged.](../../images/stage4/tidy_branches/01_merged_or_not.png)

## Delete a branch

```bash
git branch -d add-footer
```

```
Deleted branch add-footer (was 63c76c8).
```

- `-d` means "delete, but only if it is merged". It is the safe one.
- The hash in brackets is where the label was. Keep it if you ever need the branch back.

You can name several branches in one command:

```bash
git branch -d add-footer fix-typo
```

The commit `63c76c8 Add footer` is still in `main`'s history. Only the label is gone.

![Before: add-footer label on 63c76c8, main label on eb5e2f3. After git branch -d add-footer: the add-footer label is crossed out and the commit 63c76c8 is still in the chain that main reaches.](../../images/stage4/tidy_branches/02_delete_label.png)

## `-d` versus `-D`

Try `-d` on a branch that is not merged:

```bash
git branch -d experiment
```

```
error: the branch 'experiment' is not fully merged
hint: If you are sure you want to delete it, run 'git branch -D experiment'
hint: Disable this message with "git config set advice.forceDeleteBranch false"
```

The exact wording and the number of hint lines depend on your git version. Older versions print `error: The branch 'experiment' is not fully merged.` The meaning is the same.

Git refuses, because the commit `Try a dark theme` would no longer be on any branch. That is Git protecting your work.

- `-d` (lowercase): safe. Refuses if the branch has commits that no other branch has.
- `-D` (uppercase): force. Deletes anyway.

Use `-D` only when you are sure you want to throw the work away.

![Two cards. git branch -d deletes add-footer but refuses experiment with an error. git branch -D deletes experiment with no check, and its commit is then on no branch.](../../images/stage4/tidy_branches/03_d_vs_D.png)

**Deleted a branch by mistake?** The hash Git printed brings it back, as long as you act soon: `git branch experiment 1b68df0`. `git reflog` lists recent hashes if you lost the message.

## Limits

- You cannot delete the branch you are standing on. Git refuses with an error such as `cannot delete branch 'main' used by worktree at '<path>'`. The wording varies by git version. Switch away first.
- These commands only touch branches on your own computer. Branches on GitHub come later.

## A cleanup routine

![Four steps: git switch main, git branch --merged, git branch -d with the names, then git branch to check. Step three is highlighted.](../../images/stage4/tidy_branches/04_cleanup_steps.png)

## Common mistakes

- **Running `git branch -d` while on the wrong branch.** `-d` checks "merged into where I am now". Be on `main`.
- **Using `-D` to silence the error.** Read the error first. It means the work exists nowhere else.
- **Deleting `main`.** Never. `main` appears in `--merged`, but it is the branch everyone shares.

Press `n` and do the exercise.
