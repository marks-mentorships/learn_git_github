# Exercise: Make a folder a repo

## Goal

The folder `playground/git_init` has three files and no repo. Turn it into its own repo on the branch `main`.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab). Then:

```bash
cd ~/learn_git_github/playground/git_init
ls
```

You should see `README.md`, `index.html` and `style.css`. If the folder is messy, go back to the course window and press `x` for a fresh copy.

## Steps

**1. See which repo Git finds now.** It is the course repo, not this folder.

```bash
git rev-parse --show-toplevel
```

**2. Create the repo.**

```bash
git init
```

**3. Check again.** The path should now end in `playground/git_init`.

```bash
git rev-parse --show-toplevel
```

**4. Read the status.** You should see `No commits yet` and three untracked files.

```bash
git status
```

**5.** Go back to the course window and press `v`.

## What the verifier checks

- Git's top-level folder for `playground/git_init` is `playground/git_init` itself, so the folder has its own `.git`.
- The current branch is `main`.

## If it fails

| What you see | Fix |
|--------------|-----|
| `rev-parse` still prints the course folder | You are in the wrong folder, or you skipped `git init`. Run `pwd`, then `cd ~/learn_git_github/playground/git_init` and `git init`. |
| The branch is `master` | Run `git branch -m main` in the folder. Then check `git config --global init.defaultBranch` prints `main`. |
| `fatal: not a git repository` | Run `git init` first. |
| The folder is a mess | Press `x` in the course window for a fresh copy and start again. |

## After you pass

Press `n` to move on.
