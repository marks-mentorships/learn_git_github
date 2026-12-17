# Exercise: Resolve a merge conflict

## Goal

Merge the branch `price-update` into `main`. Both branches changed the coffee price in `menu.txt`, so Git stops with a conflict. Resolve it, then finish the merge with a commit.

The finished `menu.txt` must be exactly this:

```text
Cafe menu
Coffee 3.50
Tea 2.50
Bagel 4.00
Muffin 3.00
```

That keeps the branch's new price (`Coffee 3.50`) and the muffin that `main` added.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows: **Ctrl + Shift + D**, which duplicates your Ubuntu tab), then:

```bash
cd ~/learn_git_github/playground/resolve_conflict
git log --oneline --all --graph
```

If you make a mess, go back to the course window and press `x` for a fresh copy of the playground folder.

## Steps

**1. Start the merge.** You are on `main`. Git reports a conflict. That is expected.

```bash
git merge price-update
```

**2. See which file is unmerged.**

```bash
git status --short
```

**3. Edit `menu.txt`.** Remove the three marker lines and the `Coffee 3.20` line. In VS Code, click **Accept Incoming Change** and save.

```bash
code menu.txt
```

This works on Mac and in WSL. Prefer nano? Run `nano menu.txt`.

**4. Check that no marker is left.** This must print nothing.

```bash
grep -n -E '^(<<<<<<<|=======|>>>>>>>)' menu.txt
```

**5. Mark the file resolved.**

```bash
git add menu.txt
```

**6. Commit the merge.**

```bash
git commit --no-edit
```

**7.** Go back to the course window and press `v`.

## What the verifier checks

- No merge is left in progress.
- The latest commit on `main` is a merge commit with two parents.
- `price-update` is fully merged into `main`.
- The committed `menu.txt` has no conflict markers.
- The committed `menu.txt` is exactly the five lines above.

## If it fails

| What you see | Fix |
|--------------|-----|
| `Committing is not possible because you have unmerged files` | You skipped `git add menu.txt`. Run it, then commit. |
| The verifier says markers are still in `menu.txt` | Open the file, delete every `<<<<<<<`, `=======` and `>>>>>>>` line, save, then `git add menu.txt` and `git commit --amend --no-edit`. |
| `menu.txt` has the wrong prices | Run `git show main:menu.txt` and compare with the five lines above. Fix the file and use `git commit --amend --no-edit` after `git add`. |
| `Already up to date.` | The merge already finished. Press `x` in the course window and start again. |
| Stuck in an editor | nano: **Ctrl + X**. Vim: `:wq` then **Enter**. |
| Everything is a mess | Run `git merge --abort`, or press `x` for a fresh playground. |

## After you pass

Press `n` to move on.
