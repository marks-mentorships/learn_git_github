# Remotes, origin and fetch

## A remote is another copy of the repo

Until now every repo lived on your laptop. A **remote** is another copy of the same repo, kept somewhere else: on GitHub, on a server, or in another folder. You and your teammates each keep a copy on your own laptop. The remote is the shared copy that everyone sends work to and gets work from.

![Three boxes in a row: your laptop with commit 4391f05, origin on GitHub with 4391f05 and 312cb5a, and Priya's laptop with both commits. Arrows labelled push and fetch connect each laptop to origin, and a blue push arrow comes from Priya's laptop.](../../images/stage6/remotes_explained/01_three_copies.png)

Git does not need a central server. A remote is just a copy that people agree to treat as the shared one. GitHub hosts that copy for you.

**Clone or fork?** To **clone** a repo is to copy it to your laptop. The copy remembers where it came from. A **fork** is a copy of someone else's repo on GitHub, under your own account. You clone your own repos in this stage. Forks come in Stage 11.

## origin

Every remote has a short name. The name Git gives to the remote you cloned from is **origin**. It is only a nickname for a URL.

```bash
git remote -v
```

```text
origin	https://github.com/sam/git-learn-practice.git (fetch)
origin	https://github.com/sam/git-learn-practice.git (push)
```

- `git remote` lists the remote names.
- `-v` also shows the URL for each one.
- `(fetch)` is the address Git reads from. `(push)` is the address it writes to. They are usually the same.
- If you set up SSH in learn_terminal, the URL may look like `git@github.com:sam/git-learn-practice.git` instead. It is the same repo.

## Remote-tracking branches

Your repo has a branch called `main`. It also keeps a second kind of branch called `origin/main`. This is a **remote-tracking branch**: your laptop's note of where `main` was on `origin` the last time you talked to it.

You never commit on `origin/main`. Git moves it for you when you fetch, pull or push. It only changes when you talk to the remote. It does not update by itself in the background.

```bash
git branch -vv
```

```text
* main 4391f05 [origin/main] Add menu
```

The square brackets show which remote-tracking branch `main` is linked to. That link is called the **upstream**.

## git fetch downloads, git pull also merges

**`git fetch`** asks the remote for commits you do not have and stores them. It moves `origin/main`. It does not touch `main` or your files, so it is always safe.

![Before git fetch only 4391f05 exists, labelled main and origin/main. After git fetch there is a second commit 312cb5a. main stays on 4391f05 and only origin/main moves to 312cb5a.](../../images/stage6/remotes_explained/02_tracking.png)

```bash
git fetch
```

```text
From https://github.com/sam/git-learn-practice
   4391f05..312cb5a  main       -> origin/main
```

`4391f05..312cb5a` says `origin/main` moved from the first commit to the second.

**`git pull`** is `git fetch` followed by a merge of `origin/main` into your current branch. You know merges from Stage 4. If your branch can simply move forward, Git does a fast-forward. If both sides have new commits, Git makes a merge commit, and it can stop with a conflict (Stage 5).

![Two panels. git fetch moves only origin/main to 312cb5a and changes nothing in your files. git pull equals git fetch plus git merge, so main moves too.](../../images/stage6/remotes_explained/03_fetch_pull.png)

Use `git fetch` when you want to look first. Use `git pull` when you want the work now.

## git push

**`git push`** sends your new commits to the remote and moves the remote's `main` to match.

```bash
git push origin main
```

- `origin` is the remote to send to.
- `main` is the branch to send.

The first push of a branch usually adds `-u`:

```bash
git push -u origin main
```

`-u` (short for `--set-upstream`) links your `main` to `origin/main`. After that, plain `git push`, `git pull` and `git status` know where to go. You only need `-u` once per branch.

## Reading "ahead" and "behind"

`git status` compares your branch with its upstream, using your last fetch.

```bash
git status -sb
```

```text
## main...origin/main [ahead 1, behind 2]
```

- **ahead 1**: you have 1 commit that the remote does not.
- **behind 2**: the remote has 2 commits that you do not.
- No brackets means you are in sync.

The long form of `git status` says the same in words: `Your branch is ahead of 'origin/main' by 1 commit.`, `Your branch is behind ... by 2 commits`, or `Your branch and 'origin/main' have diverged`.

![A commit graph where 4391f05 forks into a3f9c1e on main, ahead 1, and 312cb5a then e51d07b on origin/main, behind 2. Beside it, git status -sb shows ahead 1, behind 2.](../../images/stage6/remotes_explained/04_ahead_behind.png)

Remember that these numbers come from your last fetch. Run `git fetch` first to see the real state of GitHub.

## Common mistakes

- **Thinking `origin/main` is live.** It is a snapshot from your last fetch. Run `git fetch` to refresh it.
- **Thinking `git fetch` changes your files.** It never does. Only `git pull` (or a merge) does.
- **Thinking `origin` is a special word.** It is only a nickname. A repo can have other remotes with other names.
- **Pushing before pulling.** If the remote has commits you lack, the push is rejected. You will see that in the last exercise of this stage.

Press `n` to move on.
