# Exercise: Your practice repo on GitHub

## Goal

Create a private repo called `git-learn-practice` on your GitHub account. Clone it to `~/git-learn-practice`. Commit a `README.md` and push `main`.

## Before you start

This exercise works on your own GitHub account, not in the course playground. Use a terminal tab (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab) and go to your home folder:

```bash
cd ~
```

Check that you are logged in to GitHub:

```bash
gh auth status
```

You should see `Logged in to github.com`. If not, go back to learn_terminal and run `gh auth login`.

## Steps

**1. Create the repo and clone it.** Run this from `~`.

```bash
gh repo create git-learn-practice --private --clone
```

**2. Go into the clone.** It is empty.

```bash
cd ~/git-learn-practice
git remote -v
```

You should see two `origin` lines that end in `git-learn-practice.git`.

**3. Write the README and commit it.**

```bash
printf '# git-learn-practice\n' > README.md
git add README.md
git commit -m "Add README"
```

**4. Push `main` and set the upstream.**

```bash
git push -u origin main
```

**5. Look at it on GitHub.** The page should list `README.md` and say Private.

```bash
gh browse
```

**6.** Go back to the course window and press `v`.

## What the verifier checks

- A repo named `git-learn-practice` exists on your GitHub account and is private.
- `~/git-learn-practice` has an `origin` that points to your repo.
- `README.md` is on GitHub's `main` branch.
- Your local `main` tracks `origin/main`.
- Your local `main` and `origin/main` are level (ahead 0, behind 0).

## If it fails

| What you see | Fix |
|--------------|-----|
| `Name already exists on this account` | The repo exists from an earlier try. Run `cd ~` and `gh repo clone git-learn-practice`, then continue at step 3. |
| `gh: command not found` or `not logged in` | Finish `gh auth login` from learn_terminal first. |
| `error: src refspec main does not match any` | You have no commit yet. Do step 3, then push. |
| `git branch --show-current` prints `master` | Run `git branch -M main`, then `git push -u origin main`. |
| `fatal: not a git repository` | You are not inside `~/git-learn-practice`. Run `cd ~/git-learn-practice`. |
| The verifier says `No private repo named git-learn-practice on your account.` and the repo exists | It is public. Run `cd ~/git-learn-practice`, then `gh repo edit --visibility private --accept-visibility-change-consequences`. Or change it under Settings on github.com. |
| `Permission denied` on push | Your login is not set up. Run `gh auth status` and fix it as in learn_terminal. |

## After you pass

You now have a practice repo. The next two exercises and Stages 7 and 11 reuse it. Press `n` to move on.
