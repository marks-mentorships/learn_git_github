# Git on your Mac

## Is Git installed?

```bash
git --version
which git
```

On a Mac that finished learn_terminal you should see something like this:

```
git version 2.50.1 (Apple Git-155)
/usr/bin/git
```

- `git --version` prints the version. This course needs **2.34 or newer**.
- `which git` prints the file that runs when you type `git`.

If `git` is missing, run `xcode-select --install` and wait for it to finish. It installs Apple's developer tools, which include Git.

## Two gits: Apple's and Homebrew's

Apple ships its own build of Git (`/usr/bin/git`, from the Xcode tools). It works, but Apple updates it slowly.

You can also install a newer one with Homebrew:

```bash
brew install git
```

Homebrew puts it in `/opt/homebrew/bin/git` (on an Intel Mac, `/usr/local/bin/git`). Your shell searches the folders in `PATH` from left to right and runs the **first** match. Homebrew's folder comes before `/usr/bin`, so Homebrew's git wins.

![Three PATH folders in order, /opt/homebrew/bin highlighted first, /usr/local/bin, /usr/bin, with first match wins. Below, Homebrew git at /opt/homebrew/bin/git version 2.55.0, and Apple git at /usr/bin/git version 2.50.1 (Apple Git-155).](../../images/stage0/git_on_mac/01_which_git.png)

Open a new tab after installing, then run `which git` again. Apple's git is fine for this course if it is 2.34 or newer. Use Homebrew's if you want the latest.

## The Mac disk ignores letter case

By default a Mac disk does not tell `readme.md` and `README.md` apart. That surprises Git, which does.

If you rename the file with plain `mv`, Git may see nothing:

```
$ mv readme.md README.md
$ git status
nothing to commit, working tree clean
$ git ls-files
readme.md
```

Use `git mv`. It renames the file and records the change:

```bash
git mv readme.md README.md
git status --short
```

```
R  readme.md -> README.md
```

![Two columns for renaming readme.md to README.md. Plain mv leaves git status clean and git ls-files still showing readme.md, so git never noticed. git mv shows R readme.md -> README.md and ls-files shows README.md.](../../images/stage0/git_on_mac/02_case_insensitive.png)

## `.DS_Store` files

Finder drops a hidden file named `.DS_Store` in folders you open. It shows up in every repo:

```
$ git status --short
?? .DS_Store
?? notes.md
```

You do not want it in a project. Make one global ignore file that works for every repo:

```bash
printf '.DS_Store\n' >> ~/.gitignore_global
git config --global core.excludesFile ~/.gitignore_global
```

- `printf ... >> file` adds the line `.DS_Store` to `~/.gitignore_global`.
- `core.excludesFile` tells Git to read that file in every repo.

Stage 1 teaches the project-level `.gitignore`. This global file is for noise that belongs to your computer, not to the project.

![Before and after git status --short. Before, the list shows ?? .DS_Store circled and ?? notes.md. A ~/.gitignore_global file containing .DS_Store sits in the middle. After, only ?? notes.md is left, in every repo.](../../images/stage0/git_on_mac/03_ds_store.png)

## Common mistakes

- **`git: command not found`.** Run `xcode-select --install`, or `brew install git`.
- **A new git does not show up after `brew install git`.** Open a new tab. The old tab still has the old `PATH` loaded.
- **Renaming a file's case with `mv`.** Use `git mv`.

Press `n` to move on.
