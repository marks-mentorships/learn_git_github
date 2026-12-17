# Your practice repo on GitHub

## One repo for the next three stages

You will make one repo on your own GitHub account and use it for Stages 6, 7 and 11. Each exercise builds on the one before. The repo is called `git-learn-practice`. It is **private**: only you can see it. Nothing you do there affects anyone else.

You will only create it and clone it once. The folder lives at `~/git-learn-practice`, in your home folder, not inside the course folder.

## One command makes the repo and the clone

You met `gh` in learn_terminal. It can create a repo on GitHub and clone it in one go. Run it from your home folder:

```bash
cd ~
gh repo create git-learn-practice --private --clone
```

- `gh repo create git-learn-practice` makes a new repo with that name on your account.
- `--private` keeps it hidden from everyone else.
- `--clone` copies it to a new folder in the current directory. That is why you run it from `~`.

```text
✓ Created repository sam/git-learn-practice on github.com
  https://github.com/sam/git-learn-practice
✓ Added remote https://github.com/sam/git-learn-practice.git
```

The repo has no commits yet, so there is nothing to download. `gh` sets up the folder and `origin` for you.

![A command gh repo create git-learn-practice --private --clone with two arrows. Arrow 1 creates a private empty repo on github.com. Arrow 2 clones it to ~/git-learn-practice. A blue arrow marks origin as the link from the clone back to GitHub.](../../images/stage6/practice_repo/01_create_clone.png)

The clone already has `origin` set. Check it:

```bash
cd ~/git-learn-practice
git remote -v
```

```text
origin	https://github.com/sam/git-learn-practice.git (fetch)
origin	https://github.com/sam/git-learn-practice.git (push)
```

## Make the first commit and push it

An empty repo has no `main` yet. The first commit creates it. Make a `README.md`, commit it, and push:

```bash
printf '# git-learn-practice\n' > README.md
git add README.md
git commit -m "Add README"
git push -u origin main
```

```text
To https://github.com/sam/git-learn-practice.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
```

`* [new branch]` means GitHub had no `main` and now has one. Your hashes will differ from the ones in the pictures.

![Left, your laptop with README.md and commit c7e9a02 Add README on main. Right, GitHub after the push with README.md and the same commit. A blue arrow labelled git push -u origin main joins them.](../../images/stage6/practice_repo/02_first_push.png)

## What -u does

`-u` links your local `main` to `origin/main` (its upstream). You only need it on the first push of a branch. After that, `git push`, `git pull` and `git status` need no extra words.

![Left, first time: git push -u origin main, where origin is the remote, main is the branch, and -u remembers the pair, linking main and origin/main with two blue arrows. Right, every time after: git push, git pull and git status need no names.](../../images/stage6/practice_repo/03_upstream.png)

## See it on GitHub

Open the repo in your browser:

```bash
gh browse
```

You should see `README.md` and a **Private** label next to the repo name. If no browser opens (this can happen on WSL), run `gh browse --no-browser`. It prints the URL, and you paste it into any browser.

## Common mistakes

- **Running `gh repo create` in the wrong folder.** The clone lands in whatever folder you are in. Go to `~` first.
- **Making the repo public.** `--private` matters. Public means everyone on the internet can read it.
- **Skipping the commit.** `git push` on an empty repo says `error: src refspec main does not match any`. There is nothing to push yet. Commit first.
- **Leaving out `-u`.** The push still works, but later `git pull` asks you to name the remote and branch.

Press `n` and do the exercise.
