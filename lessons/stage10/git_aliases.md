# Git aliases and handy config

You type the same few Git commands all day. An **alias** gives a long command a short name. You set it once, and it stays.

![The command git lg on the left, an arrow into the file ~/.gitconfig where the line lg = log --oneline --graph --all is highlighted under [alias], and below it the long command git log --oneline --graph --all that Git runs.](../../images/stage10/git_aliases/01_alias_expands.png)

## Make a Git alias

```bash
git config --global alias.lg "log --oneline --graph --all"
git config --global alias.st "status -sb"
```

- `alias.lg` is the setting name. `lg` is the short name you will type.
- The value in quotes is the command, without the word `git`.
- `--global` saves it in `~/.gitconfig`, so the alias works in every repo.

Now run them:

```bash
git lg
git st
```

`git lg` is the whole history of every branch, one line per commit, drawn as a graph. In the seed repo of this stage it looks like this. Your pager may show it on its own screen. Press **q** to leave it.

```
* b9b0da2 (add-hours) Add opening hours
*   1f31d69 (HEAD -> main) Merge branch 'add-search'
|\
| * 1cb28ce (add-search) Add search styles
| * 97c8993 Add search page
* | 9a32d68 Add about page
|/
* 6ca027d Add menu page
* 0b8b711 Add home page
```

![A vertical commit graph with the newest commit on top: b9b0da2 on branch add-hours, the merge commit 1f31d69 at HEAD of main highlighted in violet, a side line with 1cb28ce and 97c8993 on add-search, then 9a32d68, 6ca027d and 0b8b711 on main.](../../images/stage10/git_aliases/03_lg_graph.png)

`--all` is why `add-hours` shows up. Without it, Git only draws the branch you are on.

`git st` is `git status -sb`. `-s` is the short format and `-b` adds the branch line:

```
## main
```

Files appear as two letters, such as ` M menu.txt` (modified, not staged) and `?? notes.txt` (new, not tracked).

Read an alias back, or remove it:

```bash
git config --global --get alias.lg
git config --global --unset alias.lg
```

An alias that starts with `!` runs a shell command instead of a Git command. You will rarely need it.

## Git alias or shell alias?

learn_terminal taught shell aliases such as `alias gs='git status'`. Both save typing. They live in different places.

![Two boxes side by side. Left: git alias, lives in ~/.gitconfig, you type git st, works in zsh, bash and lazygit. Right: shell alias, lives in ~/.zshrc or ~/.bashrc, you type gs, works in that shell only.](../../images/stage10/git_aliases/02_git_vs_shell.png)

- A **Git alias** needs the word `git` before it (`git st`). It lives in `~/.gitconfig` and works wherever Git runs, even inside lazygit or a script.
- A **shell alias** is shorter (`gs`) but only exists in the shell whose file holds it. Mac uses `~/.zshrc`. WSL uses `~/.bashrc`.
- Oh My Zsh on Mac comes with a `git` plugin that adds hundreds of shell aliases, such as `gst` and `gco`. If you use it, you may not need your own.

Pick one habit and stay with it. This course uses Git aliases because they work the same on Mac and WSL.

## Push without `-u`

The first push of a new branch needs `-u`, so Git remembers where it goes. One setting removes that:

```bash
git config --global push.autoSetupRemote true
```

![Two boxes. Before: git push fails because the branch has no upstream, so you must run git push -u origin add-about. After setting push.autoSetupRemote true, a plain git push works and sets up tracking.](../../images/stage10/git_aliases/04_first_push.png)

With this on, the first plain `git push` of a new branch creates it on GitHub and links the two. It needs Git 2.37 or newer. Check with `git --version`. Older Git ignores the setting.

## Three more settings, one line each

These are optional. Each one is a single command.

```bash
git config --global fetch.prune true
git config --global rerere.enabled true
git config --global diff.colorMoved default
```

- `fetch.prune true`: when a branch is deleted on GitHub, `git fetch` and `git pull` also delete your local copy of its remote label (`origin/add-about`). That keeps `git branch -a` clean.
- `rerere.enabled true`: "reuse recorded resolution". Git remembers how you resolved a conflict and applies it for you if the same conflict comes back.
- `diff.colorMoved default`: `git diff` shows lines that only moved in a different colour, so you can tell a move from a real change.

See everything you have set with `git config --global --list`.

## Common mistakes

- **Left out `--global`.** The alias only works in one repo. Run the command again with `--global`.
- **Typed `git` inside the quotes.** Write `"status -sb"`, not `"git status -sb"`. Git adds the `git` itself.
- **Forgot the quotes.** `alias.lg log --oneline` stores only `log`. Put the whole command in quotes.
- **Typed `lg` without `git`.** `lg: command not found` means you need `git lg`. Without `git`, you are asking the shell, not Git.
- **Expected `push.autoSetupRemote` to change old branches.** It only helps the first push of a branch that has no upstream yet.

Press `n` and do the exercise.
