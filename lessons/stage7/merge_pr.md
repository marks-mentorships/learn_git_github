# Merge a pull request

## Merge from the terminal

Your PR `add-about` is open. To merge it with `gh`:

```bash
gh pr merge add-about --squash --delete-branch
```

- `add-about` says which PR. It can be the branch name, the PR number (`1`), or the PR address. With nothing, `gh` uses the PR of the branch you are on.
- `--squash` picks the merge style. The lesson "Merge, squash or rebase?" explains all three. **Squash** turns all the commits of the branch into one commit on `main`.
- `--delete-branch` (short: `-d`) deletes the branch after the merge. The help says: *Delete the local and remote branch after merge*.

![On the left, three commits of the branch add-about (e09a4d2 Add about page, f4b21aa Fix typo, 91c0d3e Add heading) flow through a highlighted box "gh pr merge --squash, 3 commits in, 1 out". On the right, main has 7d21b0c Add todo and a new highlighted commit b71840d Add about page (#1).](../../images/stage7/merge_pr/01_squash.png)

The commit message of the squash commit is the PR title with the PR number added, like `Add about page (#1)`. Your PR has one commit, so you see a single commit going in and a single commit coming out. The hashes in the drawing are only an example.

Add one of `--squash`, `--merge` or `--rebase` and `gh` does not ask anything. If you leave them out, `gh` asks you to pick a style and whether to delete the branch.

## What `--delete-branch` does

A branch exists in two places: on your computer, and on GitHub (`origin`). `--delete-branch` removes both:

- **Remotely:** the `add-about` branch on GitHub is deleted.
- **Locally:** your own `add-about` branch is deleted. If you are standing on it, `gh` switches you to `main` first, because Git cannot delete the branch you are on.

You see this in the output:

```text
✓ Squashed and merged pull request sam/git-learn-practice#1 (Add about page)
✓ Deleted local branch add-about and switched to branch main
✓ Deleted remote branch add-about
```

The first line names the PR as `<your login>/git-learn-practice#1`, not just `#1`.

The work is not lost. It is now in `main`, in the squash commit.

![Two boxes, your computer and GitHub (origin), each with main and a branch box add-about struck through and labelled deleted. Below, the command gh pr merge add-about --squash --delete-branch, highlighted.](../../images/stage7/merge_pr/02_delete_branch.png)

If you leave out `--delete-branch`, the branch stays. On the PR page GitHub then shows a **Delete branch** button. Click it to remove the remote branch. Your local copy stays until you delete it yourself.

## Pull `main`

`gh pr merge` changed the repo on GitHub. Your local `main` needs the squash commit. In the last exercise you were standing on `add-about`. So after the merge, `gh` switched you to `main` and ran `git pull --ff-only` for you. The next `git pull` has nothing to do:

```bash
git switch main
git pull
```

```text
Already up to date.
```

`git switch main` is safe even if `gh` already moved you there. If you were on another branch, `gh` only deletes the branch and leaves `main` alone. Then `git pull` downloads the squash commit and adds `about.md` to your folder:

```text
Updating 7d21b0c..b71840d
Fast-forward
 about.md | 3 +++
 1 file changed, 3 insertions(+)
 create mode 100644 about.md
```

Your hashes will differ. Check the file is there with `ls`. You should see `about.md` next to `README.md`, `notes.md` and `todo.md`.

![Two boxes labelled local main. Before the merge it lists README.md, notes.md, todo.md. A blue arrow labelled gh pr merge leads to the same list with about.md highlighted, because gh switches to main and pulls for you. A box below reads PR #1: MERGED.](../../images/stage7/merge_pr/03_pull_main.png)

## Merge on github.com

On the PR page, press the green **Merge pull request** button. The arrow next to it opens the list of styles (**Create a merge commit**, **Squash and merge**, **Rebase and merge**). Pick **Squash and merge**, press **Confirm squash and merge**, then press **Delete branch**. Then run `git switch main` and `git pull` in your terminal. It is the same result.

## Common mistakes

- **Forgetting `git pull`.** The PR says merged on GitHub, but `about.md` is missing on your computer. Pull.
- **Deleting the branch by hand with `git branch -d add-about`.** After a squash merge, Git does not see your commits in `main`, so `-d` may refuse with `not fully merged`. It refuses once `origin/add-about` is gone from your computer (after `git fetch --prune`). While `origin/add-about` still exists locally, `-d` succeeds and prints a warning that the branch is merged to `origin/add-about` but not yet to `HEAD`. `--delete-branch` takes care of this for you. If you must, `git branch -D add-about` forces the delete.
- **Merging the wrong PR.** Name it: `gh pr merge add-about` or `gh pr merge 1`. Check first with `gh pr list`.
- **Running `gh pr merge` outside the repo folder.** `gh` needs the repo. Run it in `~/git-learn-practice`.

Press `n` and do the exercise.
