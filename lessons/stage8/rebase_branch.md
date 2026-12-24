# git rebase: a straight history

## Catching up with main

You branched `add-search` from `main`. While you worked, Diego added a contact page and a footer to `main`. Now your branch is behind. You want `main`'s new work under your commits before you open a PR.

You already know one way: `git merge main` on your branch. It ties the two lines together with a merge commit. **`git rebase main`** is the other way. It moves your commits so they start from the tip of `main`.

![Top: git merge main, a fork with a Merge branch commit joining the two lines. Bottom: git rebase main, one straight line where Add search page and Add search styles sit after Add footer, with the old copies drawn dashed below.](../../images/stage8/rebase_branch/01_merge_vs_rebase.png)

Merge keeps the real shape of what happened. Rebase tells the story as if you started your work after `main` moved. Neither is wrong. Rebase gives a history that reads in a straight line.

## Run it

Stand on the branch that moves, and name the branch to rebase onto:

```bash
git switch add-search
git rebase main
```

```text
Successfully rebased and updated refs/heads/add-search.
```

- `git switch add-search` puts you on your feature branch.
- `git rebase main` means "make my commits start from where `main` is now".

Look at the history:

```bash
git log --oneline --graph --all
```

```text
* c56796d (HEAD -> add-search) Add search styles
* dfe149f Add search page
* 79c803a (main) Add footer
* bb23581 Add contact page
* 15b7505 Add about page
* 5dcd98d Add home page
```

One straight line. No merge commit.

## What Git did

Git found where the two branches split, set your commits aside, moved `add-search` to the tip of `main`, and **replayed** your commits one by one on top.

![Before: main ends at Add footer, add-search has Add search page and Add search styles branching from Add about page. After: add-search has the same two commits with new hashes c56796d and dfe149f, placed after Add footer.](../../images/stage8/rebase_branch/02_replay.png)

Look at the hashes. In this run, `Add search page` was `5d904fe` and is now `dfe149f`. `Add search styles` was `b9964cd` and is now `c56796d`. The message and the change are the same, but each commit has a **new parent**, and a hash covers the parent, so the hash changes. Your new hashes will differ from the ones shown here.

The old commits still exist for a while, but no branch points to them. Rebase **rewrites history**. The lesson "Rewriting history safely" says when that is safe.

`main` did not move. Rebase changes only the branch you stand on.

## When a commit conflicts

Rebase replays commits one at a time. If one of them changes the same lines as `main` did, Git stops, like in a merge:

```text
CONFLICT (content): Merge conflict in f
error: could not apply 1ae6388... Edit f on feat
hint: Resolve all conflicts manually, mark them as resolved with
hint: "git add/rm <conflicted_files>", then run "git rebase --continue".
hint: You can instead skip this commit: run "git rebase --skip".
hint: To abort and get back to the state before "git rebase", run "git rebase --abort".
```

The file has the markers you know from Stage 5:

```text
<<<<<<< HEAD
main
=======
feat
>>>>>>> 1ae6388 (Edit f on feat)
```

![Boxes in a row: rebase, stops with CONFLICT, 1 edit file, 2 git add, 3 git rebase --continue, with an arrow back to the stop for the next commit. A blue arrow from the stop leads to git rebase --abort, back to before the rebase.](../../images/stage8/rebase_branch/03_conflict.png)

Fix it the same way, then continue:

```bash
git add f
git rebase --continue
```

Git may open your editor to confirm the commit message. Save and exit (nano: **Ctrl + O**, **Enter**, **Ctrl + X**). If more commits are waiting, Git replays them, and can stop again.

- `git rebase --continue` finishes this commit and moves on.
- `git rebase --abort` forgets everything and puts the branch back as it was before you started. It is always safe.
- `git rebase --skip` throws away the commit that conflicts. Use it only when you mean it.

**The sides swap.** Git builds the new branch from `main`, so `HEAD` (the top part) is `main`'s version. The part under the divider is your commit being replayed. In a merge it is the other way round.

## git pull --rebase

`git pull` is `git fetch` plus a merge. When you and a teammate both added commits, it makes a merge commit like `Merge branch 'main' of github.com:...`. That is the default your `ready_check` set (`pull.rebase false`).

```bash
git pull --rebase
```

is `git fetch` plus a rebase. Your local commits are replayed on top of what you just fetched. No merge commit.

![Top: git pull with a local commit and a remote commit joined by a merge commit. Bottom: git pull --rebase with the same two commits in one line, the local commit moved to the end.](../../images/stage8/rebase_branch/04_pull_rebase.png)

You can make it the rule for one repo:

```bash
git config pull.rebase true
```

Without `--global`, this setting lives in that repo only. This course keeps your global setting at `false`. Teams pick one style and stick with it.

## Merge or rebase?

- **Rebase** your own feature branch to catch up with `main`, before you share it.
- **Merge** when the branch is shared with others, or when you want the record of the fork.
- **Never** rebase a branch that teammates have already pulled. See "Rewriting history safely" at the end of this stage.

## Common mistakes

- **Rebasing the wrong way round.** `git rebase add-search` on `main` moves `main`. Stand on the feature branch and rebase onto `main`.
- **Panicking in a conflict.** `git status` says "You are currently rebasing" (or "interactive rebase in progress"). You are mid-rebase. Fix, `git add`, `git rebase --continue`, or `git rebase --abort`.
- **Running `git commit` mid-rebase to finish.** Use `git rebase --continue` instead.
- **Rebasing after you pushed.** The remote still has the old commits. A normal push is rejected. See "Rewriting history safely".

Press `n` and do the exercise.
