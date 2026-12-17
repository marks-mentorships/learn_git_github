# Exercise: Stash, fix, and come back

## Goal

You are on `add-search` with an unfinished edit in `search.html`. The home page has a typo, "cofee", that must be fixed on `main`. Stash your work, fix the typo on `main` in a commit called "Fix typo on home page", return to `add-search`, and restore your work.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab). Go to the exercise folder:

```bash
cd ~/learn_git_github/playground/stash_work
```

Press `x` in the course window any time to get a fresh copy of this folder.

## Steps

**1. Look at your unfinished work.** `search.html` shows as modified.

```bash
git status --short
```

```text
 M search.html
```

**2. Put it on the shelf.**

```bash
git stash
```

**3. Switch to `main`.**

```bash
git switch main
```

**4. Fix the typo.** Open `index.html` and change `cofee` to `coffee`. Or write the whole fixed file with one command:

```bash
printf '<h1>Little Bean Cafe</h1>\n<p>Fresh coffee every day.</p>\n' > index.html
```

**5. Commit the fix.**

```bash
git commit -am "Fix typo on home page"
```

**6. Go back to your branch.**

```bash
git switch add-search
```

**7. Take your work off the shelf.**

```bash
git stash pop
```

**8. Check.** `search.html` is modified again and the stash list prints nothing.

```bash
git status --short
git stash list
```

**9.** Go back to the course window and press `v`.

## What the verifier checks

- The newest commit on `main` is "Fix typo on home page", and `index.html` on `main` says "coffee".
- You are on `add-search`.
- `search.html` is modified but not committed.
- The stash list is empty.
- Your search work did not leak onto `main`.

## If it fails

| What you see | Fix |
|--------------|-----|
| `error: Your local changes ... would be overwritten` when switching | You skipped `git stash`. Run it first, then switch. |
| `search.html` is not modified at the end | You have not popped yet. Run `git stash pop` on `add-search`. |
| The stash list still shows an entry | You used `git stash apply`. Run `git stash drop`. |
| `Fix typo on home page` is on `add-search`, not `main` | You committed before switching. Press `x` and start again. |
| `nothing to commit` in step 5 | The typo is not fixed. Redo step 4 on `main`. |
| `fatal: not a git repository` | You are in the wrong folder. Run the `cd` command from "Before you start". |

## After you pass

Press `n` to move on.
