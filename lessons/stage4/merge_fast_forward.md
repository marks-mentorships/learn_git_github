# Fast-forward merge

## Merging brings a branch home

A branch is finished when its work lands on `main`. **Merging** does that: it brings the commits of one branch into the branch you are on.

```bash
git switch main
git merge fix-typo
```

- `git switch main` puts you on the branch that will **receive** the work.
- `git merge fix-typo` brings the commits of `fix-typo` in.

You always merge into the branch you are standing on.

## When main has not moved

Here `fix-typo` has two new commits. `main` has none since the branch was made. So `fix-typo` is just `main` plus a straight line of extra commits.

Git does not need to build anything. It slides the `main` label forward to the same commit as `fix-typo`. This is a **fast-forward**.

![Before git merge fix-typo: main on 68226c4, fix-typo two commits ahead on 86b1355. After: both labels sit on 86b1355. No new commit was made.](../../images/stage4/merge_fast_forward/01_before_after.png)

Git prints:

```
Updating 68226c4..86b1355
Fast-forward
 about.html | 2 +-
 index.html | 2 +-
 2 files changed, 2 insertions(+), 2 deletions(-)
```

- `Updating 68226c4..86b1355` says which commit `main` moved from and to.
- `Fast-forward` names the kind of merge.
- The rest is the files that changed.

No merge commit exists. The history is still one straight line:

```bash
git log --oneline --graph
```

```
* 86b1355 (HEAD -> main, fix-typo) Fix typo on about page
* ff7080e Fix typo on home page
* 68226c4 Add about page
* c6c33db Add home page
```

![The git log graph after the merge: one column of stars, four commits, HEAD -> main and fix-typo on the top one.](../../images/stage4/merge_fast_forward/02_log_straight.png)

The branch label `fix-typo` is still there. It points at the same commit as `main`. You can delete it later (a later page shows how).

## When a fast-forward is not possible

If `main` got its own new commit while the branch was being worked on, `main` is no longer behind. The two lines have split. The label cannot just slide. Git then makes a merge commit instead. That is the next exercise.

![A fork: commit 15b7505 is the parent of bb23581 on main and of 5d904fe on add-search. main has a commit that add-search does not have, so the main label cannot just slide.](../../images/stage4/merge_fast_forward/03_cannot_slide.png)

You can also force a merge commit even when a fast-forward is possible, with `git merge --no-ff fix-typo`. Some teams do this to keep a visible bump in the history. This course uses the default.

## Common mistakes

- **Merging from the wrong side.** If you stand on `fix-typo` and run `git merge main`, Git says `Already up to date.` because `main` has nothing new. Switch to `main` first.
- **Typing the branch name wrong.** `merge: fix-typ - not something we can merge`. Run `git branch` to see the names.
- **Expecting the branch to disappear.** The label stays after the merge. Only the work moved.

Press `n` and do the exercise.
