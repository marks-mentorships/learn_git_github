# Exercise: Rescue a lost commit

## Goal

Sam committed `Add pricing page`, then ran `git reset --hard HEAD~1` by mistake. The commit is not on `main` any more. Find it in the reflog and put a branch called `rescue` on it. Leave `main` where it is.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows: **Ctrl + Shift + D**, which duplicates your Ubuntu tab).

```bash
cd ~/learn_git_github/playground/reflog_rescue
git log --oneline
ls
```

You see two commits and two files. There is no `pricing.md`.

## Steps

**1. Look at the reflog.** Find the line for the pricing commit and note its hash.

```bash
git reflog
```

If the screen shows `:` at the bottom, press `q`.

**2. Check that it is the right commit.**

```bash
git show --stat HEAD@{1}
```

The subject should be `Add pricing page` and it should add `pricing.md`. If you ran other commands that move `HEAD` first, the number in `HEAD@{1}` is different. Use the line from step 1.

**3. Put a branch on it.** Replace `HASH` with the hash from step 1.

```bash
git branch rescue HASH
```

**4. Check the result.**

```bash
git branch
git log --oneline rescue
```

You should see `main` and `rescue`. The `rescue` log has three commits and `main` still has two.

**5.** Go back to the course window and press `v`.

## What the verifier checks

- A branch called `rescue` exists and its newest commit is `Add pricing page`.
- `pricing.md` is part of the `rescue` branch.
- `main` still ends at `Add about page`. It must not move.

## If it fails

| What you see | Fix |
|---|---|
| `fatal: ambiguous argument 'HEAD@{1}'` or no reflog lines | You are in the wrong folder. Run `cd ~/learn_git_github/playground/reflog_rescue`. |
| `main` now ends at `Add pricing page` | You ran `reset --hard HEAD@{1}` on `main`. Run `git reset --hard HEAD~1` to move it back, then make the branch. Or press `x` for a fresh copy. |
| `fatal: a branch named 'rescue' already exists` | A `rescue` branch exists on the wrong commit. Run `git branch -f rescue HASH`. |
| `fatal: Not a valid object name` | The hash has a typo. Copy it from `git reflog` again. |
| The reflog has no pricing line | Press `x` for a fresh copy of the playground and start again. |

## After you pass

Press `x` any time you want a fresh copy of the playground folder. Press `n` to move on.
