# git branch and git switch

## The workflow

Almost every task follows the same steps:

1. Make a branch for the task.
2. Commit your work on it.
3. Switch back to `main` when you want to see the old version.

Here is the same workflow in commands, on a small cafe website. Start by checking where you are:

```bash
git status
```

```
On branch main
nothing to commit, working tree clean
```

## Make a branch and move onto it

```bash
git switch -c add-footer
```

```
Switched to a new branch 'add-footer'
```

- `-c` creates the branch.
- The new label sits on the same commit as `main` for now.

![Before: HEAD -> main on commit 14f373a. After git switch -c add-footer: main stays on 14f373a and a second label HEAD -> add-footer sits on the same commit.](../../images/stage4/branch_switch/01_switch_c.png)

Two commands do the same in two steps: `git branch add-footer` makes the label, `git switch add-footer` moves onto it. The one-liner is shorter.

## Commit on the branch

Make a file, add it, commit it, as you did in Stage 1:

```bash
printf '<footer>Open 7 to 5</footer>\n' > footer.html
git add footer.html
git commit -m "Add footer"
```

```
[add-footer 71d2ea4] Add footer
 1 file changed, 1 insertion(+)
 create mode 100644 footer.html
```

The first word in the brackets is the branch. It says `add-footer`, so the commit went there and `main` did not move. Check:

```bash
git branch -v
```

```
* add-footer 71d2ea4 Add footer
  main       14f373a Add about page
```

## Go back to main

```bash
git switch main
ls
```

```
about.html  index.html  style.css
```

`footer.html` is gone. It is not deleted: it lives on `add-footer`. Switch back and it returns:

```bash
git switch add-footer
```

To hop back to the branch you were on before, use a dash:

```bash
git switch -
```

![Two boxes, HEAD -> main and HEAD -> add-footer. One arrow labelled git switch add-footer goes right, another labelled git switch - goes back left.](../../images/stage4/branch_switch/02_switch_dash.png)

`-` means "the branch I was on before". Run it twice and you are back where you started.

## Switching with unsaved edits

Say you edit a file and do not commit. Then you switch.

- **The file is the same on both branches.** The edit comes with you. Git prints `M style.css` to say so.
- **The file is different on the other branch.** Git cannot mix them. It stops and leaves everything as it was:

```
error: Your local changes to the following files would be overwritten by checkout:
	about.html
Please commit your changes or stash them before you switch branches.
Aborting
```

Fix it by committing your edit first, then switch.

![Two cards. Left: style.css is the same on both branches, so an uncommitted edit travels with you. Right: about.html differs between branches, so git switch is refused until you commit.](../../images/stage4/branch_switch/03_dirty_switch.png)

## Common mistakes

- **Committing on `main` by accident.** Check `git status` before you commit. The first line names the branch.
- **`git switch add-footer` says `invalid reference`.** The branch does not exist yet, or you mistyped it. Run `git branch` to see the names. To make it, add `-c`.
- **Creating a branch that already exists.** `git switch -c add-footer` fails if `add-footer` exists. Use `git switch add-footer` instead.
- **Forgetting to `git add` the new file.** `git commit` refuses with `nothing added to commit but untracked files present (use "git add" to track)`. Run `git status` and look for `??`.

Press `n` and do the exercise.
