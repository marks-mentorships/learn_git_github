# Exercise: Who added the bug?

## Goal

The shop gives members a discount, but a member's total looks far too low. The bug is the line `discount = 0.5` in `cart.py`. It means 50 percent off, not 5. Find **who added that line** and write the full name into an answer file.

Two other people edited lines next to it later, so the last person to touch the file is the wrong answer.

## Before you start

Open a **second terminal tab**:

- **Mac:** **Cmd + T**.
- **Windows (WSL):** **Ctrl + Shift + D**, which duplicates your **Ubuntu** tab.

```bash
cd ~/learn_git_github/playground/blame_show
```

## Steps

**1. Read the file.**

```bash
cat -n cart.py
```

Find the line number of `discount = 0.5`.

**2. Blame that region.** Use the line numbers from step 1, a few lines either side. If the output fills the screen, press `q`.

```bash
git blame -L 7,11 cart.py
```

**3. Find the hash on the `discount = 0.5` line** and open the commit. Replace `HASH` with the first 7 or 8 characters from the blame output.

```bash
git show HASH
```

Check the `+` lines in the diff. You should see `discount = 0.5` added.

**4. Write the author's full name** into the answer file, from the course folder. Replace `THE-NAME` and keep the quotes:

```bash
cd ~/learn_git_github
echo "THE-NAME" > answers/blame_show.txt
```

**5.** Go back to the course window and press `v`.

## What the verifier checks

- `answers/blame_show.txt` holds the full name of the author who added the line `discount = 0.5`.

## If it fails

| What you see | Fix |
|--------------|-----|
| `answer does not match yet` | You may have named the author of a nearby line, or the last person to touch the file. Run `git blame -L 9,9 cart.py` and read the name on the `discount` line. |
| Name is right but still fails | Write the full name with a capital letter and a space, with no extra text. |
| `answers/blame_show.txt not found` | Run the `echo` command from `~/learn_git_github`, not from the playground folder. |
| `fatal: no such path 'cart.py'` | You are in the wrong folder. Run `cd ~/learn_git_github/playground/blame_show`. |
| The terminal looks stuck | You are in the pager. Press `q`. |

## After you pass

You have finished the exercises of Stage 2. Press `n` for the last lesson, then the quiz.
