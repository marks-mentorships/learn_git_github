# The GitHub flow

## The idea

In Stage 6 you pushed straight to `main`. That works for a practice repo. On a team, nobody pushes straight to `main`. Everyone works on a **branch**, then asks for it to be merged. That ask is a **pull request** (PR).

A PR is a request to merge one branch into another. It is also a page where people can see the changes, talk about them, and run checks before anything is merged.

The loop has eight steps. Teams call it the **GitHub flow**:

1. **Update `main`:** `git switch main`, then `git pull`.
2. **Make a branch:** `git switch -c add-about`.
3. **Edit and commit** as usual.
4. **Push the branch:** `git push -u origin add-about`.
5. **Open a PR** from `add-about` into `main`.
6. **Review:** teammates read the diff and comment, approve, or ask for changes.
7. **Merge** the PR.
8. **Clean up:** `git switch main`, `git pull`, and delete the branch.

![Eight boxes in a snake: steps 1 to 4 on your computer (git switch main and git pull, git switch -c add-about, edit files and git commit, git push -u origin add-about), then steps 5 to 8 right to left (open the PR with gh pr create, review, squash merge, git switch main and git pull), with a blue arrow from step 8 back up to step 1.](../../images/stage7/github_flow/01_loop.png)

Steps 1 to 4 you already know. This stage teaches steps 5 to 8. The first thing in step 1 matters: start every branch from an up-to-date `main`, so your branch does not begin behind.

You saw `gh pr create` and `gh pr list` in learn_terminal's "Daily gh commands" lesson. Here you use them for a real PR from start to finish.

## What a pull request holds

Open any PR on GitHub. You see four things:

- **A title and two branches:** `add-about -> main`. The first is the **head** (your work), the second is the **base** (where it should go).
- **A diff:** every line that would change in `main`. The **Files changed** tab shows it. Lines starting with `+` are added, lines starting with `-` are removed.
- **A conversation:** comments on the PR, or on single lines of the diff.
- **Checks:** automatic tests that run on the PR. You set these up in Stage 11. For now the list is empty.

![A hand-drawn PR page titled Add about page, number 1, with add-about -> main highlighted, tabs Conversation, Commits 1 and Files changed 1, a diff of about.md with two added lines, a comment from Sam, and the line All checks have passed.](../../images/stage7/github_flow/02_pr_anatomy.png)

A PR does not copy your code. It points at your branch. If you push another commit to `add-about`, the PR updates by itself. That is how you answer review comments: fix, commit, push.

## Reviews

A reviewer can do one of three things:

- **Comment:** share a thought or a question. No verdict.
- **Approve:** "this is good to merge".
- **Request changes:** "fix this first". On many teams, a PR with requested changes cannot be merged until the reviewer is happy.

You cannot approve your own PR. GitHub hides that button for the author. In a team repo, someone else reads it. In your own practice repo you are the only person, so you merge without a review. That is fine here. In real work, do not skip the review.

![Priya's PR Add about page with three arrows to the boxes Comment, Approve (highlighted) and Request changes, and a separate box where "Priya clicks Approve on her own PR" is struck through with a note that someone else must approve.](../../images/stage7/github_flow/03_reviews.png)

## Where the branch goes

Follow one branch from start to end:

1. `add-about` leaves `main` at the last commit and gets its own commit.
2. A PR asks GitHub to bring that commit into `main`.
3. After the merge, `main` has the new work and the branch is no longer needed. You delete it.

The branch name is only a label. Deleting it does not delete the work. The work is now in `main`.

![Commit boxes in two rows: main with a3f9c1e Add notes, 7d21b0c Add todo and later 5bc83f1 Add about page, and below, branch add-about with e09a4d2 Add about.md pointing back to 7d21b0c. A blue arrow labelled pull request, squash merge, goes from the branch commit to the new main commit. A note says the branch is deleted after the merge.](../../images/stage7/github_flow/04_where.png)

The hashes here are only an example. Your commits get their own hashes.

## Common mistakes

- **Branching from an old `main`.** Run `git switch main && git pull` before `git switch -c`.
- **Pushing without `-u`.** The first push of a new branch needs `git push -u origin <branch>`. After that, plain `git push` works.
- **Opening a PR before pushing.** GitHub only sees what is on `origin`. Push first.
- **Committing more work to a branch after it was merged.** A merged PR is closed. Start a new branch from `main` for the next change.
- **Forgetting the clean-up.** Old branches pile up. Delete each one after its merge.

Press `n` to move on.
