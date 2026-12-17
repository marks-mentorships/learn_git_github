# Exercise: Make two commits

## Goal

The folder `playground/add_commit` is a repo with no commits. It holds `index.html`, `style.css` and `notes-to-self.txt`. Make two commits, one file each, and keep the private notes out.

| Commit | Subject | File |
|---|---|---|
| 1 | `Add homepage` | `index.html` |
| 2 | `Add stylesheet` | `style.css` |

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab). Then:

```bash
cd ~/learn_git_github/playground/add_commit
git status
```

You should see three untracked files. If the folder is messy, press `x` in the course window for a fresh copy.

## Steps

**1. Stage the homepage.**

```bash
git add index.html
```

**2. Check the status.** Only `index.html` should be under "Changes to be committed".

```bash
git status
```

**3. Commit it.**

```bash
git commit -m "Add homepage"
```

**4. Stage and commit the stylesheet.**

```bash
git add style.css
git commit -m "Add stylesheet"
```

**5. Read the history.** You should see two lines.

```bash
git log --oneline
```

**6. Check that the notes are still untracked.**

```bash
git status
```

**7.** Go back to the course window and press `v`.

## What the verifier checks

- The repo has exactly two commits.
- Their subjects are `Add homepage` and then `Add stylesheet`.
- The first commit contains only `index.html`.
- The second commit contains only `style.css`.
- `notes-to-self.txt` is not tracked and still shows as untracked (`??`) in `git status`.

## If it fails

| What you see | Fix |
|--------------|-----|
| The first commit also has `style.css` or the notes | You used `git add .`. Press `x` in the course window for a fresh copy and start again. |
| A subject is misspelled | The subject is the message in quotes. Run `git commit --amend -m "Add stylesheet"` to fix the latest commit. |
| `nothing to commit` | Nothing is staged. Run `git add <file>` first. |
| The notes file is tracked | Press `x` for a fresh copy and redo the steps, naming each file. |

## After you pass

Press `n` to move on.
