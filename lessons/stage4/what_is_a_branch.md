# What a branch is

## Why branches exist

You have a working website. You want to try a new footer, but the site must keep working while you try. A **branch** gives you a safe side lane: you change things there, and the main line stays as it was.

Branches are cheap in Git. Teams make one for every small task.

## A branch is a label on a commit

A commit is a snapshot with a parent: the commit before it. Commits form a chain. A branch is a **movable label** stuck on one commit in that chain. Nothing more.

`main` is the name of the branch you have used so far. It is not special. It is just the label Git creates first.

![Three commits in a row, 5dcd98d, f205f96 and 14f373a. A label called main sits on the newest one, and a label called HEAD points at main.](../../images/stage4/what_is_a_branch/01_label_on_commit.png)

**HEAD** is a second label. It says which branch you are on right now. In the picture, `HEAD -> main` means "you are on main".

## A new commit moves the label

When you commit, Git adds the new commit on top of the commit you are on. Then it slides the current branch's label forward to the new commit. The old commits do not move.

![Before: main sits on 14f373a. After git commit -m "Add footer": a new commit 71d2ea4 exists and the HEAD -> main label has slid forward to it.](../../images/stage4/what_is_a_branch/02_commit_moves_label.png)

Only the branch you are on moves. Every other branch keeps its label where it was.

## See your branches

```bash
git branch
```

```
* main
```

- The list shows every branch.
- The `*` marks the branch you are on (where HEAD points).

Add `-v` to see the commit each label sits on:

```bash
git branch -v
```

```
* main 14f373a Add about page
```

After you make a second branch, both show up:

```
* add-footer 71d2ea4 Add footer
  main       14f373a Add about page
```

## Make a branch and move onto it

```bash
git switch -c add-footer
```

- `git switch` moves HEAD to another branch.
- `-c` means "create it first". The new label starts on the commit you are on now.

To move to a branch that already exists, leave out `-c`:

```bash
git switch main
git switch add-footer
```

To jump back to the branch you were on before, use a dash:

```bash
git switch -
```

![HEAD sits on main at first. After git switch, HEAD sits on add-footer. The commits are the same, only the label HEAD moved.](../../images/stage4/what_is_a_branch/03_two_branches_head.png)

**Older guides** write `git checkout add-footer` and `git checkout -b add-footer`. They do the same job. `git switch` is the newer, clearer command, so this course uses it.

Branch names are lowercase with dashes: `add-footer`, `fix-typo`. No spaces.

## Your files change when you switch

Your folder always shows the branch you are on. When you switch, Git swaps the files in your folder to match the other branch. A file that only exists on `add-footer` disappears when you go back to `main`, and comes back when you return.

![Two folder cards. On main the folder holds index.html, style.css and about.html. On add-footer it also holds footer.html. Arrows labelled git switch go both ways between them.](../../images/stage4/what_is_a_branch/04_switch_changes_files.png)

What about edits you have not committed? Git tries to carry them along. If the same file is different on the other branch, Git refuses to switch and tells you why. The next page shows that case. The safe habit: commit before you switch.

## Common mistakes

- **Thinking a branch is a copy of the folder.** It is only a label. Making a branch takes no extra disk space.
- **Committing on the wrong branch.** Run `git status` first. Its first line says `On branch ...`.
- **Running `git branch add-footer` and expecting to move.** That makes the label but you stay where you are. Use `git switch -c add-footer` to make it and move in one step.
- **Spaces in a branch name.** Use dashes.

Press `n` to move on.
