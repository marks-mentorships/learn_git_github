# git log: search the history

## What git log shows

A repo remembers every commit. **`git log`** lists them, newest first. Each entry has the commit's id (its **hash**), the author, the date, and the **subject** (the first line of the message).

This is one entry of `git log` (the flags below pick it out, so for now just read it):

```
commit 0aa901470ffc694cf1c7c3e502416dd4041565b8
Author: Mei Chen <mei@example.com>
Date:   Wed Jan 14 10:00:00 2026 +0000

    Round tax to two decimals
```

Git prints all 40 characters of a hash. People use the first 7.

![One git log entry in a box: the commit hash, the author Mei Chen with her email, the date, and the subject "Round tax to two decimals", each with an arrow and a short label.](../../images/stage2/log_search/01_log_anatomy.png)

**If the output fills the screen**, Git opens a pager and shows `:` at the bottom. Press `q` to quit. Press the space bar to see the next page.

## Short output and limits

```bash
git log --oneline
```

```
b981a08 Raise coffee price
e078742 Fix typo in README
a90277a Add tea to price list
...
eb8fee9 Add README
```

- `--oneline` prints one line per commit: short hash and subject.

```bash
git log --oneline -n 5
```

- `-n 5` stops after 5 commits. `git log -5` does the same.

## Filter the list

Each flag below keeps only some commits. You can use more than one at once. Git keeps a commit only if it matches all of them.

| Flag | Keeps |
|---|---|
| `--author=Mei` | commits whose author name or email contains `Mei` |
| `--grep=tax` | commits whose message contains `tax` (case matters, add `-i` to ignore case) |
| `--since="2026-01-18"` | commits made on or after that date |
| `-- prices.csv` | commits that changed that file |

```bash
git log --oneline --author=Mei
```

```
e078742 Fix typo in README
0aa9014 Round tax to two decimals
7993a01 Add usage example
```

```bash
git log --oneline --author=Mei --grep=tax
```

```
0aa9014 Round tax to two decimals
```

![Three boxes in a row. "git log" holds 12 commits. After --author=Mei the box holds 3 commits. After --grep=tax the last box holds 1 commit, "Round tax to two decimals", highlighted.](../../images/stage2/log_search/02_filters_stack.png)

## Filter by file

Two dashes `--` end the flags. Everything after them is a path.

```bash
git log --oneline -- prices.csv
```

```
b981a08 Raise coffee price
a90277a Add tea to price list
e5fb621 Fix price of milk
2c9e62f Add coffee to price list
cf9e3f9 Add price list
```

Add `-n 1` to see only the newest one. To find who last changed a file, print the author name:

```bash
git log -n 1 --format="%an" -- prices.csv
```

```
Priya Shah
```

![A table of git log flags with what each does: --oneline, -n 5, --since with a date, -p, and -- prices.csv, which is highlighted. A blue arrow points at the two dashes with the note "two dashes: a path comes next".](../../images/stage2/log_search/03_flag_table.png)

## See the change itself

```bash
git log -p -n 1 -- prices.csv
```

```
commit b981a081232fff6083b6a63cf4cf76bc29c01da3
Author: Priya Shah <priya@example.com>
Date:   Tue Jan 20 10:00:00 2026 +0000

    Raise coffee price

diff --git a/prices.csv b/prices.csv
...
-coffee,3.20
+coffee,3.50
```

`-p` (patch) adds the lines each commit changed. You learn to read this in the next lesson.

## Print only what you need

`--format` fills in a template for each commit:

```bash
git log --format="%h %an: %s" -n 3
```

```
b981a08 Priya Shah: Raise coffee price
e078742 Mei Chen: Fix typo in README
a90277a Sam Lee: Add tea to price list
```

- `%h` is the short hash, `%an` is the author name, `%s` is the subject.
- `--format=%s` alone prints just the subjects. That is handy when you need to copy one exactly.

![The command git log --format="%h %an: %s" with three arrows: %h gives the short hash 0aa9014, %an gives Mei Chen, %s gives the subject "Round tax to two decimals", which is highlighted.](../../images/stage2/log_search/04_format_codes.png)

## Common mistakes

- **Forgot `q` in the pager.** The terminal looks stuck. Press `q`.
- **`--grep=Tax` finds nothing.** The match is case-sensitive. Use `-i` or the right case.
- **Left out `--` before a file name.** Git may treat the name as a branch or a typo. Put `--` before paths.
- **Used only one flag when the question has two parts.** "Mei's commit about tax" needs `--author` and `--grep` together.
- **Copied a hash as the answer.** Answers in this course are names or subjects, never hashes.

Press `n` and do the exercise.
