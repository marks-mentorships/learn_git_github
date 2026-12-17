# git push and git pull

## Work flows both ways

Your practice repo now exists in two places: GitHub (`origin`) and `~/git-learn-practice`. Work can start in either place. This lesson covers both directions:

- **GitHub to your laptop:** `git pull`.
- **Your laptop to GitHub:** `git push`.

## A change made on github.com

You can edit files on the GitHub website. Open the repo, then use **Add file > Create new file**, or the pencil icon on an existing file. Type a file name and some text, press **Commit changes**, type a commit message, and commit to `main`. GitHub makes a real commit on `main`, with your name on it.

![On the left, a mock GitHub page for git-learn-practice with Add file, Create new file, the name notes.md, the text Notes from GitHub, the message Add notes, and a Commit changes button in blue. On the right, origin has commits c7e9a02 and d41b6e8, while your laptop only has c7e9a02 and is behind 1.](../../images/stage6/push_pull/01_edit_on_github.png)

Your laptop does not know yet. After a `git fetch`, `git status` shows it:

```bash
git fetch
git status -sb
```

```text
## main...origin/main [behind 1]
```

## git pull brings it down

```bash
git pull
```

```text
From https://github.com/sam/git-learn-practice
   c7e9a02..d41b6e8  main       -> origin/main
Updating c7e9a02..d41b6e8
Fast-forward
 notes.md | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 notes.md
```

The two `From ...` lines appear only if you had not fetched yet. If `git fetch` already downloaded the commit, `git pull` starts at `Updating ...`.

**Fast-forward** means your `main` only had to move forward to catch up. Nothing needed merging, so Git made no merge commit. `notes.md` is now in your folder.

![Before git pull, main is on c7e9a02 and origin/main is on d41b6e8. After git pull, main and origin/main are both on d41b6e8. The output shows Updating, Fast-forward and notes.md | 1 +.](../../images/stage6/push_pull/02_pull.png)

Your commit hashes will differ from the ones in the pictures.

## git push sends your work up

Make a commit on your laptop. Then check where you stand:

```bash
git status -sb
```

```text
## main...origin/main [ahead 1]
```

Push it:

```bash
git push
```

```text
To https://github.com/sam/git-learn-practice.git
   d41b6e8..5af03c1  main -> main
```

`d41b6e8..5af03c1` says GitHub's `main` moved from the old commit to your new one. Open the repo on GitHub and your commit is in the history.

![Top: commits c7e9a02, d41b6e8 and 5af03c1, with origin/main on d41b6e8 and main on 5af03c1, and git status showing ahead 1. Bottom: after git push both origin/main and main are on 5af03c1 and nothing shows in brackets.](../../images/stage6/push_pull/03_push.png)

## A good habit

Run `git pull` before you start work, and `git push` when you finish a piece of it. If you pull first, your push is almost always a simple fast-forward. When someone else pushed in between, the push fails. That is the next lesson.

## Common mistakes

- **Editing on GitHub and then on your laptop without pulling.** Your laptop is now behind. Pull first.
- **Forgetting to commit before you push.** `git push` sends commits, not files. If you see `Everything up-to-date` after editing a file, run `git add` and `git commit` first.
- **Pulling with uncommitted edits to the same file.** Git refuses and asks you to commit or stash first. Commit your work, then pull.
- **Expecting `git push` to show your change at once on the web page you already had open.** Reload the page.

Press `n` and do the exercise.
