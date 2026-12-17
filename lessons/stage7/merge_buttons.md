# Merge, squash or rebase?

## Three buttons

On a PR page, the green **Merge pull request** button has an arrow next to it. It offers three ways to merge:

- **Create a merge commit** (`gh pr merge --merge`)
- **Squash and merge** (`gh pr merge --squash`)
- **Rebase and merge** (`gh pr merge --rebase`)

All three put the PR's changes into `main`. They differ in what the history of `main` looks like afterwards. To see it, take one small project. `main` has three commits. The branch `add-search` has two more commits, and `main` also got `Add contact page` after the branch started. Here is what each button leaves behind. The hashes come from a sample run, yours will differ.

![A dropdown on a PR page: the Merge pull request button with an arrow, and below it three options: Create a merge commit (keeps every commit plus a join), Squash and merge (many commits become 1, highlighted), Rebase and merge (replays commits, no join). Under each, the matching gh pr merge flag.](../../images/stage7/merge_buttons/01_three_buttons.png)

## 1. Create a merge commit

GitHub does a three-way merge, the same as `git merge --no-ff` on your computer. Every commit of the branch stays, and a new **merge commit** joins the two lines.

```bash
git log --oneline --graph
```

```text
*   d455706 Merge pull request #3 from sam/add-search
|\
| * 1c352fa Add search styles
| * a9d7c7b Add search page
* | e684b94 Add contact page
|/
* 42d319a Add about page
* 1cc74f5 Add home page
```

The merge commit has two parents. Its message is `Merge pull request #3 from sam/add-search`.

![Commit boxes: 42d319a Add about page on the left, e684b94 Add contact page above and a9d7c7b Add search page then 1c352fa Add search styles below, and a highlighted merge commit d455706 Merge pull request #3 with arrows to both e684b94 and 1c352fa, labelled two parents.](../../images/stage7/merge_buttons/02_merge_commit.png)

- **Good:** nothing is rewritten. You see exactly when the PR landed and every step of the work.
- **Bad:** the graph gets busy. Every PR adds a loop and a merge commit.

## 2. Squash and merge

GitHub takes all the commits of the branch and makes **one** new commit on `main` with the same final changes. The branch's own commits do not reach `main`.

```text
* b71840d Add search (#3)
* e684b94 Add contact page
* 42d319a Add about page
* 1cc74f5 Add home page
```

The message is the PR title with the PR number added. (If the PR has just one commit, GitHub uses that commit's message.) You can edit the message before you confirm.

![Top row: main with 42d319a Add about page, e684b94 Add contact page and a highlighted b71840d Add search (#3), labelled one commit, one parent. Bottom row: the branch add-search with a9d7c7b Add search page and 1c352fa Add search styles, with a note that these two never reach main.](../../images/stage7/merge_buttons/03_squash.png)

- **Good:** `main` is one line, one commit per PR. To undo a PR, you revert one commit. Messy work-in-progress commits like `fix typo again` disappear.
- **Bad:** the detail is gone from `main`. You cannot cherry-pick a single step of the work. And Git does not see your local branch as merged, so `git branch -d` may refuse (see Stage 4). It refuses once `origin/add-search` is gone from your computer (after `git fetch --prune`). Before that, it deletes the branch with a warning. `git branch -D` always forces it.

## 3. Rebase and merge

GitHub copies each commit of the branch onto the tip of `main`, one after the other, and moves `main` forward. Nothing joins, nothing is squashed.

```text
* 1886287 Add search styles
* 4d9ed6a Add search page
* e684b94 Add contact page
* 42d319a Add about page
* 1cc74f5 Add home page
```

The graph is a straight line, with every commit of the branch. But those commits are **copies**. They have new hashes (`4d9ed6a` instead of `a9d7c7b`), because a commit's hash depends on its parent, and the parent changed. Stage 8 teaches rebase in full.

![A straight line of five commits: 42d319a Add about page, e684b94 Add contact page, and two highlighted new commits 4d9ed6a Add search page and 1886287 Add search styles. Below, the old commits a9d7c7b and 1c352fa with arrows up to their copies, labelled copied as new commits.](../../images/stage7/merge_buttons/04_rebase.png)

- **Good:** a straight, readable history with each commit kept.
- **Bad:** hashes change, so your local copy of the branch no longer matches `main`. Delete the branch after the merge and do not reuse it. If the branch cannot be replayed without a conflict, GitHub greys this button out.

## Which one do teams pick?

| Team habit | Choice |
|------------|--------|
| Small PRs, one idea each, messy commit messages along the way | **Squash and merge**. The most common choice. |
| Long-lived branches where each commit matters, or you need to show when a branch landed | **Create a merge commit** |
| Careful commits, each one clean and tested, and a team that wants a straight line | **Rebase and merge** |

There is no right answer. Use the style the repo asks for. If you are unsure, squash.

A repo owner can allow only some of the buttons. Go to the repo **Settings**, then **General**, scroll to **Pull Requests**, and tick or untick **Allow merge commits**, **Allow squash merging** and **Allow rebase merging**. If only one is allowed, the button shows only that one. If you try `gh pr merge --merge` when it is off, you get an error that says the style is not allowed.

**Mac:** run `gh browse --settings` to open the Settings page.

**WSL:** run `gh browse --settings -n` and open the address it prints in Windows.

## Common mistakes

- **Picking a style because the button is green.** The default button is the one the repo set. Read the label before you click.
- **Reusing a branch after a squash or rebase merge.** Your old commits are not in `main`. Start a new branch from `main`.
- **Using merge commits and expecting a straight line.** You get loops. That is how that style looks.
- **Thinking squash loses your work.** The final changes are all in `main`. Only the step-by-step commits are left out.

Press `n` to move on.
