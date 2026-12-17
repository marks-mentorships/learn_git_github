# Push and pull with a local remote

## Practice without GitHub first

A remote does not have to be on the internet. Any other copy of a repo can be a remote, even a folder next to yours. In this exercise a folder plays the part of GitHub. Everything stays on your laptop, so nothing can go wrong online.

The exercise folder holds three things:

- **`server.git`**: the shared copy. It is a **bare repo**: it has the history but no working files, which is how servers keep repos. Its name ends in `.git` by habit.
- **`laptop/`**: your clone. You work here.
- **`teammate/`**: Priya's clone. She already pushed a commit.

![Three boxes in the folder playground/local_remote: laptop with commit 4391f05, server.git with 4391f05 and 312cb5a, and teammate with both. Push and pull arrows connect them. A note says laptop was cloned before Priya pushed, so it is one commit behind.](../../images/stage6/local_remote/01_three_folders.png)

`laptop/` was cloned before Priya's push. So `server.git` is one commit ahead of it, and your clone does not know yet.

## Look before you work

Inside `laptop/`, ask the server what is new:

```bash
git fetch
git status -sb
```

```text
From ../server
   4391f05..312cb5a  main       -> origin/main
## main...origin/main [behind 1]
```

The `origin` of `laptop/` is the folder `../server.git`. Git shows `../server` because it hides the `.git` ending.

![A terminal showing git fetch printing 4391f05..312cb5a, git status -sb printing behind 1, and git log of origin/main listing Add specials board above Add menu. Next to it, main stays on 4391f05 while origin/main sits on 312cb5a.](../../images/stage6/local_remote/02_behind.png)

You can read what arrived before you merge it:

```bash
git log --oneline origin/main
```

## Commit, pull, push

You make a commit while the server has moved on. Your history and the server's history now have different last commits. Run `git pull`: Git fetches, then merges, and makes a **merge commit**.

```bash
git pull
```

```text
Merge made by the 'ort' strategy.
 specials.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 specials.txt
```

Git may open your editor first with the message `Merge branch 'main' of ../server`. Save and close it (nano: **Ctrl + O**, **Enter**, **Ctrl + X**). `git pull --no-edit` skips the editor.

Now your `main` has everything. Send it:

```bash
git push
```

```text
To ../server.git
   312cb5a..2e6d139  main -> main
```

The hashes you see will differ, because your commit has your own name and time.

![Three panels. 1 commit: server.git main is at Add specials board, laptop main is at Add opening hours, both on top of 4391f05. 2 git pull: laptop main becomes a merge commit with two parents. 3 git push: server.git main moves to the same merge commit. After the push the status is ahead 0, behind 0.](../../images/stage6/local_remote/03_pull_push.png)

Order matters: **pull, then push**. A push only works if your branch already contains everything the remote has. The last exercise of this stage shows what happens when it does not.

## Common mistakes

- **Working in the wrong folder.** Run Git commands inside `laptop/`, not in `playground/local_remote/`. The outer folder is not a repo. `git status` there says `fatal: not a git repository`.
- **Forgetting `git push` after the pull.** The merge exists only on your laptop until you push it.
- **Pushing from `teammate/`.** That is Priya's clone. Leave it alone.
- **Stuck in the editor after `git pull`.** It is the merge message. Save and exit, or use `--no-edit` next time.

Press `n` and do the exercise.
