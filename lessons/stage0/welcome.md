# Welcome to Git and GitHub

## What is Git?

**Git** is a tool that saves the history of a project. Each save is a **snapshot** of all your files, called a **commit**. Every commit has a short ID (like `a3f9c1e`), a message, an author and a date.

Because the snapshots stay, you can look at the old versions, see who changed what, and go back when something breaks.

![Three commit cards from oldest to newest, a3f9c1e Add notes, 7b2d4e8 Add todo list and c81e0f5 Fix typo in todo, with a blue arrow looping back to the first one to show you can go back to any snapshot.](../../images/stage0/welcome/01_snapshots.png)

Git runs on your own computer. It needs no internet to commit.

## What is GitHub?

**GitHub** is a website that hosts Git projects (called **repositories**, or **repos**). You **push** your commits up to it and **pull** other people's commits down.

GitHub also adds things Git does not have:

- **Pull requests**: a way to propose a change and get it reviewed before it joins the project.
- **Issues**: a to-do list and bug tracker for a repo.
- **Actions**: scripts that run on GitHub when you push, such as tests.

## Git, GitHub and `gh`

These three are easy to mix up.

| Name | What it is | Where it runs |
|---|---|---|
| `git` | The history tool | Your computer |
| GitHub | The website that hosts repos | github.com |
| `gh` | GitHub's command-line tool (the **GitHub CLI**) | Your terminal, talking to GitHub |

![A box for your computer with git inside, a cloud for github.com listing repos, pull requests, issues and actions, push and pull arrows between them, and a small gh box with a blue arrow to the cloud.](../../images/stage0/welcome/02_git_vs_github.png)

You can use Git without GitHub. You cannot use GitHub without Git. In this course you use all three.

## What you already have

[learn_terminal](https://github.com/marks-mentorships/learn_terminal) set you up. This course assumes you finished it, so these already exist:

- `git config` has your `user.name` and `user.email`.
- You have an SSH key and GitHub knows it.
- `gh auth login` worked, so `gh` can talk to your account.

This course does not teach those again. Stage 0 only checks them and adds a few settings.

## How the course works

You use two terminal tabs.

![Two terminal windows side by side. In tab 1 the course window shows the keys l read the lesson, v check my work and n next item. In tab 2 the playground window shows git status and git log. Arrows go from tab 1 to tab 2 and back with press v.](../../images/stage0/welcome/03_two_tabs.png)

**Tab 1** runs the course. Start it with `git-learn`. It shows the current lesson or exercise.

**Tab 2** is where you type Git commands. Open it with **Cmd + T** on a Mac, or **Ctrl + Shift + D** in Windows Terminal (it duplicates your Ubuntu tab).

Keys in tab 1:

| Key | Action |
|---|---|
| `l` | Open the lesson in your browser |
| `v` | Check your work |
| `h` | Show hints |
| `n` | Next item (an exercise must pass first) |
| `p` | Previous item |
| `c` | Open the full curriculum |
| `x` | Reset this exercise's playground folder |
| `q` | Quit |

Exercise files live in `~/learn_git_github/playground/<exercise>/`. You can break anything there. Press `x` to get a fresh copy.

## The 12 stages

![Twelve numbered circles in two rows: 0 setup, 1 first repo, 2 history, 3 undo, 4 branches, 5 conflicts, 6 remotes, 7 pull requests, 8 clean history, 9 rescue, 10 power tools, 11 more github. Stages 6, 7 and 11 are highlighted as the ones that use a private practice repo.](../../images/stage0/welcome/04_stage_map.png)

| Stage | You learn |
|---|---|
| 0 Setup | Install and configure Git |
| 1 First repo | `init`, `status`, `add`, `commit`, `.gitignore` |
| 2 History | `log`, `diff`, `blame`, `show` |
| 3 Undo | `restore`, `amend`, `reset`, `revert` |
| 4 Branches | `branch`, `switch`, `merge` |
| 5 Merge conflicts | Why they happen and how to resolve them |
| 6 Remotes and GitHub | `origin`, `push`, `pull`, rejected pushes |
| 7 Pull requests | Open, review and merge a PR, issues |
| 8 Clean history | `stash`, `rebase`, `cherry-pick` |
| 9 Rescue | `reflog`, `bisect`, detached HEAD, tags |
| 10 Power tools | Aliases, `worktree`, prompt, VS Code |
| 11 More GitHub | Actions, releases, protection, forks |

Stages 6, 7 and 11 use **one private practice repo** on your own GitHub account, named `git-learn-practice`. It holds only practice files, and you can delete it when you finish.

## Common mistakes

- **Typing Git commands in the course tab.** The keys `l v h n` only work there. Use tab 2 for commands.
- **Skipping learn_terminal.** If `git config user.name` or `gh auth status` fails, go back to its Stage 7 first.

Press `n` to move on.
