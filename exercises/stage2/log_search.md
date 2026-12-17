# Exercise: Search the history

## Goal

A small shop project has 12 commits by four people. Answer one question with `git log`: **What is the subject of the commit by Mei that mentions tax?** Write the subject into an answer file.

## Before you start

Open a **second terminal tab**:

- **Mac:** **Cmd + T**.
- **Windows (WSL):** **Ctrl + Shift + D**, which duplicates your **Ubuntu** tab.

```bash
cd ~/learn_git_github/playground/log_search
```

If you break the playground, press `x` in the course window for a fresh copy.

## Steps

**1. See the whole history in short form.**

```bash
git log --oneline
```

Count the commits. There are 12. If the screen shows `:` at the bottom, press `q`.

**2. Warm up: who last changed `prices.csv`?** This answer is not checked.

```bash
git log -n 1 --format="%an" -- prices.csv
```

**3. List only Mei's commits.**

```bash
git log --oneline --author=Mei
```

You see 3 commits. Only one is about tax.

**4. Add the second filter.** Use both flags in one command:

```bash
git log --oneline --author=Mei --grep=tax
```

One commit is left. Print only its subject, so you can copy it exactly:

```bash
git log --author=Mei --grep=tax --format=%s
```

**5. Write the subject into the answer file.** Go to the course folder first. Replace `THE-SUBJECT` with the line from step 4, keeping the quotes:

```bash
cd ~/learn_git_github
echo "THE-SUBJECT" > answers/log_search.txt
```

**6.** Go back to the course window and press `v`.

## What the verifier checks

- `answers/log_search.txt` holds the exact subject of Mei's commit about tax. Write the subject only, not the hash and not the author.

## If it fails

| What you see | Fix |
|--------------|-----|
| The terminal looks stuck | You are in the pager. Press `q`. |
| `answer does not match yet` | Copy the subject exactly, with the same capital letters and no extra text. Run step 4's `--format=%s` command again. |
| `answers/log_search.txt not found` | Run the `echo` command from `~/learn_git_github`, not from the playground folder. |
| Several commits match `--grep=tax` | Add `--author=Mei`. Both flags together keep only commits that match both. |
| `fatal: not a git repository` | You are in the wrong folder. Run `cd ~/learn_git_github/playground/log_search`. |

## After you pass

Press `n` to move on.
