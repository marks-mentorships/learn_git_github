# Open a pull request

## Push the branch first

A pull request needs a branch on GitHub. You make the branch on your computer, commit, and push it:

```bash
git switch -c add-about
git add about.md
git commit -m "Add about page"
git push -u origin add-about
```

- `git switch -c add-about` makes the branch and moves you onto it.
- `git push -u origin add-about` sends the branch to `origin` (GitHub). `-u` (short for `--set-upstream`) links your local branch to `origin/add-about`, so later a plain `git push` and `git pull` know where to go.

The push prints a few lines. Two matter:

```text
remote: Create a pull request for 'add-about' on GitHub by visiting:
remote:      https://github.com/your-name/git-learn-practice/pull/new/add-about
...
branch 'add-about' set up to track 'origin/add-about'.
```

The first line is GitHub offering you a link to open the PR. The last line confirms `-u` worked.

![Two boxes. On your computer, commit boxes 7d21b0c main and e09a4d2 add-about. On GitHub (origin), the same two commits after a blue arrow labelled git push -u origin add-about, with the add-about commit highlighted.](../../images/stage7/first_pr/01_push_branch.png)

## Open the PR with `gh`

From the branch, run:

```bash
gh pr create --title "Add about page" --body "Adds about.md with a short description of the repo."
```

- `--title` is the headline people see in lists.
- `--body` is the longer text under it. Say what changed and why.
- `gh` opens the PR from the branch you are on into the default branch (`main`).

It prints the address of the new PR. The number at the end is the PR number:

```text
Creating pull request for add-about into main in your-name/git-learn-practice

https://github.com/your-name/git-learn-practice/pull/1
```

![A terminal with the command gh pr create --title "Add about page" --body "Adds about.md." and its output, ending in the address https://github.com/your-name/git-learn-practice/pull/1, with a blue arrow from the label "the PR number" to the 1.](../../images/stage7/first_pr/02_gh_pr_create.png)

Without `--title` and `--body`, `gh` asks you for both in the terminal. `--fill` copies them from your commit message, which suits a one-commit PR. `--draft` opens the PR as a draft, a PR marked "not ready for review yet".

See what you made:

```bash
gh pr list
```

```text
Showing 1 of 1 open pull request in your-name/git-learn-practice

ID  TITLE           BRANCH     CREATED AT
#1  Add about page  add-about  less than a minute ago
```

## The web way

You can do the same on github.com. After you push, open the repo page. GitHub shows a yellow banner: **"add-about had recent pushes"** with a green **Compare & pull request** button. Click it, check the title and the branch pair (`base: main` on the left, `compare: add-about` on the right), then press **Create pull request**.

**Mac:** run `gh browse` to open the repo page.

**WSL:** run `gh browse -n` and open the address it prints in Windows.

If the banner is gone, go to the **Pull requests** tab and press **New pull request**. Pick `add-about` as the compare branch.

![A repo page on GitHub with a banner "add-about had recent pushes 1 minute ago" and a highlighted button Compare & pull request, with a note that if the banner is gone you use the Pull requests tab and New pull request.](../../images/stage7/first_pr/03_banner.png)

Both ways give the same PR. Use whichever you prefer.

## Common mistakes

- **`gh pr create` asks "Where should we push the 'add-about' branch?".** The branch is not on GitHub yet. Pick `origin` and `gh` pushes it for you. Or push first with `git push -u origin add-about`. You see "you must first push the current branch to a remote" only when `gh` cannot ask (for example in a script).
- **You are on `main` when you run `gh pr create`.** There is nothing to compare. Switch to the branch first.
- **The PR has a different title than you planned.** Edit it on the PR page, or run `gh pr edit --title "..."`. The PR updates in place.
- **Running `gh` outside the repo folder.** `gh` reads the repo from the folder you are in. Run it in `~/git-learn-practice`.

Press `n` and do the exercise.
