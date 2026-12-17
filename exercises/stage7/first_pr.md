# Exercise: Open a pull request

## Goal

Add an `about.md` file on a new branch called `add-about`, push the branch, and open a pull request titled `Add about page` into `main`. Leave the PR open. You merge it in the next exercise.

## Before you start

This exercise uses your practice repo, not a playground folder. Open a **second terminal tab** (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab). Go to the repo:

```bash
cd ~/git-learn-practice
```

You should have `README.md`, `notes.md` and `todo.md` on `main`, all pushed in Stage 6.

## Steps

**1. Update `main`.** Start every branch from an up-to-date `main`.

```bash
git switch main && git pull
```

It should print `Already up to date.`

**2. Make the branch.**

```bash
git switch -c add-about
```

**3. Write `about.md`.** This puts two lines in a new file.

```bash
printf '# About\n\nThis repo is where I practise Git and GitHub.\n' > about.md
```

**4. Commit it.**

```bash
git add about.md
git commit -m "Add about page"
```

**5. Push the branch with `-u`.**

```bash
git push -u origin add-about
```

The output ends with `branch 'add-about' set up to track 'origin/add-about'.`

**6. Open the PR.** Pick one way.

- **With `gh`:**

```bash
gh pr create --title "Add about page" --body "Adds about.md with a short description of the repo."
```

- **On the web:** run `gh browse` (WSL: `gh browse -n`), click **Compare & pull request**, keep the title `Add about page`, and press **Create pull request**.

**7. See it.**

```bash
gh pr list
```

You should see one open PR called `Add about page` from `add-about`.

**8.** Go back to the course window and press `v`.

## What the verifier checks

- Your practice repo `git-learn-practice` has an **open** pull request whose branch is `add-about`.
- That PR is titled exactly `Add about page`.

## If it fails

| What you see | Fix |
|--------------|-----|
| `a pull request for branch "add-about" into branch "main" already exists` | You already opened it. Run `gh pr list` and move on. |
| `you must first push the current branch to a remote` | `gh` could not ask where to push. Run `git push -u origin add-about`, then `gh pr create` again. |
| `fatal: A branch named 'add-about' already exists` | Run `git switch add-about` and carry on from step 3. |
| `gh pr create` asks "Where should we push the 'add-about' branch?" | You skipped step 5. Pick `origin`, or press `Ctrl + C` and run the push yourself. |
| The verifier says `Open a pull request titled "Add about page" from the branch add-about` and `gh pr list` shows the PR with another title | Run `gh pr edit --title "Add about page"`. |
| The same message, and `gh pr list` shows no PR | The PR was merged or closed. Run `gh pr list --state all`. If it is closed, run `gh pr reopen add-about`. |
| `gh: no git remotes found` or it names a different repo | You are in the wrong folder. Run the `cd` command from "Before you start". |

## After you pass

Leave the PR open. Press `n` to move on.
