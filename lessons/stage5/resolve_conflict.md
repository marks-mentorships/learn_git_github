# Resolve a conflict step by step

You know the three markers. Now you fix a real one. This page shows each step with the same cafe menu you will use in the exercise, so you can compare what you see.

## Step 1: Start the merge and see the conflict

You are on `main`. Merge the other branch:

```bash
git merge price-update
```

```text
Auto-merging menu.txt
CONFLICT (content): Merge conflict in menu.txt
Automatic merge failed; fix conflicts and then commit the result.
```

Check what is unresolved:

```bash
git status --short
```

```text
UU menu.txt
```

`UU` means "unmerged, modified on both sides".

## Step 2: Decide what the file should say

A conflict is a question for people, not for Git. Ask the owners if you are not sure. In this case the answer is:

- keep the branch's new price, `Coffee 3.50`
- keep the new item that `main` added, `Muffin 3.00`

## Step 3: Edit the file

You can use any editor. Pick one.

**VS Code** (Mac and WSL): run `code menu.txt`. Click **Accept Incoming Change** above the conflict. VS Code removes the markers and `Coffee 3.20`, and keeps `Coffee 3.50`. Save with **Cmd + S** (Mac) or **Ctrl + S** (WSL).

![VS Code's four buttons next to a conflict in menu.txt: Accept Current keeps Coffee 3.20, Accept Incoming keeps Coffee 3.50, Accept Both keeps both lines, Compare shows both sides.](../../images/stage5/resolve_conflict/01_vscode_buttons.png)

**nano:** run `nano menu.txt`. Move to a line you want to delete and press **Ctrl + K** to cut it. Do that for the three marker lines and the line you do not want. Save with **Ctrl + O**, **Enter**, then exit with **Ctrl + X**.

By hand, the file goes from this:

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

to this:

```text
Cafe menu
Coffee 3.50
Tea 2.50
Bagel 4.00
Muffin 3.00
```

![Two copies of menu.txt side by side. On the left, the marker lines and Coffee 3.20 are crossed out. On the right, the finished file with Coffee 3.50 highlighted and no markers.](../../images/stage5/resolve_conflict/02_edit_by_hand.png)

Check that no marker is left:

```bash
grep -n -E '^(<<<<<<<|=======|>>>>>>>)' menu.txt
```

It must print nothing. (`grep` exits with an error code when it finds nothing. That is fine here.)

## Step 4: Stage the file

```bash
git add menu.txt
git status
```

```text
On branch main
All conflicts fixed but you are still merging.
  (use "git commit" to conclude merge)

Changes to be committed:
	modified:   menu.txt
```

"All conflicts fixed" is the message you want.

## Step 5: Commit the merge

```bash
git commit --no-edit
```

```text
[main fca8e98] Merge branch 'price-update'
```

Without `--no-edit`, Git opens your editor with the message pre-filled. Save and close it to accept. In nano that is **Ctrl + O**, **Enter**, **Ctrl + X**. In VS Code, close the tab.

Look at the result:

```bash
git log --oneline --graph
```

```text
*   fca8e98 Merge branch 'price-update'
|\
| * e724e26 Raise coffee price to 3.50
* | 6859a6c Add muffin and a coffee deal
|/
* c43b34f Add menu
```

The merge commit has **two parents**: the old tip of `main` and the tip of `price-update`.

![A commit graph read left to right: Add menu, then two commits on main and price-update, joining in a merge commit labelled HEAD -> main with two parents.](../../images/stage5/resolve_conflict/03_merge_commit.png)

## Common mistakes

- **`git commit` before `git add`.** Git refuses: `Committing is not possible because you have unmerged files.` Run `git add` first.
- **A marker line left behind.** Even one `=======` breaks the file. Run the `grep` above.
- **Editing the wrong file.** `git status` tells you which files are unmerged.
- **Ending in the editor.** If Git opens an editor and you are stuck, nano: **Ctrl + X**. Vim: type `:wq` and press **Enter**.

Press `n` and do the exercise.
