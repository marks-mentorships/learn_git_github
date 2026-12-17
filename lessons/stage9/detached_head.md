# Detached HEAD

## What HEAD points at

`HEAD` is the pointer for "where you are now". Normally it points at a **branch**, and the branch points at a commit. When you commit, the branch moves forward and `HEAD` goes with it.

A **detached HEAD** means `HEAD` points straight at a commit, with no branch in between.

![Two pictures. Normal: HEAD points at main, and main points at commit 0f9ae69 Start 1.1 work. Detached: HEAD, highlighted, points straight at commit 8a66ff9 Add login, while main stays at 0f9ae69.](../../images/stage9/detached_head/01_head_two_ways.png)

## How you get there

You detach on purpose to look at an old commit:

```bash
git switch --detach 8a66ff9
```

```
HEAD is now at 8a66ff9 Add login
```

`git checkout 8a66ff9` does the same. Check where you are:

```bash
git status
```

```
HEAD detached at 8a66ff9
nothing to commit, working tree clean
```

Your folder now holds the files exactly as they were in that commit. This is a safe way to look around, run old code or compare. Nothing is lost, and `main` has not moved.

## The warning

Checking out a tag does the same, because a tag names one commit. Git explains it:

```bash
git checkout v1.0.0
```

```
Note: switching to 'v1.0.0'.

You are in 'detached HEAD' state. You can look around, make experimental
changes and commit them, and you can discard any commits you make in this
state without impacting any branches by switching back to a branch.

If you want to create a new branch to retain commits you create, you may
do so (now or later) by using -c with the switch command. Example:

  git switch -c <new-branch-name>

Or undo this operation with:

  git switch -

Turn off this advice by setting config variable advice.detachedHead to false
```

Read the middle part. Commits you make here belong to no branch. Switch away and they are easy to lose.

**Other ways to land here.** `git bisect` checks out each commit it tests, so you are detached during a bisect. `git rebase` and merge conflicts in a rebase also detach `HEAD` for a while. In every case Git puts you back on the branch when it finishes.

![Three boxes. git switch --detach hash looks at an old commit. git checkout v1.0.0 checks out a tag. git bisect start has bisect move HEAD for you. Each leads to HEAD detached at. The way back is git switch main, or git bisect reset for bisect.](../../images/stage9/detached_head/03_three_ways.png)

## Commits made while detached

You can commit on a detached `HEAD`. It works, but the new commit has no branch name:

```bash
git switch --detach 8a66ff9
echo "dark mode" >> notes.txt
git add notes.txt
git commit -m "Try dark mode"
git switch main
```

```
Warning: you are leaving 1 commit behind, not connected to
any of your branches:

  b332a2d Try dark mode

If you want to keep it by creating a new branch, this may be a good time
to do so with:

 git branch <new-branch-name> b332a2d

Switched to branch 'main'
```

Your hash will differ from `b332a2d`. Git warns you because nothing points at `b332a2d` now. `git log` will not show it. Git may delete it when it cleans up, after a while.

## Save your work

If you want to keep commits made while detached, name them. Best, do it before you leave:

```bash
git switch -c dark-mode
```

This makes a new branch at the current commit and attaches `HEAD` to it. Nothing else changes.

If you already left, the warning printed the hash, and the reflog from the last lesson lists it too:

```bash
git branch dark-mode b332a2d
```

![A commit b332a2d Try dark mode, dashed and highlighted, hangs off 8a66ff9 Add login while main sits at 0f9ae69. After git switch main no name points at b332a2d. A blue branch dark-mode, made with git switch -c dark-mode, points at it.](../../images/stage9/detached_head/02_lost_commit.png)

## Get back

```bash
git switch main
```

From a plain look-around, nothing is lost. After a bisect, use `git bisect reset` instead.

You can also write `git switch -` to jump back to the branch you were on before.

## Common mistakes

- **Committing a day of work on a detached HEAD.** Run `git status` when you are unsure. It says `HEAD detached at ...` or `On branch ...`.
- **Ignoring the warning when you switch away.** Copy the hash it prints, or run `git branch <name> <hash>` right then.
- **Thinking the commit is deleted.** It is only unnamed. The reflog still lists it.
- **Fixing it by panic with `reset --hard`.** Name the commit with `git switch -c` first.

Press `n` to move on.
