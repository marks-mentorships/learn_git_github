# Exercise: A push blocked by a big file

## Goal

The server refuses your push because one commit holds `data/raw.csv`, which is over its 1 MB limit. Take the file out of that commit, keep `load.py`, ignore the `data/` folder, and push.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab). Go to the `laptop` folder, your clone:

```bash
cd ~/learn_git_github/playground/blocked_push/laptop
```

`server.git`, next to it, plays the part of GitHub. Press `x` in the course window any time to get a fresh copy of the whole exercise folder. Then run the `cd` command again, because the old folder is gone.

## Steps

**1. Look at the log.** Three commits are not on the server yet.

```bash
git log --oneline
```

```text
07e826e (HEAD -> main) Fix number format in summary
b59b954 Add monthly summary
c81506c Add loader and raw export
841cb8d (origin/main) Add sales report
```

**2. Try to push.** The server refuses.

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

**3. Find the commit that added the file.**

```bash
git log --oneline -- data/raw.csv
```

```text
c81506c Add loader and raw export
```

**4. Open the interactive rebase** for the commits the server lacks.

```bash
git rebase -i origin/main
```

**5. Edit the todo list.** Change the first word of the first line from `pick` to `edit`, so it reads:

```text
edit c81506c Add loader and raw export
pick b59b954 Add monthly summary
pick 07e826e Fix number format in summary
```

Newer Git versions write a `#` before each subject. Leave the rest of each line alone. Save and close.

- **nano:** **Ctrl + O**, **Enter**, **Ctrl + X**.
- **VS Code:** save the file, then close its tab.

Git prints `Stopped at c81506c...`.

**6. Take the file out of the commit.** It stays in your folder.

```bash
git rm --cached data/raw.csv
git commit --amend --no-edit
```

**7. Let Git replay the other two commits.**

```bash
git rebase --continue
```

```text
Successfully rebased and updated refs/heads/main.
```

**8. Check.** The first command prints nothing. The second shows the file is still in your folder.

```bash
git log --oneline -- data/raw.csv
ls data
```

**9. Ignore the folder and commit that.**

```bash
printf 'data/\n' > .gitignore
git add .gitignore
git commit -m "Ignore the data folder"
```

**10. Push.** This time the server accepts.

```bash
git push
```

**11.** Go back to the course window and press `v`.

## What the verifier checks

- `laptop/` is on `main`, with no rebase left open.
- No commit holds `data/raw.csv`.
- `load.py` and `summary.py` are still on `main`.
- Git ignores `data/raw.csv`.
- `.gitignore` is committed.
- `laptop/` is level with `origin/main`: ahead 0, behind 0.

## If it fails

| What you see | Fix |
|--------------|-----|
| The same `GH001` message after you deleted the file and committed | The commit that added the file is still in your history. Press `x`, run the `cd` command again, then follow steps 4 to 10. |
| `The previous cherry-pick is now empty` during the rebase | You made a commit that deletes the file before the rebase. It has nothing left to do. Run `git rebase --skip`. |
| `untracked working tree files would be overwritten` | Git will not write over the `data/raw.csv` in your folder. Press `x`, run the `cd` command again, then follow steps 4 to 10. |
| The verifier says `laptop/ is not back on main.` | If Git said `would be overwritten`, use the row above. If not, the rebase is still open: do step 6 if you have not, then step 7. To start over, press `x`. |
| The verifier says `load.py or summary.py is gone from main.` | You used `drop`, which removes the whole commit. Press `x` and use `edit`. |
| `ls data` shows nothing | You ran `git rm` without `--cached`. Press `x` and start again. |
| You are stuck in nano | **Ctrl + O**, **Enter**, **Ctrl + X**. |
| `fatal: not a git repository`, or `Unable to read current working directory` | You are in the wrong folder, or you pressed `x` and the old folder is gone. Run the `cd` command from "Before you start". |

## After you pass

Press `n` to move on.
