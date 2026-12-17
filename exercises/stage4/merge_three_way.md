# Exercise: Merge two branches that both moved

## Goal

`main` has a new contact page. `add-search` has a search page and a search stylesheet. Merge `add-search` into `main`. The result is a merge commit with two parents, and `main` holds the files of both branches.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab). Go to the exercise folder:

```bash
cd ~/learn_git_github/playground/merge_three_way
```

Press `x` in the course window any time to get a fresh copy of this folder.

## Steps

**1. Look at the fork.** Two lines of commits start from `Add about page`.

```bash
git log --oneline --graph --all
```

```
* bb23581 (HEAD -> main) Add contact page
| * b9964cd (add-search) Add search styles
| * 5d904fe Add search page
|/
* 15b7505 Add about page
* 5dcd98d Add home page
```

**2. Make sure you are on `main`.**

```bash
git switch main
```

**3. Merge `add-search`.** Pick one way.

- **With the editor:** run the command, then save the message (**Ctrl + O**, **Enter**) and exit (**Ctrl + X**).

```bash
git merge add-search
```

- **Without the editor:**

```bash
git merge add-search --no-edit
```

**4. Look at the graph again.** A new commit sits on top, with a fork below it.

```bash
git log --oneline --graph
```

**5. Check the files.** You should see `contact.html`, `search.html` and `search.css`.

```bash
ls
```

**6.** Go back to the course window and press `v`.

## What the verifier checks

- The newest commit on `main` is a merge commit with two parents.
- `search.html` is on `main`.
- `contact.html` is still on `main`.
- No merge is left half done (Git has no `MERGE_HEAD`).

## If it fails

| What you see | Fix |
|--------------|-----|
| You are stuck in the editor | Press **Ctrl + O**, **Enter**, then **Ctrl + X**. |
| `Already up to date.` | You are on `add-search`. Run `git switch main`, then merge. |
| The verifier says the merge is not finished | You left the message empty, or closed the editor without saving. Run `git merge --continue`, or press `x` and start again. |
| The verifier says there are not two parents | You made a plain commit, or the merge was a fast-forward. Press `x` and run `git merge add-search` on `main`. |
| `fatal: not a git repository` | You are in the wrong folder. Run the `cd` command from "Before you start". |

## After you pass

Press `n` to move on.
