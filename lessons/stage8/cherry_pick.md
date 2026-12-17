# git cherry-pick: copy one commit

## The problem

Your team keeps a `release-1.0` branch with three commits: a version bump, a bug fix, and release notes. `main` has the same bug. It needs the fix, but not the version bump and not the release notes.

`git merge release-1.0` would bring all three. You want one.

**`git cherry-pick`** copies a single commit onto the branch you are on.

![A commit graph. main has Add totals, Add search page, and a new highlighted commit 634b440 Fix rounding. release-1.0 branches from Add totals with ec3f7d4 Bump version, 47d4dd8 Fix rounding and e35aa87 Add release notes. A blue arrow copies 47d4dd8 up to main.](../../images/stage8/cherry_pick/01_copy_one.png)

## Find the commit, then pick it

List what `release-1.0` has that `main` does not:

```bash
git log --oneline main..release-1.0
```

```text
e35aa87 (release-1.0) Add release notes
47d4dd8 Fix rounding in totals
ec3f7d4 Bump version to 1.0
```

The fix is `47d4dd8`. Stand on the branch that receives it, then pick:

```bash
git switch main
git cherry-pick 47d4dd8
```

```text
[main 634b440] Fix rounding in totals
 Author: Priya Shah <priya@example.com>
 Date: Mon Jan 5 10:04:00 2026 +0000
 1 file changed, 1 insertion(+), 1 deletion(-)
```

- `git switch main` selects the branch that gets the copy.
- `git cherry-pick 47d4dd8` replays that commit's change here as a new commit.

The copy has a **new hash** (`634b440`). It has the same message and the same change, but a different parent. The original stays on `release-1.0`. The author stays Priya. You are the committer.

![Two panels. git cherry-pick 47d4dd8: the Fix rounding commit is copied to main, the others stay on release-1.0, and main gets one commit with no merge commit. git merge release-1.0: all three commits come over plus a merge commit.](../../images/stage8/cherry_pick/02_what_comes.png)

## Keep a trail with -x

```bash
git cherry-pick -x 47d4dd8
```

`-x` adds a line to the new message:

```text
Fix rounding in totals

(cherry picked from commit 47d4dd8c5b00fc48b8cc3471c65b6189516115be)
```

Later, anyone can see where the commit came from. Use `-x` when you copy between long-lived branches such as `release-1.0` and `main`.

![A commit on release-1.0, 47d4dd8, and its copy on main with a highlighted line that reads cherry picked from commit 47d4dd8. A note says the author stays Priya Shah.](../../images/stage8/cherry_pick/03_x_trailer.png)

## More than one commit

- Several commits: `git cherry-pick 47d4dd8 e35aa87`.
- A range: `git cherry-pick A..B` picks everything after `A` up to and including `B`.
- Look first, commit later: `git cherry-pick -n 47d4dd8` (`--no-commit`) applies the change and leaves it staged.

## If it conflicts

If `main` changed the same lines, Git stops, like in a merge. Fix the file, then:

```bash
git add totals.txt
git cherry-pick --continue
```

To give up: `git cherry-pick --abort`.

## Cherry-pick is a copy, not a move

The fix now exists twice: once on `release-1.0`, once on `main`, with different hashes. If you merge `release-1.0` into `main` later, Git sees the same change on both sides. It usually handles that quietly. Do not use cherry-pick as your normal way to share work. Merge or rebase for that. Use cherry-pick when you need exactly one commit somewhere else.

## Common mistakes

- **Picking onto the wrong branch.** `cherry-pick` applies to the branch you are on. Run `git branch --show-current` first.
- **Copying the hash from the wrong place.** Take it from `git log main..release-1.0`, not from `main`.
- **Expecting it to move.** The original commit stays where it was.
- **Picking a commit that depends on an earlier one.** If a fix uses code the earlier commit added, the pick conflicts or breaks. Pick both, in order.

Press `n` and do the exercise.
