# git bisect: find the commit that broke it

## The problem

The cart worked last week. Now `check.sh` fails. Eighteen commits landed since then. Reading every diff takes a long time.

**`git bisect`** finds the guilty commit for you. It uses **binary search**: it checks out the commit in the middle, you say whether the bug is there, and Git throws away half of the commits. Eighteen commits need about four tests. A thousand commits need about ten.

![A row of 18 commits. Commit 1 is marked good and commit 18, HEAD, is marked bad. Commit 9, the middle, is highlighted and labelled test the middle. If the middle is bad the bug is in 2 to 9. If it is good the bug is in 10 to 18.](../../images/stage9/bisect_bug/01_halving.png)

## Start a bisect

You need two facts: one commit you know is **bad** (usually `HEAD`) and one you know is **good** (an old commit, a tag or the first commit).

```bash
git bisect start
git bisect bad
git bisect good 10a1ef4
```

- `git bisect start` begins the search.
- `git bisect bad` says the commit you are on (`HEAD`) has the bug. Add a hash to name another commit.
- `git bisect good <hash>` says that commit was fine.

Git checks out a commit in the middle and tells you what is left:

```
Bisecting: 8 revisions left to test after this (roughly 3 steps)
[095a00013426d0b97dc4163f35e8e408697c8a9a] Add kettle
```

Newer versions of Git also print a few `status:` lines before this. They are only hints.

## Test, then mark

You are now on a **detached HEAD**: Git moved you to a commit that is not the tip of a branch. That is normal here. Test the code in this commit. In this course the test is a script:

```bash
./check.sh
```

```
ok: items add up to 107
```

It printed `ok`, so this commit is good:

```bash
git bisect good
```

Git jumps to the next middle commit. Repeat: run `./check.sh`, then mark `good` or `bad`. A bad result looks like this:

```
bad: items add up to 149 but the total says 139
```

```bash
git bisect bad
```

After the last test Git names the commit:

```
7d7c6f5f0a6997d9c3fb72b8be8966ef48607e82 is the first 'bad' commit
commit 7d7c6f5f0a6997d9c3fb72b8be8966ef48607e82
Author: Sam Lee <sam@example.com>
Date:   Mon Jan 5 10:12:00 2026 +0000

    Add gift card
```

That is the first commit where the code is bad. Every commit before it was good.

![Four rows of 18 commit boxes. Test 1 checks commit 9: good. Test 2 checks 13: bad. Test 3 checks 11: good. Test 4 checks 12: bad. Commit 12 is highlighted: the first bad commit, Add gift card.](../../images/stage9/bisect_bug/02_four_steps.png)

## Always finish with reset

```bash
git bisect reset
```

```
Previous HEAD position was 7d7c6f5 Add gift card
Switched to branch 'main'
```

`reset` ends the bisect and puts you back on the branch you started from. Do not forget it. Until you run it, you are on a detached commit and `git status` says `You are currently bisecting`.

## Let a script do the testing

Marking each step by hand is fine. If you can write the test as a script, Git runs it for you. The rule is the **exit code**:

- exit `0` means good.
- exit `1` to `127` (except `125`) means bad.
- exit `125` means "cannot test this commit, skip it".

```bash
git bisect start HEAD 10a1ef4
git bisect run ./check.sh
git bisect reset
```

- `git bisect start HEAD 10a1ef4` is the short form: bad commit first, then good commit.
- `git bisect run ./check.sh` runs the script on every middle commit and marks each one for you.
- The output is the same: `... is the first 'bad' commit`.

The script must work in every commit it tests. In this exercise `check.sh` is saved in the first commit, so it exists everywhere. If you write a test script during a bisect, keep it outside the repo, for example `/tmp/test.sh`, because Git swaps your files at each step.

![Two rows of commands. By hand: git bisect start, git bisect bad, git bisect good hash, then run check.sh and mark good or bad, repeat until Git names the commit. Automatic: git bisect start HEAD hash, git bisect run ./check.sh highlighted, then git bisect reset in blue.](../../images/stage9/bisect_bug/03_commands.png)

## What check.sh does

The script adds up the item prices in `cart.txt` and compares the sum with the `total` line. A match is good (exit `0`). A mismatch is bad (exit `1`).

![Two boxes. At Add kettle, cart.txt ends napkins 5, kettle 30, total 107, and the items add up to 107: exit 0, good. At Add gift card, cart.txt ends biscuits 7, giftcard 15, total 137, but the items add up to 147: exit 1, bad.](../../images/stage9/bisect_bug/04_check_script.png)

## Common mistakes

- **Marking the wrong answer.** One wrong `good` or `bad` sends Git down the wrong half. Run `git bisect log` to see your answers, or `git bisect reset` and start over.
- **Forgetting `git bisect reset`.** You stay on a detached commit.
- **Bisecting with uncommitted edits.** Git cannot switch commits cleanly. Commit or `git stash` first.
- **Choosing a "good" commit that was not good.** Check it with the test first. If the bug is in your good commit, Git blames the wrong commit.

Press `n` and do the exercise.
