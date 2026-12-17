# git add and git commit

## The routine

Every save in Git is the same three steps:

```bash
git status          # what changed?
git add <file>      # pick what goes in
git commit -m "..." # save it
```

Look at the starting state. The folder is a repo with no commits and three files:

```bash
git status
```

```
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	index.html
	notes-to-self.txt
	style.css

nothing added to commit but untracked files present (use "git add" to track)
```

## Stage one file

```bash
git add index.html
git status
```

```
On branch main

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
	new file:   index.html

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	notes-to-self.txt
	style.css
```

`index.html` moved from **Untracked** to **Changes to be committed**. It is staged. The other two are still untracked.

## Commit

```bash
git commit -m "Add homepage"
```

```
[main (root-commit) a3f9c1e] Add homepage
 1 file changed, 8 insertions(+)
 create mode 100644 index.html
```

- `git commit` saves the staged changes as a commit.
- `-m` gives the message on the command line. Put it in quotes.
- `root-commit` appears only for the very first commit of a repo.
- `a3f9c1e` is the commit's short **hash**, its unique name. Yours will differ.

## Look at the history

```bash
git log --oneline
```

```
a3f9c1e (HEAD -> main) Add homepage
```

`git log --oneline` prints one line per commit, newest first: the short hash, then the subject. `HEAD -> main` marks the commit you are on.

![Two commit boxes, a3f9c1e Add homepage with index.html and 7be02d4 Add stylesheet with style.css, with HEAD -> main on the newer one. A highlighted notes-to-self.txt sits outside, in no commit.](../../images/stage1/add_commit/01_two_commits.png)

![The output of git log --oneline with two lines: 7be02d4 (HEAD -> main) Add stylesheet and a3f9c1e Add homepage, with labels short hash, subject and newest on top.](../../images/stage1/add_commit/03_log_oneline.png)

## git add . and why to check first

```bash
git add .
```

The dot means "this folder and everything in it". It stages every new and changed file. That is fast, and it is how private notes, logs and secrets get committed by accident.

![Two staging areas side by side. git add . puts index.html, style.css and notes-to-self.txt in, with the notes file highlighted as a mistake. git add index.html puts only index.html in.](../../images/stage1/add_commit/02_add_dot.png)

The safe habit:

1. Run `git status` and read the list.
2. Add files by name, or use `git add .` only when everything listed belongs in the commit.
3. Run `git status` again before you commit.

Changed your mind about a staged file? Unstage it, the file itself stays. Before your first commit, use the command Git's own status hint shows:

```bash
git rm --cached notes-to-self.txt
```

`git restore --staged <file>` does the same job once the repo has a commit. Before that it fails with `fatal: could not resolve 'HEAD'`.

## Common mistakes

- **Forgetting quotes** around the message with `-m`. Git reads the second word as a file name and fails.
- **`git add .` with files you did not mean to include.** Check `git status` first. Undo with `git rm --cached <file>` while the repo has no commits yet.
- **Nothing happens on commit.** `nothing to commit` means nothing is staged. Run `git add` first.
- **Misspelling the file name.** Git says `pathspec 'indx.html' did not match any files`. Use Tab to complete names.

Press `n` and do the exercise.
