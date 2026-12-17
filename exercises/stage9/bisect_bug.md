# Exercise: Find the commit that broke the cart

## Goal

`check.sh` passes in the first commit and fails now. One commit in between broke the cart total. Use `git bisect` to find it, write its subject into an answer file, and end the bisect with `git bisect reset`.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows: **Ctrl + Shift + D**, which duplicates your Ubuntu tab).

```bash
cd ~/learn_git_github/playground/bisect_bug
git log --oneline
./check.sh
```

You should see 18 commits, and `check.sh` prints a line starting with `bad:`.

## Steps

**1. Find the hash of the first commit.** It is the last line of the log, `Start cart`. It was good.

```bash
git log --oneline
```

**2. Start the bisect.** Replace `FIRSTHASH` with that hash.

```bash
git bisect start
git bisect bad
git bisect good FIRSTHASH
```

Git checks out a commit in the middle.

**3. Test and mark, until Git names the commit.** At each step run the script, then tell Git the result:

```bash
./check.sh
git bisect good
```

If the script printed `bad:`, run `git bisect bad` instead. Repeat. After about four steps Git prints `is the first 'bad' commit`.

**Shortcut:** `git bisect run ./check.sh` does steps 3 and 4 for you. Start it right after `git bisect good FIRSTHASH`.

**4. Note the subject** in the line under the author and date. Then end the bisect:

```bash
git bisect reset
```

**5. Write the subject into the answer file.** Go to the course folder first. Keep the quotes, and replace `THE-SUBJECT`:

```bash
cd ~/learn_git_github
echo "THE-SUBJECT" > answers/bisect_bug.txt
```

**6.** Go back to the course window and press `v`.

## What the verifier checks

- `answers/bisect_bug.txt` holds the exact subject of the first bad commit. Write the subject only, not the hash.
- The bisect is finished: there is no bisect in progress in the playground folder.

## If it fails

| What you see | Fix |
|---|---|
| `answer does not match yet` | Copy the subject exactly. If you doubt your answer, run `git bisect start HEAD FIRSTHASH`, then `git bisect run ./check.sh`, and read its result. |
| Git says the commit is a different one than you expected | One mark was wrong. Run `git bisect reset` and start again. |
| The verifier says the bisect is not finished | Run `git bisect reset` inside `playground/bisect_bug`. |
| `answers/bisect_bug.txt not found` | Run the `echo` command from `~/learn_git_github`, not from the playground folder. |
| `./check.sh: Permission denied` | Run it with `bash check.sh`. |
| `You need to start by "git bisect start"` | Run `git bisect start` first, then `bad` and `good`. |

## After you pass

Press `x` any time you want a fresh copy of the playground folder. Press `n` to move on.
