# Why merge conflicts happen

## Git merges most things on its own

When you merge two branches, Git compares the changes line by line. If the branches touched different files, or different parts of the same file, Git combines them and makes a merge commit. You do nothing.

A **merge conflict** happens when Git cannot decide. There are two common cases:

- **Both branches changed the same lines** of a file, in different ways.
- **One branch edited a file and the other deleted it.**

![Three commit cards: Add menu on the left, then main with Coffee 3.20 and price-update with Coffee 3.50 on the same line, both pointing at a question mark labelled "same line, two answers".](../../images/stage5/why_conflicts/01_same_line.png)

Here Diego changed the coffee price on `main` and Priya changed the same line on `price-update`. Git has no way to know which price is right. A conflict is not an error. It is Git asking you to choose.

## Git stops in the middle of the merge

```bash
git merge price-update
```

```text
Auto-merging menu.txt
CONFLICT (content): Merge conflict in menu.txt
Automatic merge failed; fix conflicts and then commit the result.
```

Git merged everything it could, left the conflicted file for you, and **paused**. The merge is now "in progress". Run `git status` to see where you are:

```text
On branch main
You have unmerged paths.
  (fix conflicts and run "git commit")
  (use "git merge --abort" to abort the merge)

Unmerged paths:
  (use "git add <file>..." to mark resolution)
	both modified:   menu.txt

no changes added to commit (use "git add" and/or "git commit -a")
```

![A terminal showing git merge price-update ending in CONFLICT, then git status listing "both modified: menu.txt" under unmerged paths, with a worried stick figure beside it.](../../images/stage5/why_conflicts/02_status.png)

- **Unmerged paths** are the files with a conflict.
- **both modified** means both branches changed the file.
- If one side deleted the file, you see `deleted by them` or `deleted by us` instead.
- Files with no conflict are already merged and staged. Only the unmerged paths need your attention.

## Read the conflict markers

Open the file. Git wrote both versions into it, between three **conflict markers**:

```text
Cafe menu
<<<<<<< HEAD
Coffee 3.20
=======
Coffee 3.50
>>>>>>> price-update
Tea 2.50
Bagel 4.00
Muffin 3.00
```

- `<<<<<<< HEAD` starts the conflict. Below it is **your side**: the branch you are on (`main`).
- `=======` is the divider.
- `>>>>>>> price-update` ends the conflict. Above it is **their side**: the branch you merge in.

Lines outside the markers (`Cafe menu`, `Tea 2.50`) merged cleanly. Git added `Muffin 3.00` without asking.

![The file menu.txt with the markers in blue: HEAD and Coffee 3.20 on top, the divider, then Coffee 3.50 and price-update, each part labelled.](../../images/stage5/why_conflicts/03_markers.png)

The markers are plain text in your file. If you commit them, they go into the project. Always remove them.

## The way out

1. **Edit the file.** Keep the lines you want and delete all three marker lines, plus the side you do not want.
2. **Stage it:** `git add menu.txt`. This tells Git "this file is resolved".
3. **Finish the merge:** `git commit`. Git fills in the message `Merge branch 'price-update'`. `git merge --continue` does the same thing.

```bash
git add menu.txt
git commit --no-edit
```

`--no-edit` accepts Git's message without opening your editor.

**The escape hatch:** if you are lost or change your mind, run

```bash
git merge --abort
```

Git puts everything back as it was before you started the merge. It is safe to use any time before the final commit.

![Three boxes in a row: 1 edit the file, 2 git add menu.txt, 3 git commit. Below them a blue arrow from git merge --abort curls back to the start.](../../images/stage5/why_conflicts/04_way_out.png)

## VS Code can do step 1 for you

Open the conflicted file in VS Code. Git's markers are shown with colours and four small buttons above each conflict:

- **Accept Current Change** keeps your side (`HEAD`).
- **Accept Incoming Change** keeps the other branch's side.
- **Accept Both Changes** keeps both, one after the other.
- **Compare Changes** shows the two sides next to each other.

**Mac:** run `code menu.txt` in the terminal, or open the file from VS Code.

**WSL:** run `code menu.txt` inside Ubuntu. VS Code opens on Windows with the WSL extension and shows the same buttons.

After you click, save the file. You still run `git add` and `git commit`. The buttons only edit text.

## Common mistakes

- **Committing with the markers still in the file.** Search for `<<<<<<<` before you `git add`.
- **Running `git add` without editing.** That marks the file resolved with the markers inside it. Git does not check.
- **Panicking.** Nothing is lost. Your commits on both branches are safe, and `git merge --abort` goes back.
- **Deleting both sides by mistake.** Keep at least the lines you need, then re-read the file.

Press `n` to move on.
