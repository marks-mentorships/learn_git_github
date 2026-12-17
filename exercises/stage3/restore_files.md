# Exercise: Discard one file's edits, unstage another

## Goal

Two files have changes. `plan.txt` has bad edits you want to throw away. `todo.txt` has good edits that you staged by mistake. Throw away the first and unstage the second, keeping its edits.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows: **Ctrl + Shift + D**, which duplicates your Ubuntu tab).

```bash
cd ~/learn_git_github/playground/restore_files
git status
```

You should see `todo.txt` under "Changes to be committed" and `plan.txt` under "Changes not staged for commit".

## Steps

**1. Look at the bad edits.**

```bash
git diff plan.txt
```

**2. Throw them away.**

```bash
git restore plan.txt
```

**3. Unstage `todo.txt` and keep its edits.**

```bash
git restore --staged todo.txt
```

**4. Check the result.**

```bash
git status --porcelain
```

You should see only ` M todo.txt`.

**5.** Go back to the course window and press `v`.

## What the verifier checks

- `plan.txt` has no changes (it matches the last commit).
- `todo.txt` is modified but not staged.
- `todo.txt` still contains the lines `- coffee` and `- bread`.
- There is still exactly one commit. You did not commit anything.

## If it fails

| What you see | Fix |
|---|---|
| `todo.txt` has no coffee and bread any more | You discarded its edits. Press `x` for a fresh copy of the playground folder and start again. |
| `M  todo.txt` (letter in the first column) | It is still staged. Run `git restore --staged todo.txt`. |
| `plan.txt` still shows ` M` | Run `git restore plan.txt`. |
| You made a commit | Press `x` for a fresh copy and do not run `git commit`. |

## After you pass

Press `x` any time you want a fresh copy of the playground folder. Press `n` to move on.
