# Exercise: When a push is rejected

## Goal

Make GitHub and your laptop disagree on purpose. Push, get rejected, pull to merge, and push again. In the end `origin/main` holds your commit, the edit you made on GitHub, and a merge commit.

## Before you start

This exercise uses your practice repo. Open a terminal tab (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab) and go there:

```bash
cd ~/git-learn-practice
git pull
git status -sb
```

You should be level with GitHub (nothing in brackets). If you are not, finish `push_pull` first.

## Steps

**1. Edit `notes.md` on GitHub.** Run `gh browse` (WSL: `gh browse --no-browser`, then paste the URL). Click `notes.md`, click the pencil icon, add a line such as `Edited on GitHub`, and click **Commit changes...**. Set the message to exactly `Update notes` and commit to `main`.

**2. Do not pull.** Go to the terminal. Change a different file on your laptop and commit it.

```bash
printf -- '- try a rejected push\n' >> todo.md
git add todo.md
git commit -m "Update todo list"
```

**3. Push.** Git rejects it. This is the goal of the step.

```bash
git push
```

```
 ! [rejected]        main -> main (fetch first)
```

**4. Pull.** Git merges GitHub's commit into yours. Pick one way.

- **With the editor:** run the command, then save the message (**Ctrl + O**, **Enter**) and exit (**Ctrl + X**).

```bash
git pull
```

- **Without the editor:**

```bash
git pull --no-edit
```

If Git reports `CONFLICT`, you edited the same lines on both sides. See Stage 5: fix the file, `git add` it, then `git commit`.

**5. Push again.** It works now.

```bash
git push
```

**6. Look at the history.** You should see a merge commit with two parents.

```bash
git log --oneline --graph
```

**7.** Go back to the course window and press `v`.

## What the verifier checks

- GitHub's `main` has a commit named `Update notes`.
- GitHub's `main` has a commit named `Update todo list`.
- The newest commit on GitHub's `main` is a merge commit.
- No merge is left half done and no conflict markers are committed.
- Your local `main` and `origin/main` are level (ahead 0, behind 0).

## If it fails

| What you see | Fix |
|--------------|-----|
| Step 3 succeeds with no rejection | You pulled or fetched before editing on GitHub. Make another edit on GitHub with the message `Update notes`, commit again locally, then push. |
| The verifier says `The newest commit on GitHub's main is not a merge commit.` | You pulled with `--rebase`, or you pulled before committing locally. Make a new GitHub edit and a new local commit, then run `git pull` (no `--rebase`) and `git push`. |
| `CONFLICT (content)` | Open the file, remove the markers, keep what you want, then `git add` and `git commit`. Then push. |
| `error: Pulling is not possible because you have unmerged files` | Finish the earlier merge: fix the file, `git add`, `git commit`. |
| You are stuck in the editor | Press **Ctrl + O**, **Enter**, then **Ctrl + X**. |
| `fatal: not a git repository` | Run `cd ~/git-learn-practice`. |

## After you pass

Press `n` to take the Stage 6 quiz.
