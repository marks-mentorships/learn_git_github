# Exercise: Copy one fix with cherry-pick

## Goal

`release-1.0` has three commits: "Bump version to 1.0", "Fix rounding in totals" and "Add release notes". `main` needs only the fix. Cherry-pick it onto `main`. The other two commits must stay off `main`, and `main` gets no merge commit.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab). Go to the exercise folder:

```bash
cd ~/learn_git_github/playground/cherry_pick
```

Press `x` in the course window any time to get a fresh copy of this folder.

## Steps

**1. Find the fix.** List the commits on `release-1.0` that `main` lacks.

```bash
git log --oneline main..release-1.0
```

```text
e35aa87 (release-1.0) Add release notes
47d4dd8 Fix rounding in totals
ec3f7d4 Bump version to 1.0
```

Note the hash next to "Fix rounding in totals".

**2. Make sure you are on `main`.** `main` receives the copy.

```bash
git switch main
```

**3. Cherry-pick the fix.** Use the hash from step 1.

```bash
git cherry-pick 47d4dd8
```

**4. Look at the log.** The fix is on top of `main`, with a new hash.

```bash
git log --oneline
```

**5. Check the change arrived.** The second line now says `half-up`.

```bash
cat totals.txt
```

```text
subtotal: sum of items
round: half-up
```

**6.** Go back to the course window and press `v`.

## What the verifier checks

- `main` has a commit called "Fix rounding in totals", and `totals.txt` on `main` says `round: half-up`.
- "Bump version to 1.0" is not on `main`.
- "Add release notes" is not on `main`.
- `main` has no merge commit.
- `VERSION` and `RELEASE_NOTES.md` are not files on `main`. This catches `git merge --squash release-1.0`, which brings the whole branch even though it makes no merge commit.
- You are on `main`.

## If it fails

| What you see | Fix |
|--------------|-----|
| `bad object` or `unknown revision` | The hash is mistyped. Copy it again from `git log --oneline main..release-1.0`. |
| The fix is on `release-1.0` only | You are not on `main`, or you skipped step 3. |
| The verifier says other release commits came over | You merged or picked too much. Press `x` and pick only the fix. |
| The verifier says `VERSION` or `RELEASE_NOTES.md` is on `main` | You ran `git merge --squash release-1.0` or picked too much. Press `x` and run `git cherry-pick` with the hash of the fix only. |
| The verifier says `main` has a merge commit | You ran `git merge release-1.0`. Press `x` and cherry-pick instead. |
| A cherry-pick conflict | Not expected here. Run `git cherry-pick --abort`, press `x`, and try again. |
| `fatal: not a git repository` | You are in the wrong folder. Run the `cd` command from "Before you start". |

## After you pass

Press `n` to move on.
