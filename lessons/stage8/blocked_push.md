# A push blocked by a big file

## A new kind of "no"

In Stage 6 a push was rejected because GitHub had a commit you lacked. You pulled, then pushed. This lesson is about a different refusal. Here GitHub reads what you send and refuses it because of what is inside.

Two things cause it most often:

- **A file over 100 MB.** GitHub refuses any single file above that size. A data export is the usual one.
- **A secret.** GitHub scans pushes to public repos for API keys and tokens, and refuses a push that holds one. This is called **push protection**.

In the exercise, the folder `server.git` plays the part of GitHub, as it did in Stage 6. Its limit is 1 MB, not 100 MB, so the exercise file can stay small. You push three commits:

```bash
git push
```

```text
remote: error: File data/raw.csv is 1.59 MB; this exceeds the practice server's file size limit of 1.00 MB
remote: error: GH001: Large files detected.
To ../server.git
 ! [remote rejected] main -> main (pre-receive hook declined)
error: failed to push some refs to '../server.git'
```

- Lines that start with `remote:` come from the server, not from your Git.
- The first line names the file and its size.
- `GH001` is GitHub's code for a file that is too big.
- `[remote rejected]` means the server said no. In Stage 6 you saw `[rejected]`, which your own Git says when you are behind.
- `pre-receive hook declined`: a **hook** is a check the server runs before it accepts a push.

On GitHub the same refusal reads `this exceeds GitHub's file size limit of 100.00 MB`.

![Four commit boxes in laptop: 841cb8d Add sales report at origin/main, then c81506c Add loader and raw export highlighted, b59b954 Add monthly summary and 07e826e Fix number format in summary at main. A label says data/raw.csv, 1.59 MB sits in c81506c. A blue git push arrow to server.git, limit 1.00 MB for one file, is marked refused. The server kept nothing.](../../images/stage8/blocked_push/01_refused.png)

The server refuses the whole push. It keeps none of the three commits.

## Deleting the file does not help

The first idea is to delete the file and commit that:

```bash
git rm data/raw.csv
git commit -m "Remove raw export"
git push
```

The push fails with the same message. A push sends every commit the server lacks. The commit that added the file is one of them, and the file is still inside it. A later commit that deletes the file does not change the earlier one.

`git push --force` fails too. The server checks a forced push in the same way.

![Five commits: 841cb8d at origin/main, c81506c highlighted with plus data/raw.csv, b59b954, 07e826e and a new dc848d7 Remove raw export with minus data/raw.csv. A bracket under the last four says git push sends all four, and a blue arrow says same refusal. The file is gone from the folder but still inside c81506c.](../../images/stage8/blocked_push/02_delete_does_not_help.png)

The file has to leave the commit that added it.

If you already made the commit that deletes it, undo that commit first: `git reset --hard HEAD~1` (Stage 3). The file comes back to your folder. `--hard` also throws away edits you have not committed, so stash those before you run it.

## Find the commit

```bash
git log --oneline -- data/raw.csv
```

```text
c81506c Add loader and raw export
```

`-- data/raw.csv` limits the log to commits that touched that file. Here one commit added it, together with `load.py`. You want to keep `load.py`.

## Take the file out with `edit`

The three commits are only on your laptop, because the push failed. So you can rewrite them. Open an interactive rebase over everything that is not on the server:

```bash
git rebase -i origin/main
```

`origin/main` is the last commit the server has. Git lists the commits after it:

```text
pick c81506c Add loader and raw export
pick b59b954 Add monthly summary
pick 07e826e Fix number format in summary
```

You know five words for this list. Here is a sixth: **`edit`** (or `e`). It tells Git to stop at that commit so you can change it. Change the first line:

```text
edit c81506c Add loader and raw export
pick b59b954 Add monthly summary
pick 07e826e Fix number format in summary
```

Save and close (nano: **Ctrl + O**, **Enter**, **Ctrl + X**). Git stops:

```text
Stopped at c81506c...  Add loader and raw export
You can amend the commit now, with

  git commit --amend

Once you are satisfied with your changes, run

  git rebase --continue
```

Now run three commands:

```bash
git rm --cached data/raw.csv
git commit --amend --no-edit
git rebase --continue
```

- `git rm --cached` takes the file out of the commit and leaves it in your folder (Stage 1). Without `--cached`, Git deletes your file too.
- `git commit --amend --no-edit` replaces the commit with one that has no `data/raw.csv`, and keeps its message (Stage 3).
- `git rebase --continue` replays the other two commits on top.

```text
Successfully rebased and updated refs/heads/main.
```

![The todo file in nano: edit c81506c Add loader and raw export with the word edit highlighted and a blue note git stops here, then two pick lines. Below, the three commands to run at the stop: git rm --cached data/raw.csv, git commit --amend --no-edit, git rebase --continue. All three commits get new hashes and none holds the file.](../../images/stage8/blocked_push/03_edit.png)

Check that no commit holds the file. This prints nothing:

```bash
git log --oneline -- data/raw.csv
```

**Why not `drop`?** `drop` deletes the whole commit. `load.py` would go with it, and so would the file in your folder.

## Keep it out, then push

The file is still in your folder, and the next `git add .` would stage it again. Ignore the folder (Stage 1):

```bash
printf 'data/\n' > .gitignore
git add .gitignore
git commit -m "Ignore the data folder"
git push
```

```text
To ../server.git
   841cb8d..698bd57  main -> main
```

Your last hash will differ. A plain `git push` works, with no force, because the server never had the old commits.

Big data does not belong in Git. Keep it in a shared drive, cloud storage or a database, and commit the code that loads it. When a big file must live with the code, teams use Git LFS, a separate tool.

## If it was a secret

For a key or a token, GitHub's message says `GH013` and `Push cannot contain secrets`. It names the commit and the file. Take the secret out the same way: `edit` the commit, remove the secret, amend, continue, and ignore the file.

One more rule applies. If the secret was pushed before, even once, treat it as leaked. Make a new key first and switch the old one off. Clean the history after that.

## Common mistakes

- **Deleting the file in a new commit.** The old commit still holds it. Change the old commit.
- **Trying `git push --force`.** The server checks it in the same way.
- **Using `drop` on a commit that holds other work.** Use `edit`.
- **Forgetting `--cached`.** `git rm data/raw.csv` deletes the file from your folder.
- **Forgetting `git rebase --continue`.** `git status` says "interactive rebase in progress" until you run it.
- **Doing this to commits that are already on GitHub.** That rewrites shared history. The next lesson covers the rule.

Press `n` and do the exercise.
