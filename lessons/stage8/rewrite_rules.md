# Rewriting history safely

## Three commands, one effect

You have now used three ways to change commits that already exist:

- `git commit --amend` fixes the last commit (Stage 3).
- `git rebase main` replays your commits on a new base.
- `git rebase -i` squashes, rewords or drops commits.

They all do the same thing under the hood. Git never edits a commit. It makes **new commits** with new hashes, moves your branch to them, and leaves the old ones behind.

![A table with three rows. git commit --amend turns ed259b9 into 4602840. git rebase main turns 5d904fe into dfe149f. git rebase -i HEAD~4 turns four commits into one, 9f01003. The old commits are drawn dashed, the new ones solid.](../../images/stage8/rewrite_rules/01_new_hashes.png)

On your own laptop this is harmless. The danger starts when somebody else has the old commits.

## The golden rule

**Never rewrite commits that other people have already pulled.**

Say Sam pushed `a1f3c9d` and Priya pulled it and wrote her own commit on top of it. Now Sam rebases. His `Add search page` has a new hash. Priya still has the old one underneath her work.

![Priya's copy: Add about page, a1f3c9d Add search page, e72b0a4 Priya add styles. Sam's copy after a rebase: Add about page and a new 7be10c3 Add search page, with the old a1f3c9d drawn dashed. Notes: same message, different commits, git cannot tell which one is right.](../../images/stage8/rewrite_rules/02_shared_history.png)

Both histories have a commit called "Add search page", but they are different commits. When they meet again, Git sees two histories that disagree. Merging them brings back duplicate commits, conflicts and a confusing log. Fixing it costs a teammate an hour.

A simple map:

| Where the commits are | Rewrite? |
|---|---|
| Only on your machine, not pushed | Yes, freely |
| Pushed to your own branch that nobody else uses | Yes, then push with `--force-with-lease` |
| On `main`, or on a branch teammates use | No. Use `git revert` (Stage 3) |

## You pushed, then rebased

Say you pushed `add-search`, then rebased it onto a newer `main`. A normal push is rejected, because your branch no longer continues what GitHub has:

```bash
git push
```

```text
 ! [rejected]        add-search -> add-search (non-fast-forward)
error: failed to push some refs to 'github.com:you/git-learn-practice.git'
```

The fix is a **forced push**. There are two kinds. Use the safe one:

```bash
git push --force-with-lease
```

- **`--force`** overwrites the remote branch with yours, no questions asked.
- **`--force-with-lease`** overwrites it only if the remote branch is still **what you last saw**. If somebody pushed in the meantime, it refuses.

![Two panels. git push --force: GitHub has Sam rebased and Priya fix typo. Sam, who has not fetched, forces 8c20ab1 and Priya's commit is gone. git push --force-with-lease: same start, but the push is refused with stale info, and Sam must fetch, rebase again and push.](../../images/stage8/rewrite_rules/03_force.png)

When the lease fails, you see:

```text
 ! [rejected]        add-search -> add-search (stale info)
```

That is the protection working. Run `git fetch`, look at what arrived, rebase onto it, and push again.

Two details:

- Always write the full word. Never use plain `--force` out of habit, and never on `main`. GitHub can protect `main` against forced pushes, and many teams turn that on.
- The lease compares with your last **fetch**. If a tool fetched in the background and you never looked at the new commits, the lease passes. Run `git log origin/add-search` before you force if you share the branch.

## The way back

A rewrite feels risky because you cannot see the old commits. They are still there.

![After git rebase main: add-search points at c56796d and dfe149f after Add footer, with HEAD. Below, the old commits 5d904fe and b9964cd drawn dashed, with a label ORIG_HEAD pointing at the old tip. A blue note says git reset --hard ORIG_HEAD puts add-search back.](../../images/stage8/rewrite_rules/04_way_back.png)

Right after a rebase (or a merge, pull or reset), Git saves where `HEAD` was in a name called **`ORIG_HEAD`**. To undo the rebase you just made:

```bash
git reset --hard ORIG_HEAD
```

Your branch goes back to the old commits. `--hard` also resets your files, so commit or stash your work first.

`ORIG_HEAD` is overwritten by the next rebase, merge or reset. For anything older, use the **reflog**, a private log of every place `HEAD` has been. It is the subject of Stage 9. Old commits stay in Git for weeks before cleanup, so a bad rewrite is almost always fixable.

## Common mistakes

- **Rebasing `main`.** Everyone's history depends on it. Rebase your feature branch onto `main`, not the other way round.
- **Using `--force` instead of `--force-with-lease`.** One word longer, and it keeps a teammate's work safe.
- **Rewriting after a review has started.** Reviewers comment on specific commits. If you squash during review, tell them, or wait until the review is done.
- **Forgetting the undo.** `git reset --hard ORIG_HEAD` works only until your next rebase, merge or reset.

Press `n` to move on.
