# Exercise: Ready check

## Goal

Set three Git settings on your computer: your editor, the first branch name, and what `git pull` does. Then confirm that your Git is new enough and that `gh` is logged in. This changes `~/.gitconfig` in your real home folder, on purpose. There is no playground folder for this exercise.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows: **Ctrl + Shift + D**, which duplicates your Ubuntu tab).

## Steps

**1. Check your Git version.** It must be 2.34 or newer.

```bash
git --version
```

**2. Choose an editor.** Run this if `code --version` does not work, or if you are not sure:

```bash
git config --global core.editor nano
```

Or, if `code --version` prints a version and you prefer VS Code (keep the quotes, or Git stores only `code`):

```bash
git config --global core.editor "code --wait"
```

**3. Set the first branch name.**

```bash
git config --global init.defaultBranch main
```

**4. Make `git pull` merge.**

```bash
git config --global pull.rebase false
```

**5. Read your settings back.**

```bash
git config --global --list
gh auth status
```

You should see `user.name`, `user.email`, `core.editor`, `init.defaultBranch=main` and `pull.rebase=false`, and `gh` should say `Logged in to github.com`.

**6.** Go back to the course window and press `v`.

## What the verifier checks

- `git --version` is 2.34 or newer.
- `git config --global user.name` prints something.
- `git config --global user.email` prints something.
- `git config --global core.editor` prints something other than just `code` (VS Code needs `"code --wait"` in quotes).
- `git config --global init.defaultBranch` is `main`.
- `git config --global pull.rebase` is `false`.
- `gh auth status` says `Logged in to github.com`.

## If it fails

| What you see | Fix |
|--------------|-----|
| Git version too old (Mac) | Run `brew install git`, open a new tab, check `git --version` again. |
| Git version too old (WSL) | Run the PPA steps in the Git on Windows (WSL) lesson. |
| `user.name` or `user.email` empty | Set them as in learn_terminal Stage 7: `git config --global user.name "Your Name"` and `git config --global user.email "you@example.com"`. |
| `core.editor` empty, or just `code` | Run step 2 with `--global` and the exact spelling `core.editor`. For VS Code, put `code --wait` in quotes. |
| `init.defaultBranch` or `pull.rebase` wrong | Run steps 3 and 4 again. A second run replaces the old value. |
| `gh auth status` does not say `Logged in to github.com` | Run `gh auth login` and follow the prompts (learn_terminal Stage 7). |

## After you pass

Stage 0 is done. Press `n` to move on to Stage 1, where you make your first repo.
