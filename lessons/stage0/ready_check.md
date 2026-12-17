# Ready check

Before the first repo, your machine needs a few settings. You will set three of them now. learn_terminal already set the others.

![Three git config commands, for core.editor, init.defaultBranch and pull.rebase, each writing one line into the file ~/.gitconfig on the right, with editor = nano highlighted.](../../images/stage0/ready_check/01_three_settings.png)

All three commands use `--global`, so they save to `~/.gitconfig` and apply to every repo on your computer. Your name and email from learn_terminal are in the same file.

## 1. The editor

```bash
git config --global core.editor nano
```

Git opens an **editor** when you need to type a message: a `git commit` without `-m`, or a merge. `nano` is a simple editor that runs inside the terminal. Save with **Ctrl + O** then **Enter**, and exit with **Ctrl + X**.

![The command git commit pointing at a nano window that shows the message Add todo list on the first line, then grey comment lines starting with #, and the keys ^O save and ^X exit at the bottom. Saving and exiting makes the commit.](../../images/stage0/ready_check/02_editor_opens.png)

If you set up VS Code's `code` command in learn_terminal, you can use it instead. Test it first:

```bash
code --version
```

If that prints a version, set:

```bash
git config --global core.editor "code --wait"
```

`--wait` makes Git wait until you close the file in VS Code. Without it, Git thinks you are done at once and cancels the commit.

Keep the quotes. Without them, the shell passes `code` and `--wait` as two separate words, and `git config` stores only `code`. Git then opens VS Code and returns at once. The ready check rejects an editor that is just `code`. If `code` does not work, use `nano`.

## 2. The first branch name

```bash
git config --global init.defaultBranch main
```

You may have set this in learn_terminal already. Run it anyway.

A new repo needs a name for its first **branch**. Git's old default is `master`. GitHub uses `main`. Setting `main` now means your local repos and GitHub agree.

## 3. What `git pull` does

```bash
git config --global pull.rebase false
```

`git pull` fetches new commits and joins them to yours. When both you and GitHub added commits, the two histories have **diverged**. With `pull.rebase false`, a plain `git pull` joins them with a **merge**, which makes one new commit that has both as parents.

![A commit graph. After 7b2d4e8 Add todo, one branch has 2d9a6b3 My todo edit on your computer and another has c81e0f5 Edit on GitHub on origin/main. Both join in the merge commit e4417a0, labelled git pull equals fetch plus merge.](../../images/stage0/ready_check/03_pull_merges.png)

If you leave it unset, Git stops and asks you to choose. That is a good question, but not one to answer on day one. Stage 8 shows the other choice, `git pull --rebase`.

## Check your tools

These two are already done if you finished learn_terminal. Look at them anyway:

```bash
git --version
git config --global user.name
git config --global user.email
gh auth status
```

- The version must be **2.34 or newer**. If not, go back to the Git lesson for your system.
- Name and email must print something.
- `gh auth status` must say `Logged in to github.com`. If not, run `gh auth login` (see learn_terminal Stage 7).

Read back everything at once:

```bash
git config --global --list
```

## What the check looks at

![A list of seven items, each with a blue tick: git --version 2.34 or newer, user.name, user.email, core.editor, init.defaultBranch main, pull.rebase false, and gh auth status Logged in to github.com. A highlighted press v sits at the bottom right.](../../images/stage0/ready_check/04_checklist.png)

## Common mistakes

- **Forgot `--global`.** The setting then only applies inside one repo. Without a repo, Git prints an error. Run the command again with `--global`.
- **`code --wait` without VS Code's `code` command.** Commits fail with "command not found". Use `nano`.
- **Quotes missing around `code --wait`.** Git then sees `code` and a stray `--wait`. Keep the quotes.

Press `n` and do the exercise.
