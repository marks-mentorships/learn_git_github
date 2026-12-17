# git reset: move the branch back

## What reset does

Sometimes the last few commits are a mistake and you want them gone, as if they never happened. **`git reset`** moves the current branch back to an older commit. The commits after that point are no longer on the branch.

```bash
git log --oneline
```

```
f7dafb4 Experiment: rewrite totals
886048d Experiment: new layout
8d76f21 Add tax column
08e8cad Add food row
3cc81fc Add budget file
```

The last two commits are a broken experiment. The good work ends at `8d76f21`.

![Five commits in a row. main points at f7dafb4. After git reset HEAD~2, main points at 8d76f21, Add tax column. The two Experiment commits have dashed outlines: they are no longer on main.](../../images/stage3/reset_commits/01_branch_moves.png)

## Say where to go back to

Two ways to name the target commit:

```bash
git reset --hard HEAD~2
git reset --hard 8d76f21
```

- `HEAD` is the commit you are on now.
- `HEAD~2` means "two commits before HEAD". `HEAD~1` is the parent. `HEAD~3` is three back.
- A hash works too. Copy it from `git log --oneline`.

![The same five commits labelled HEAD~4, HEAD~3, HEAD~2, HEAD~1 and HEAD from left to right. The commit 8d76f21, Add tax column, is HEAD~2 and is highlighted as the place to go back to.](../../images/stage3/reset_commits/04_head_tilde.png)

## Three kinds of reset

Every kind moves the branch. They differ in what happens to the **changes** from the commits you removed.

| Kind | Staging area | Files in your folder |
|---|---|---|
| `--soft` | keeps the changes, staged | unchanged |
| `--mixed` (the default) | changes are unstaged | unchanged |
| `--hard` | cleared | **reset to match the commit** |

After `git reset HEAD~2` on this history, `git status --porcelain` shows:

```
--soft:   M  budget.csv
          A  layout.md
--mixed:   M budget.csv
          ?? layout.md
--hard:   (nothing, the folder is clean)
```

- `--soft` is "undo the commit, keep everything ready to commit again". It is how you merge the last few commits into one.
- `--mixed` is "undo the commit and the `git add`, keep my edits". Use it to commit the same work in smaller pieces.
- `--hard` is "forget this work completely". Use it for an experiment you want gone.

![Three panels, one per kind. git reset --soft HEAD~2: porcelain shows M budget.csv and A layout.md, changes kept and staged. --mixed: shows M in the second column and ?? layout.md, changes kept but not staged. --hard: nothing, changes thrown away.](../../images/stage3/reset_commits/02_three_kinds.png)

## Warning: `--hard` throws work away

`--hard` also overwrites the files in your folder. Edits that you never committed are gone, and Git cannot bring them back.

Commits are safer. Git keeps a private diary of where `HEAD` has been, called the **reflog**:

```bash
git reflog
```

```
8d76f21 HEAD@{0}: reset: moving to HEAD~2
f7dafb4 HEAD@{1}: commit: Experiment: rewrite totals
886048d HEAD@{2}: commit: Experiment: new layout
8d76f21 HEAD@{3}: commit: Add tax column
```

The commits you reset away are still listed there, so you can get them back. Stage 9 shows how.

![Left: a budget.csv with an uncommitted line gas,50,5. After git reset --hard it is gone, no way back. Right: the git reflog output still lists the Experiment commits, so git remembers committed work.](../../images/stage3/reset_commits/03_hard_danger.png)

## Common mistakes

- **Using `--hard` with edits you still want.** Run `git status` first. Commit or stash anything you care about.
- **Resetting commits that you already pushed.** Other people may have them. Use `git revert` for shared commits (next lesson).
- **Counting wrong.** `HEAD~2` removes two commits. Run `git log --oneline` and count before you run it.
- **Expecting `--hard` to delete new untracked files.** A file that was never committed stays. Only files that Git tracks are reset.

Press `n` and do the exercise.
