# Exercise: Push and pull with a local remote

## Goal

Add a file in `laptop/` and commit it. Pull Priya's commit from `server.git`, which makes a merge commit. Push the result. At the end `server.git` holds both commits and `laptop/` is in sync with it.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab). Go to the `laptop` folder, your clone:

```bash
cd ~/learn_git_github/playground/local_remote/laptop
```

Press `x` in the course window any time to get a fresh copy of the whole exercise folder.

## Steps

**1. Fetch and look.** Ask the server what is new. Git says you are behind by one commit.

```bash
git fetch
git status -sb
```

```
## main...origin/main [behind 1]
```

**2. Add the opening hours.** Create the file and commit it.

```bash
printf 'Open 8am to 5pm\n' > hours.txt
git add hours.txt
git commit -m "Add opening hours"
```

**3. Check where you stand.** You are now ahead 1 and behind 1.

```bash
git status -sb
```

```
## main...origin/main [ahead 1, behind 1]
```

**4. Pull.** Git merges Priya's commit into yours. Pick one way.

- **With the editor:** run the command, then save the message (**Ctrl + O**, **Enter**) and exit (**Ctrl + X**).

```bash
git pull
```

- **Without the editor:**

```bash
git pull --no-edit
```

**5. Push.**

```bash
git push
```

**6. Look at the graph.** You should see a merge commit on top, with both commits below it.

```bash
git log --oneline --graph
```

**7.** Go back to the course window and press `v`.

## What the verifier checks

- `server.git` has your commit `Add opening hours` on `main`.
- `server.git` still has Priya's commit `Add specials board`.
- `laptop/` has both commits on `main`.
- `laptop/` is level with `origin/main`: ahead 0, behind 0.
- No merge is left half done in `laptop/`.

## If it fails

| What you see | Fix |
|--------------|-----|
| `fatal: not a git repository` | You are in the wrong folder. Run the `cd` command from "Before you start". |
| You are stuck in the editor | Press **Ctrl + O**, **Enter**, then **Ctrl + X**. |
| `! [rejected] main -> main (fetch first)` | You pushed before pulling. Run `git pull`, then `git push`. |
| The verifier says `The server does not have your commit yet.` | You forgot `git push`. Run it inside `laptop/`. |
| The verifier says `The merge in laptop/ is not finished.` | Run `git merge --continue`, or press `x` and start again. |
| `nothing to commit` at step 2 | `hours.txt` was not created. Run the `printf` line again from inside `laptop/`. |

## After you pass

Press `n` to move on.
