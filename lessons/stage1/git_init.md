# git init and git status

## What is a repository?

A **repository** (or **repo**) is a project folder that Git is watching. Git keeps the history of the folder in a hidden folder inside it, called `.git`.

- Your files (`index.html`, `style.css`) stay where they are. You edit them as usual.
- The `.git` folder holds every saved snapshot (commit), the branch names, and the repo's settings.
- Delete `.git` and the folder is just a normal folder again. The history is gone, the files stay.

![A project folder with three files and a highlighted hidden .git folder, with an arrow to a box that lists what .git holds: HEAD, config, objects and refs.](../../images/stage1/git_init/01_hidden_git.png)

You never edit `.git` by hand. Git commands do it for you.

## Turn a folder into a repo

```bash
git init
```

`git init` creates the `.git` folder in the folder you are in. Run it once per project.

In the exercise you will run it in `playground/git_init`. First, look at what Git says before you do.

## Git looks upward

Open a second terminal tab and go to the exercise folder:

```bash
cd ~/learn_git_github/playground/git_init
git status
```

You may expect an error such as "not a git repository". Instead you see:

```
On branch main
Your branch is up to date with 'origin/main'.

nothing to commit, working tree clean
```

This is the status of the **course's own repo**, `learn_git_github`. Git does not only look in the current folder for `.git`. It checks the folder, then its parent, then the parent's parent, until it finds one.

![Three nested folders: learn_git_github has a .git and is marked found it, playground and git_init have none, and an arrow goes up from git_init to learn_git_github.](../../images/stage1/git_init/02_walk_up.png)

Which repo are you in? Ask Git:

```bash
git rev-parse --show-toplevel
```

- `rev-parse` asks Git a question about the repo.
- `--show-toplevel` prints the folder that holds the `.git` Git found.

It prints the course folder, for example `/home/sam/learn_git_github` (on a Mac it starts with `/Users/`). That is not what you want. The exercise folder should be its own repo.

## Run git init, then git status

```bash
git init
```

```
Initialized empty Git repository in /home/sam/learn_git_github/playground/git_init/.git/
```

Check again:

```bash
git rev-parse --show-toplevel
git status
```

```
/home/sam/learn_git_github/playground/git_init
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	README.md
	index.html
	style.css

nothing added to commit but untracked files present (use "git add" to track)
```

- `On branch main`: you are on the branch `main`. The setting `init.defaultBranch main` from the ready check makes new repos start there.
- `No commits yet`: nothing is saved yet.
- **Untracked files**: files Git sees in the folder but does not follow. The next lessons turn them into commits.

![The git_init folder with a new highlighted .git folder, an arrow to git status output that says On branch main, No commits yet and lists three untracked files.](../../images/stage1/git_init/03_after_init.png)

## Common mistakes

- **Running `git init` in the wrong folder.** Check with `pwd` first. If you ran it in your home folder, every file below it becomes part of one huge repo. To undo a `git init` you just ran by mistake, delete the `.git` folder it made in that folder. Check with `pwd` before you delete anything.
- **Running `git init` inside an existing repo.** You get a repo inside a repo, which confuses Git. Use `git rev-parse --show-toplevel` before you init. The exercise is the one exception: `playground/` sits inside the course clone, but the course repo ignores it, and the new repo stands on its own.
- **Hiding `.git`.** `ls` does not show it. Use `ls -a`.
- **Deleting `.git` to "clean up".** That erases the whole history.

Press `n` and do the exercise.
