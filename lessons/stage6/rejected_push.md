# When a push is rejected

## Two people, one branch

Sooner or later you will push and Git will say no. It happens when GitHub's `main` has a commit that your laptop does not have. A teammate pushed first. Or you edited a file on github.com. Now your laptop and GitHub each have a commit the other lacks.

![A commit graph. 5af03c1 Add todo list forks into 8e21f4c Update notes on origin/main, edited on github.com, and 2b7d9a3 Update todo list on main, made on your laptop. A note says each side has a commit the other lacks, and Git refuses to guess how to combine them. The status is ahead 1, behind 1.](../../images/stage6/rejected_push/01_race.png)

Pushing your commit would overwrite the other one, because GitHub's `main` can only move forward. Git refuses.

## Read the rejection

```bash
git push
```

```text
To https://github.com/sam/git-learn-practice.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to 'https://github.com/sam/git-learn-practice.git'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally. This is usually caused by another repository pushing to
hint: the same ref. If you want to integrate the remote changes, use
hint: 'git pull' before pushing again.
hint: See the 'Note about fast-forwards' in 'git push --help' for details.
```

- `! [rejected]` means the push failed.
- `main -> main` is your local branch going to the remote branch.
- `(fetch first)` is the reason: the remote has commits you have not fetched. Run `git pull`.
- If you had already run `git fetch`, the reason reads `(non-fast-forward)`. It means the same: the remote has moved on, so combine the work first.

The rejection is not an error in your work. Nothing was sent, and your commit is safe on your laptop.

![A terminal showing git push printing the line rejected, main -> main (fetch first), with fetch first circled in blue. Below, nothing was sent and the commit is safe on your laptop. A side note says fetch first means pull first.](../../images/stage6/rejected_push/02_rejected.png)

## The fix: pull, then push

`git pull` fetches GitHub's commit and merges it into yours. Your setup has `pull.rebase false`, so Git merges.

```bash
git pull
```

```text
From https://github.com/sam/git-learn-practice
   5af03c1..8e21f4c  main       -> origin/main
Merge made by the 'ort' strategy.
 notes.md | 1 +
 1 file changed, 1 insertion(+)
```

Git may open your editor with the message `Merge branch 'main' of https://github.com/sam/git-learn-practice`. Save and exit (nano: **Ctrl + O**, **Enter**, **Ctrl + X**), or run `git pull --no-edit` next time.

The two commits touched different files, so Git merged them without help. If both commits changed the same lines, `git pull` stops with `CONFLICT`. That is the conflict from Stage 5: open the file, keep the lines you want, remove the markers, then `git add` and `git commit`. After that you push as normal.

Now your branch holds both commits, and the push is a plain fast-forward for GitHub:

```bash
git push
```

```text
To https://github.com/sam/git-learn-practice.git
   8e21f4c..f6c01d4  main -> main
```

![Top, git pull: 5af03c1 forks into 8e21f4c on origin/main and 2b7d9a3, which meet in the merge commit f6c01d4 on main, ahead 2, behind 0. Bottom, git push: 8e21f4c..f6c01d4 main -> main, origin/main equals main, and GitHub keeps your commit, the edit and the merge.](../../images/stage6/rejected_push/03_pull_then_push.png)

## Never force it

Git offers `git push --force`, which overwrites GitHub's `main` with yours. It deletes the other person's commit from GitHub. Do not use it on a shared branch to get past a rejection. Pull and merge instead.

## Common mistakes

- **Running `git push --force`.** It throws away your teammate's work. Use `git pull` instead.
- **Panicking at the red `error:` line.** It only says the push did not happen.
- **Pulling with `--rebase` here.** It is a valid choice (Stage 8), but this exercise checks for a merge commit.
- **Leaving conflict markers in a file after a conflicted pull.** Remove all `<<<<<<<`, `=======` and `>>>>>>>` lines before you commit.

Press `n` and do the exercise.
