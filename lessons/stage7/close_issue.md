# Close an issue with a PR

## Issues and PRs work together

An **issue** is a note on GitHub: a bug, a request, a task. You met `gh issue list` in learn_terminal. A PR is often the answer to an issue. GitHub can link the two, and close the issue by itself when the PR is merged.

The loop:

1. Write the issue. Note its number.
2. Make a branch, do the work, push.
3. Open a PR whose body says `Closes #N`.
4. Merge the PR. The issue closes.

![Four boxes in a row: issue #2 Add a contributing guide, branch add-contributing, pull request with body Closes #2, merge squash and merge. Below, a blue arrow from a box issue #2 Open to a box issue #2 Closed, with the note that the merge closes it for you.](../../images/stage7/close_issue/01_issue_to_pr.png)

## Create the issue

```bash
gh issue create --title "Add a contributing guide" --body "New contributors need to know how to send a change."
```

It prints the address of the new issue:

```text
https://github.com/your-name/git-learn-practice/issues/2
```

The number at the end is the issue number. Here it is `2`. Issues and PRs share one counter in a repo, so if your first PR was `#1`, your first issue is `#2`. Use the number you get, not mine.

## Closing keywords

Put one of these words, then the number, in the **body** of the PR:

```text
Closes #2
Fixes #2
Resolves #2
```

- The keyword can be any case. `closes`, `fixes` and `resolves` all work. So do `close`, `fix`, `resolve` and their past tenses.
- The `#2` must be the issue number in the same repo. For another repo, write `Closes your-name/other-repo#2`.
- One keyword per issue. `Closes #2, #3` only closes `#2`. Write `Closes #2, closes #3`.
- A keyword in a commit message works too, once that commit reaches the default branch.

![A PR page titled Add contributing guide whose body says Adds CONTRIBUTING.md with the steps to send a change, then Closes #2 highlighted, with Fixes #2 and Resolves #2 beside it. A blue arrow points at them from the note write it in the PR body.](../../images/stage7/close_issue/02_keywords.png)

## Only the default branch counts

The issue closes when the PR merges into the **default branch**. That is `main` in your repo, the branch GitHub shows first. If a PR with `Closes #2` merges into another branch, the issue stays open.

Before you merge, look at the PR page. When the link is set, GitHub writes *"Successfully merging this pull request may close issue #2"* and lists the issue in the **Development** panel on the right.

![Two PR boxes that both say Closes #2. The left one merges add-contributing into main, and below it issue #2: Closed is highlighted. The right one merges add-contributing into draft, and below it issue #2: Open is struck through.](../../images/stage7/close_issue/03_default_branch.png)

## See the result

After you merge, check the issue:

```bash
gh issue view 2 --json state --jq .state
```

```text
CLOSED
```

GitHub also records which PR closed the issue. The issue page shows it in the timeline.

**Mac:** run `gh browse 2` to open the issue page.

**WSL:** run `gh browse 2 -n` and open the address it prints in Windows.

If you close an issue by hand, the timeline names no PR. The verifier asks GitHub for the PRs that closed the issue. That is how it knows the PR did the job.

`gh` 2.73 and newer can print that list in the terminal:

```bash
gh issue view 2 --json closedByPullRequestsReferences
```

```text
{"closedByPullRequestsReferences":[{"number":3, ...}]}
```

Older versions answer `Unknown JSON field`. The `gh` that Ubuntu installs with `apt` is one of them. Run `gh --version` to see yours. The exercise does not need this command.

To see all closed issues, run `gh issue list --state closed`.

## Common mistakes

- **Writing the keyword in the title.** Put it in the PR body.
- **Using a word GitHub does not know.** `Closing #2` or `Related to #2` links nothing. Use `Closes`.
- **Putting the number wrong.** `Closes 2` without `#` does nothing.
- **Merging into a branch that is not `main`.** The issue stays open.
- **Closing the issue by hand.** It works, but the PR link is lost.

Press `n` and do the exercise.
