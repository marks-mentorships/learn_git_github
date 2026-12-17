# Exercise: Set up git aliases

## Goal

Make `git lg` draw the history of every branch, make `git st` print a short status, and turn on `push.autoSetupRemote`. You will test `git lg` in a repo with a merge and an unmerged branch.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab). Go to the exercise folder:

```bash
cd ~/learn_git_github/playground/git_aliases
```

Press `x` in the course window any time to get a fresh copy of this folder. It does not undo the settings you save with `--global`. Those live in `~/.gitconfig`.

## Steps

**1. Look at the history the long way.** Press **q** if a pager opens.

```bash
git log --oneline --graph --all
```

**2. Make the alias `lg`.**

```bash
git config --global alias.lg "log --oneline --graph --all"
```

**3. Make the alias `st`.**

```bash
git config --global alias.st "status -sb"
```

**4. Turn on `push.autoSetupRemote`.** It needs Git 2.37 or newer.

```bash
git config --global push.autoSetupRemote true
```

**5. Try both aliases.** `git lg` must print the same graph as step 1, and `git st` prints `## main`.

```bash
git lg
git st
```

**6.** Go back to the course window and press `v`.

## What the verifier checks

- `alias.lg` is set in your global config and runs `log` with `--oneline`, `--graph` and `--all`.
- `alias.st` is set to `status -sb`.
- `push.autoSetupRemote` is `true`.

## If it fails

| What you see | Fix |
|--------------|-----|
| `git: 'lg' is not a git command` | The alias is not saved. Run the `git config --global alias.lg ...` command again. |
| The verifier says `alias.lg` is missing | You may have left out `--global`. Run the command again with `--global`. |
| The alias runs `git log` and fails | You typed `git` inside the quotes. Use `"log --oneline --graph --all"`. |
| `git lg` shows only some commits | `--all` is missing. Set the alias again with all three flags. |
| The verifier says `push.autoSetupRemote` is missing | Run `git config --global push.autoSetupRemote true`. Check with `git config --global --get push.autoSetupRemote`. |
| You are stuck in a pager | Press **q**. |

## After you pass

Press `n` to move on.
