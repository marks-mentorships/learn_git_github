# git blame and git show

## Who wrote this line?

`git log` tells you who changed a **file**. Often you need to know who wrote one **line**. **`git blame`** answers that. It prints the file with a tag in front of every line: the commit that last changed that line, the author, the date, and the line number.

```bash
git blame -L 7,11 cart.py
```

```
3dbee419 (Priya Shah    2026-01-09 10:00:00 +0000  7)     subtotal = sum(items)  # add up the prices
32a402af (Diego Alvarez 2026-01-07 10:00:00 +0000  8)     if member:
32a402af (Diego Alvarez 2026-01-07 10:00:00 +0000  9)         discount = 0.5
b242432d (Mei Chen      2026-01-12 10:00:00 +0000 10)         subtotal = round(subtotal * (1 - discount), 2)
1da9592a (Priya Shah    2026-01-06 10:00:00 +0000 11)     return round(subtotal * (1 + TAX_RATE), 2)
```

- `git blame cart.py` blames the whole file.
- `-L 7,11` limits the output to lines 7 to 11. `-L 9,9` shows one line.
- The name "blame" is a joke. It is a tool for finding who to ask, not who to scold.

![Five lines of git blame output as columns: commit, author, date, line number and the line itself. The line discount = 0.5 is highlighted and its author, Diego Alvarez, is circled in blue.](../../images/stage2/blame_show/01_blame_columns.png)

## A line has one author, a file has many

Look at the output again. The line `discount = 0.5` belongs to Diego. The line above it was changed by Priya and the line below it by Mei. If you ask for the latest commit on the file, you get the wrong person:

```bash
git log -n 1 --format="%an: %s" -- cart.py
```

```
Mei Chen: Round the discounted price
```

Mei's commit touched the file last, and even a line next to the discount. She did not write `discount = 0.5`. Use `git blame` for line questions.

![Two boxes. On the left, git blame cart.py gives a name per line, with Diego circled on the discount line. On the right, git log -1 -- cart.py gives a single name for the whole file, Mei Chen, with the subject Round the discounted price.](../../images/stage2/blame_show/02_blame_vs_log.png)

## Open the commit with git show

Blame gives you a hash. Copy it and use **`git show`** to open the whole commit: who, when, the message, and the lines it changed.

```bash
git show 32a402af
```

```
commit 32a402afa7d185b48cce0d41848f4f64f1f2e425
Author: Diego Alvarez <diego@example.com>
Date:   Wed Jan 7 10:00:00 2026 +0000

    Add member discount

diff --git a/cart.py b/cart.py
index 7d0b592..8e16627 100644
--- a/cart.py
+++ b/cart.py
@@ -3,6 +3,9 @@
 TAX_RATE = 0.08
 
 
-def total(items):
+def total(items, member=False):
     subtotal = sum(items)
+    if member:
+        discount = 0.5
+        subtotal = subtotal * (1 - discount)
     return round(subtotal * (1 + TAX_RATE), 2)
```

Now you know who added the line, when, and the message they wrote. `git show` with no hash shows the newest commit.

![Two steps. First box: git blame -L 9,9 cart.py prints 32a402af, Diego Alvarez, the date, line 9 and discount = 0.5. A blue arrow labelled copy the hash points to the second box: git show 32a402af prints the commit with author, date, subject Add member discount and the added line discount = 0.5, highlighted.](../../images/stage2/blame_show/03_blame_then_show.png)

## Follow one file through time

To see every commit that changed a file, with the changes inside:

```bash
git log -p -- cart.py
```

Git prints the newest commit first. Press `q` to leave the pager. Read it from the top and look for the commit that **added** the line you care about (a `+` line).

## Common mistakes

- **Using `git log -1 -- file` to find who wrote a line.** It gives the last person to touch the file, not the line.
- **Blaming the wrong person.** A line may have moved, been reformatted, or been edited nearby. Run `git show <hash>` and check that the `+` line in the diff is the line you asked about.
- **Giving a hash as the answer.** Answers here are names. Copy the author's full name.
- **Forgetting `-L`.** On a long file, blame prints every line. Narrow it with `-L start,end`.
- **Stuck in the pager.** Press `q`.

Press `n` and do the exercise.
