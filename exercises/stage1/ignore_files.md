# Exercise: Ignore the junk

## Goal

`playground/ignore_files` is a repo with one commit (`app.py`) and four untracked items you do not want in Git: `.env`, `debug.log`, `__pycache__/` and `build/`. Write a `.gitignore` that hides them, then commit it.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab). Then:

```bash
cd ~/learn_git_github/playground/ignore_files
git status
```

You should see the four untracked items. Press `x` in the course window for a fresh copy if the folder is messy.

## Steps

**1. Create `.gitignore`.** This writes four lines into it:

```bash
printf '.env\n*.log\n__pycache__/\nbuild/\n' > .gitignore
```

**2. Check the status.** Only `.gitignore` should be left under "Untracked files".

```bash
git status
```

**3. Ask Git why a file is ignored.**

```bash
git check-ignore -v debug.log
```

**4. Commit `.gitignore`.**

```bash
git add .gitignore
git commit -m "Add gitignore"
```

**5. Check that the tree is clean.**

```bash
git status
```

On a Mac, Finder may add a `.DS_Store` file. It can show up as untracked. The check does not mind it, and you can add `.DS_Store` to `.gitignore` too.

**6.** Go back to the course window and press `v`.

## What the verifier checks

- `.gitignore` is committed.
- `.env`, `debug.log`, `__pycache__/` and `build/` are each matched by a pattern in `.gitignore`.
- Only `.gitignore` and `app.py` are tracked.
- No tracked file has uncommitted changes (`git status -uno` shows nothing). Untracked junk such as a Mac `.DS_Store` does not matter here; the pattern checks above cover the junk files.

## If it fails

| What you see | Fix |
|--------------|-----|
| `.env` still listed as untracked | The pattern is missing or misspelled. Open `.gitignore` and check each line. |
| `.gitignore` still listed as untracked | You have not committed it. Run `git add .gitignore` and `git commit -m "Add gitignore"`. |
| `__pycache__/` still listed | The line must be `__pycache__/`, with two underscores on each side. |
| `.env` is tracked | Run `git rm --cached .env`, then commit. Or press `x` and start again. |

## After you pass

Press `n` to move on.
