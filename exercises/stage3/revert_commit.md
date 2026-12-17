# Exercise: Revert a bad commit

## Goal

The commit `Change button color to red` was a mistake. Two good commits (`Add footer` and `Add contact link`) came after it. Undo the red change with `git revert`. Keep every commit in the history.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows: **Ctrl + Shift + D**, which duplicates your Ubuntu tab).

```bash
cd ~/learn_git_github/playground/revert_commit
git log --oneline
cat button.css
```

You should see four commits and `color: red;`.

## Steps

**1. Find the hash of the bad commit.**

```bash
git log --oneline
```

Copy the 7 characters at the start of the line `Change button color to red`.

**2. Revert it.** Replace `<hash>` with the one you copied.

```bash
git revert --no-edit <hash>
```

**3. Check the result.**

```bash
git log --oneline
cat button.css
```

You should see five commits. The newest is `Revert "Change button color to red"`, and the button is blue again.

**4.** Go back to the course window and press `v`.

## What the verifier checks

- The newest commit is `Revert "Change button color to red"`, made by `git revert` (its message says `This reverts commit ...`).
- `button.css` has `color: blue;` again.
- `Add footer`, `Add contact link` and the original `Change button color to red` are all still in the history.
- There are exactly five commits.

## If it fails

| What you see | Fix |
|---|---|
| Only the 4 original commits | The revert did not finish. Run `git status`. If it says "revert in progress", run `git revert --continue`. |
| nano opened and you are stuck | **Ctrl + O**, **Enter**, **Ctrl + X** to save and leave. |
| Footer and contact link are missing | You used `git reset`. Press `x` for a fresh copy and use `git revert`. |
| `error: could not revert` | Check you copied the hash of `Change button color to red`, not another commit. Run `git revert --abort`, then try again. |

## After you pass

Press `x` any time you want a fresh copy of the playground folder. Press `n` to move on.
