# Exercise: Fix the last commit

## Goal

The last commit is called `Add contcat page`. It has a typo, and it is missing `hours.md`, which sits untracked in the folder. Fix both by amending. Do not make a new commit.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows: **Ctrl + Shift + D**, which duplicates your Ubuntu tab).

```bash
cd ~/learn_git_github/playground/amend_commit
git log --oneline
git status --short
```

You should see two commits and `?? hours.md`.

## Steps

**1. Stage the forgotten file.**

```bash
git add hours.md
```

**2. Amend the last commit with the right message.**

```bash
git commit --amend -m "Add contact page"
```

**3. Check the result.**

```bash
git log --oneline
git show --stat HEAD
```

You should still see two commits. The newest one is `Add contact page` and lists both `contact.md` and `hours.md`.

**4.** Go back to the course window and press `v`.

## What the verifier checks

- There are still exactly two commits.
- The newest commit subject is `Add contact page`.
- `contact.md` and `hours.md` are both in the newest commit.
- The first commit `Add readme` is unchanged.

## If it fails

| What you see | Fix |
|---|---|
| Three commits in `git log` | You made a new commit. Press `x` for a fresh copy and use `--amend`. |
| Subject is still `Add contcat page` | Run `git commit --amend -m "Add contact page"`. |
| `hours.md` missing from `git show --stat HEAD` | Run `git add hours.md`, then `git commit --amend --no-edit`. |
| nano opened and you are stuck | **Ctrl + O**, **Enter**, **Ctrl + X** to save and leave. |

## After you pass

Press `x` any time you want a fresh copy of the playground folder. Press `n` to move on.
