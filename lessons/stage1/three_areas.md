# Working tree, staging area, repository

This page is the mental model for all of Git. Take your time with the pictures.

## Three places

A file in a Git project lives in one of three places:

1. The **working tree** is your project folder. These are the files you open and edit.
2. The **staging area** (also called the **index**) is a waiting room. It holds the changes you picked for the next commit.
3. The **repository** is the saved history, inside `.git`. It holds every commit.

![Three boxes from left to right: working tree with index.html, style.css and notes.txt; staging area with index.html highlighted; repository with commits a3f9c1e Add homepage and 7be02d4 Add stylesheet. git add moves files from the first box to the second, git commit from the second to the third.](../../images/stage1/three_areas/01_three_areas.png)

Two commands move changes between them:

- `git add <file>` copies the file's current content from the working tree into the staging area.
- `git commit` takes everything in the staging area and saves it as one new commit in the repository.

## Why a waiting room?

You may have edited five files, but only two belong in one logical change. The staging area lets you pick. `git add` the two, commit them with a clear message, then deal with the other three in a second commit.

![Git add index.html style.css moves two files into the staging area, git commit turns them into snapshot 7be02d4, and notes.txt stays behind in the working tree.](../../images/stage1/three_areas/03_pick_files.png)

A commit holds what was in the staging area when you ran `git commit`, not what is in your folder. If you edit a file after `git add`, the new edit is not in the commit until you `git add` the file again.

## git status shows all three

`git status` compares the three places and tells you the difference. Each section is one comparison:

```
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	new file:   index.html

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   style.css

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	notes.txt
```

- **Changes to be committed**: the staging area differs from the last commit. These go in the next commit.
- **Changes not staged for commit**: a file Git already tracks was edited in the working tree, and the edit is not staged yet.
- **Untracked files**: files in the working tree that Git has never been told about.

![A git status output on the left with three sections. Changes to be committed points to the staging area, Changes not staged and Untracked files both point to the working tree.](../../images/stage1/three_areas/02_status_map.png)

## One file, four states

A file moves through a small loop. Learn it once and `git status` always makes sense.

![Boxes untracked, staged, committed and modified. git add moves untracked to staged, git commit moves staged to committed, an edit moves committed to modified, and git add moves modified back to staged.](../../images/stage1/three_areas/04_file_life.png)

- A new file is **untracked**.
- `git add` makes it **staged**.
- `git commit` makes it **committed**.
- You edit it, so it is **modified**. `git add` stages the new version.

Run `git status` often. It costs nothing and it always tells you the next step.

## Common mistakes

- **Thinking `git commit` saves your folder.** It saves only what is staged. Unstaged edits stay out.
- **Editing after `git add`.** The staged version is the old one. Run `git add` again, or the new edit is left out of the commit.
- **Expecting `git add` to save anything permanently.** It only stages. Nothing is in history until you commit.
- **Running `git commit` with nothing staged.** Git says `nothing added to commit`. Run `git status` to see what is missing.

Press `n` to move on.
