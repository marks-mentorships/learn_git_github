# git restore: throw away edits, unstage files

## Two kinds of "oops"

You edited a file and the edit is wrong. Or you ran `git add` on a file and you did not mean to. Git has one command for both: **`git restore`**. It copies a file from one place back to another.

Check where you stand first:

```bash
git status
```

```
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	modified:   todo.txt

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   plan.txt
```

Git prints the right command in the hint line under each heading. Read those hints.

![Three boxes: working tree, staging area and last commit. git restore plan.txt copies the staged version back into the working tree. git restore --staged todo.txt copies the last commit into the staging area.](../../images/stage3/restore_files/01_three_places.png)

## Throw away edits: `git restore <file>`

```bash
git restore plan.txt
```

- `git restore` copies the file back from the staging area. If you staged nothing, that copy is the same as the last commit.
- `plan.txt` is the file to fix.

Your bad edits are replaced by the saved version.

![A plan.txt with the bad lines "delete everything" and "cancel the launch" on the left, an arrow labelled git restore plan.txt, and the original plan with three good lines on the right. The edits are gone for good.](../../images/stage3/restore_files/02_discard.png)

**This cannot be undone.** You never committed those edits, so Git has no copy of them. Use `git diff plan.txt` first if you are not sure.

## Unstage a file: `git restore --staged <file>`

```bash
git restore --staged todo.txt
```

- `--staged` changes the staging area instead of the file in your folder.
- The file leaves the staging area. Your edits stay in the file.

Before and after, as `git status --porcelain` prints them:

```
M  todo.txt        before: staged
 M todo.txt        after: modified, not staged
```

The first column is the staging area. The second column is the working tree. A letter in the first column means "staged".

![Two panels. Before: porcelain shows M in the first column, todo.txt is staged. After git restore --staged todo.txt: M in the second column, and todo.txt still contains coffee and bread.](../../images/stage3/restore_files/03_unstage.png)

## Older guides

You will see two older commands in blog posts and answers online:

| Old | Today |
|---|---|
| `git checkout -- plan.txt` | `git restore plan.txt` |
| `git reset HEAD todo.txt` | `git restore --staged todo.txt` |

They still work. `restore` is newer and does only one job, so it is harder to misuse.

![Two columns. Old guides say git checkout -- plan.txt and git reset HEAD todo.txt. Today you use git restore plan.txt and git restore --staged todo.txt.](../../images/stage3/restore_files/04_old_names.png)

## Common mistakes

- **Running `git restore <file>` to "undo my last commit".** It only touches uncommitted edits. Stage 3 has other tools for commits.
- **Using `--staged` and expecting the edits to vanish.** `--staged` only unstages. Run `git restore <file>` as well if you want the edits gone.
- **Running `git restore .` without looking.** The dot means every file. Run `git status` first.
- **New files.** A brand-new file you staged goes back to untracked with `--staged`. Git never deletes it.

Press `n` and do the exercise.
