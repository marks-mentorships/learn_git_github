# Exercise: git push and git pull

## Goal

Add a file on github.com and pull it down. Then commit a file on your laptop and push it up. Both commits end up on `origin/main` and your laptop is level with GitHub.

## Before you start

This exercise uses your practice repo, not the course playground. Open a terminal tab (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab) and go there:

```bash
cd ~/git-learn-practice
```

## Steps

**1. Open the repo in your browser.**

```bash
gh browse
```

If no browser opens on WSL, run `gh browse --no-browser`, then paste the URL into your browser.

**2. Create `notes.md` on GitHub.** Click **Add file**, then **Create new file**. Name it `notes.md`. Type any text, for example `Notes from GitHub`. Click **Commit changes...**. Set the commit message to exactly `Add notes`, keep **Commit directly to the main branch**, and click **Commit changes**.

**3. See that you are behind.** Your laptop does not know about the commit yet.

```bash
git fetch
git status -sb
```

```
## main...origin/main [behind 1]
```

**4. Pull it.** This is a fast-forward.

```bash
git pull
ls
```

You should see `README.md` and `notes.md`.

**5. Make a local commit.**

```bash
printf -- '- learn git\n' > todo.md
git add todo.md
git commit -m "Add todo list"
```

**6. Push it.**

```bash
git push
```

**7. Check that you are level.** Nothing should show in brackets.

```bash
git status -sb
```

**8.** Go back to the course window and press `v`.

## What the verifier checks

- GitHub's `main` has a commit named `Add notes`.
- GitHub's `main` has a commit named `Add todo list`.
- `notes.md` and `todo.md` are both in your local `main`.
- Your local `main` and `origin/main` are level (ahead 0, behind 0).

## If it fails

| What you see | Fix |
|--------------|-----|
| The verifier says `GitHub has no commit named Add notes.` | The commit message on GitHub must be exactly `Add notes`. Edit it by making a new commit, or create the file again with that message. |
| `notes.md` is missing locally | You did not pull. Run `git pull` inside `~/git-learn-practice`. |
| `! [rejected] main -> main (fetch first)` | GitHub has a commit you lack. Run `git pull`, then `git push`. The next exercise covers this. |
| `Everything up-to-date` | Your commit is missing. Run `git add todo.md` and `git commit -m "Add todo list"`. |
| `fatal: not a git repository` | Run `cd ~/git-learn-practice`. |
| Your commit message on GitHub says `Create notes.md` | You did not change the default message. Change it in the dialog before you commit. |

## After you pass

Press `n` to move on.
