# Ours, theirs and --abort

Sometimes you do not want to mix two versions of a file. You want one whole side. Git has a shortcut for that, and an exit when a merge goes wrong.

## Which side is "ours"?

During a merge, Git names the two sides:

- **ours** is the branch you are on. It is the same as `HEAD`. This is the `<<<<<<< HEAD` half of the markers.
- **theirs** is the branch you are merging in. This is the `>>>>>>> branch` half.

```bash
git switch main
git merge redesign
```

Here `main` is ours and `redesign` is theirs.

![A commit graph: Add bakery site splits into main (Move the site to port 8080) and redesign (Redesign the site). Ours is labelled HEAD, the side you stand on. Theirs is the side you pull in.](../../images/stage5/ours_theirs/01_ours_theirs_map.png)

This is confusing in one case. In a rebase the two names swap. You do not use rebase in this stage, so the rule is simple: ours is where you stand.

## Take one whole side of a file

Say the merge conflicts in two files:

```text
Auto-merging README.md
CONFLICT (content): Merge conflict in README.md
Auto-merging config.json
CONFLICT (content): Merge conflict in config.json
Automatic merge failed; fix conflicts and then commit the result.
```

```text
$ git status --short
UU README.md
UU config.json
```

You want the port from `main`, and the new text from `redesign`. No editing is needed:

```bash
git checkout --ours config.json
git checkout --theirs README.md
```

```text
Updated 1 path from the index
Updated 1 path from the index
```

- `git checkout --ours <file>` replaces the file with the version from your branch.
- `git checkout --theirs <file>` replaces it with the version from the other branch.
- The newer command `git restore --ours <file>` and `git restore --theirs <file>` does the same thing. Use whichever you remember.

These commands take the **whole file**, not one block. If you only want to keep part of a file, edit it by hand as in the last exercise.

Then mark both files resolved and commit:

```bash
git add config.json README.md
git status --short
```

```text
M  README.md
```

`config.json` is gone from the list. It is now identical to `main`, so it has no change to commit. Finish the merge:

```bash
git commit --no-edit
```

![Two rows. config.json: ours port 8080 is highlighted, with git checkout --ours config.json. README.md: theirs A new look for the bakery is highlighted, with git checkout --theirs README.md.](../../images/stage5/ours_theirs/02_per_file.png)

To check that you got the right sides, compare the merge to each parent:

```bash
git diff --name-only main^1 main
```

```text
README.md
```

`main^1` is the first parent (old `main`, ours) and `main^2` is the second parent (`redesign`, theirs). The merge differs from ours only in `README.md`, and from theirs only in `config.json`.

## Give up: git merge --abort

```bash
git merge --abort
```

This undoes the merge and puts all files back to how they were before you ran `git merge`. Use it when:

- the conflict is bigger than you expected and you want to ask a teammate first,
- you picked the wrong branch to merge,
- you made a mess of the files and want a clean start.

```bash
git status
```

```text
On branch main
nothing to commit, working tree clean
```

Then you can merge again, whenever you are ready.

![Two states: main is clean on the left, merging with UU README.md and UU config.json on the right. git merge redesign goes right, a blue git merge --abort goes back left, and fixing then git add and git commit leads down to a merge commit.](../../images/stage5/ours_theirs/03_abort.png)

`--abort` only works while the merge is in progress. After `git commit`, the merge is a normal commit. To undo that, use `git reset --hard HEAD~1` from Stage 3. It throws away the merge commit, so only use it before you push.

If you ran `git merge --abort` and git says `There is no merge to abort (MERGE_HEAD missing).`, you are not in a merge. Nothing is wrong.

## Common mistakes

- **Mixing up the sides.** Ours is the branch you stand on. If you merge `redesign` into `main`, `--ours` is `main`.
- **Forgetting `git add` after `--ours` or `--theirs`.** The file is restored, but Git still lists it as unmerged until you add it.
- **Taking a whole file when you only wanted one line.** Edit by hand instead.
- **Using `--abort` after the commit.** It is too late. The merge is finished.

Press `n` and do the exercise.
