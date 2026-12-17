# Exercise: Stage the fix, leave the debug line

## Goal

Two files have uncommitted edits. `tax.py` has a real fix. `checkout.py` has a leftover debug `print`. Stage only `tax.py`, and leave `checkout.py` unstaged. Do not commit.

## Before you start

Open a **second terminal tab**:

- **Mac:** **Cmd + T**.
- **Windows (WSL):** **Ctrl + Shift + D**, which duplicates your **Ubuntu** tab.

```bash
cd ~/learn_git_github/playground/diff_changes
```

If you stage the wrong file, run `git restore --staged <file>` or press `x` in the course window for a fresh copy.

## Steps

**1. See which files changed.**

```bash
git status
```

You see `checkout.py` and `tax.py` as modified.

**2. Read the edit in each file.** If a diff fills the screen, press `q`.

```bash
git diff tax.py
git diff checkout.py
```

Decide which edit is the fix and which is the debug leftover.

**3. Stage only the fix.**

```bash
git add tax.py
```

**4. Check the result.**

```bash
git diff --staged --name-only
git diff --name-only
```

The first command prints only `tax.py`. The second prints only `checkout.py`.

**5. Try the commit-to-commit diff** (not checked):

```bash
git diff HEAD~2 HEAD --stat
```

**6. Optional: try `git add -p`.** Run `git add -p checkout.py`, press `n`, and see that nothing gets staged.

**7.** Go back to the course window and press `v`.

## What the verifier checks

- The staging area holds exactly one file: `tax.py`.
- The only file with edits that are not staged is `checkout.py`. That means you did not commit and did not stage the debug print.

## If it fails

| What you see | Fix |
|--------------|-----|
| Staged `checkout.py` as well | Run `git restore --staged checkout.py`. |
| Staged both files with `git add .` | Run `git restore --staged .`, then `git add tax.py`. |
| You ran `git commit` | Press `x` in the course window to get a fresh copy and start again. |
| `git diff` prints nothing | The change is staged already. Use `git diff --staged`. |
| `fatal: not a git repository` | You are in the wrong folder. Run `cd ~/learn_git_github/playground/diff_changes`. |

## After you pass

Press `n` to move on.
