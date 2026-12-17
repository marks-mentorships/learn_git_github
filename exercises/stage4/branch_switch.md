# Exercise: Make a branch and commit on it

## Goal

Add a footer to the cafe website on its own branch, without touching `main`. At the end the branch `add-footer` has a new commit, `main` has not changed, and you are back on `main`.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab). Go to the exercise folder:

```bash
cd ~/learn_git_github/playground/branch_switch
```

Press `x` in the course window any time to get a fresh copy of this folder.

## Steps

**1. Look around.** You should be on `main` with three commits.

```bash
git status
git log --oneline
```

**2. Make a branch and move onto it.**

```bash
git switch -c add-footer
```

**3. Create `footer.html`.**

```bash
printf '<footer>Open 7 to 5</footer>\n' > footer.html
```

**4. Commit it** with the subject `Add footer`.

```bash
git add footer.html
git commit -m "Add footer"
```

**5. Check where the commit went.**

```bash
git branch -v
```

**6. Switch back to `main`.** Then list the files: `footer.html` must be gone.

```bash
git switch main
ls
```

**7.** Go back to the course window and press `v`.

## What the verifier checks

- A branch named `add-footer` exists.
- The latest commit on `add-footer` has the subject `Add footer`.
- `footer.html` is in that commit.
- `main` still has its files and does not have `footer.html`.
- You are on `main` now (HEAD).

## If it fails

| What you see | Fix |
|--------------|-----|
| `fatal: invalid reference` | The branch does not exist yet. Add `-c`: `git switch -c add-footer`. |
| `fatal: a branch named 'add-footer' already exists` | Skip step 2. Run `git switch add-footer`, or press `x` to start fresh. |
| The verifier says `footer.html` is on `main` | You committed on `main`. Press `x` and redo the steps. Do step 2 before step 3. |
| `nothing added to commit` | You skipped `git add footer.html`. Add it, then commit. |
| The verifier says you are not on `main` | Run `git switch main`. |

## After you pass

Press `n` to move on.
