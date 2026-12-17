# git diff: see what changed

## Three places a change can live

Git keeps your files in three places:

1. The **working tree**: the files you edit.
2. The **staging area**: the changes you picked for the next commit (you filled it with `git add`).
3. The **last commit**: the saved snapshot.

A **diff** shows the difference between two of them. Which two depends on the flags.

![Three boxes: working tree, staging area and last commit, joined by git add and git commit arrows. Under the first two, a bracket labelled git diff. Under the last two, a bracket labelled git diff --staged, highlighted.](../../images/stage2/diff_changes/01_three_places.png)

| Command | Compares |
|---|---|
| `git diff` | working tree with staging area (changes you have **not** staged) |
| `git diff --staged` | staging area with last commit (what the next commit will hold) |
| `git diff <commit> <commit>` | two commits |

`git diff --staged` has a twin name, `git diff --cached`. They are the same.

## Start with git status

```bash
git status
```

```
On branch main
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   checkout.py
	modified:   tax.py

no changes added to commit (use "git add" and/or "git commit -a")
```

`git status` names the files. `git diff` shows the lines inside them.

## Read a hunk

```bash
git diff tax.py
```

```
diff --git a/tax.py b/tax.py
index 7743a85..63a9bad 100644
--- a/tax.py
+++ b/tax.py
@@ -1,2 +1,2 @@
 def add_tax(price):
-    return price * 1.8
+    return price * 1.08
```

One block of changed lines is a **hunk**. Read it from the top:

- `--- a/tax.py` is the old version. `+++ b/tax.py` is the new one.
- `@@ -1,2 +1,2 @@` says where the hunk is: the old file from line 1 for 2 lines, the new file from line 1 for 2 lines.
- A line starting with `-` was removed. A line starting with `+` was added.
- A line starting with a space is unchanged. Git shows it so you can see where you are.
- A changed line shows as one `-` line and one `+` line.

![The text of a diff in a box: file names, the @@ -1,2 +1,2 @@ line, an unchanged line, and the removed and added lines highlighted. Arrows on the right explain old and new file, the line numbers, context, and the minus and plus signs.](../../images/stage2/diff_changes/02_read_hunk.png)

The hashes on the `index` line are not commit hashes, so ignore them.

## A shorter view

```bash
git diff --stat
```

```
 checkout.py | 1 +
 tax.py      | 2 +-
 2 files changed, 2 insertions(+), 1 deletion(-)
```

```bash
git diff --name-only
```

```
checkout.py
tax.py
```

- `--stat` counts changed lines per file.
- `--name-only` lists only file names. Scripts and the course checks use it.

## Stage only what you want

You often finish a fix and find a leftover debug line in another file. You want the fix in the next commit, not the debug line. Stage only the fix:

```bash
git add tax.py
git status --short
```

```
 M checkout.py
M  tax.py
```

The two columns are staged and not staged. `M ` in the first column means staged. ` M` in the second column means edited but not staged.

Now each diff answers a different question:

```bash
git diff --staged
```

shows the `tax.py` fix (what goes into the next commit). `git diff` shows only the debug print in `checkout.py`.

![Two boxes. The working tree holds tax.py, highlighted as the fix, and checkout.py with a leftover DEBUG print. A blue arrow labelled git add tax.py moves tax.py into the staging area. checkout.py is labelled stays here, not staged.](../../images/stage2/diff_changes/03_stage_only_fix.png)

## Compare two commits

Give two commit hashes (or names like `HEAD~2`) to compare snapshots:

```bash
git log --oneline
git diff f97187f 9a0d659 --stat
```

```
 checkout.py | 6 ++++++
 tax.py      | 2 ++
 2 files changed, 8 insertions(+)
```

The older commit goes first. Swap them and every `+` becomes a `-`.

![Three commits on a line: f97187f Add README and price list, dfa94b6 Add tax calculation, 9a0d659 Add checkout. A bracket from the first to the last is labelled git diff f97187f 9a0d659 --stat. Below it the result: checkout.py 6 additions, tax.py 2 additions, highlighted.](../../images/stage2/diff_changes/04_compare_commits.png)

## Bonus: stage part of a file

Sometimes one file holds both a fix and a debug line. `git add -p` walks through each hunk and asks:

```bash
git add -p checkout.py
```

```
(1/1) Stage this hunk [y,n,q,a,d,e,p,P,?]?
```

- `y` stages the hunk. `n` skips it.
- `q` quits and keeps what you already chose.
- `s` splits a big hunk into smaller ones, when Git offers it.
- `?` explains every letter.

The exact letters in the prompt depend on your git version. Newer versions list more of them, and older ones list fewer. The common ones, `y`, `n`, `q` and `?`, are always there.

If you stage a hunk by mistake, run `git restore --staged <file>` to unstage it. You learn more about undoing in Stage 3.

## Common mistakes

- **`git diff` prints nothing.** The change is probably already staged. Run `git diff --staged`.
- **`git diff` skips a new file.** A file Git has never seen is untracked. It shows in `git status`, not in `git diff`, until you `git add` it.
- **`git add .` stages the debug line too.** Add files by name when you want only some of them.
- **Committed too early.** This exercise checks the staging area. Do not run `git commit`.
- **Stuck in the pager.** Press `q`.

Press `n` and do the exercise.
