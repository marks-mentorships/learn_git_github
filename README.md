# Learn Git and GitHub

![learn git and github cover: a small commit graph with a branch and a merge, the title, and the 12 stages from setup to more github](images/readme/readme_cover.png)

An interactive, rustlings-style course for Git and GitHub. It starts at `git init` and works up to branches, merge conflicts, pull requests, rebasing, rescuing lost work and GitHub Actions. It works on **Mac** (zsh) and on **Windows through WSL** (Ubuntu, bash).

Take [learn_terminal](https://github.com/marks-mentorships/learn_terminal) first. It sets up your terminal, `git config` with your name and email, an SSH key and `gh auth login`. This course starts from there.

## What you'll be able to do

- Make a repo, stage files and write good commits with `git init`, `git add` and `git commit`
- Ignore files with `.gitignore`
- Read history with `git log`, `git diff`, `git blame` and `git show`
- Undo mistakes with `git restore`, `git commit --amend`, `git reset` and `git revert`
- Work on branches, merge them, and resolve merge conflicts
- Connect a repo to GitHub, push, pull, and handle a rejected push
- Open, review and merge pull requests, and close issues with them
- Tidy history with `git stash`, `git rebase` and `git cherry-pick`, and know when not to
- Rescue lost work with `git reflog`, find a bug with `git bisect`, and use tags
- Speed up daily work with aliases, `git worktree` and VS Code
- Run tests on every push with GitHub Actions, publish releases, protect `main` and work with forks

## Before you start

Finish [learn_terminal](https://github.com/marks-mentorships/learn_terminal) first. You need a working terminal, `uv`, a Git name and email, and `gh auth login`. Follow the steps for your computer, in order. Type each command, then press **Enter**.

![Two paths from no git to git-learn: on Mac, open Terminal, check git --version, check uv, clone the repo. On Windows, open Ubuntu, apt install git, check git --version, check uv, clone the repo. Both end at the same course.](images/readme/readme_setup.png)

### Mac

**1. Open Terminal.** Press **Cmd + Space**, type `Terminal`, press **Enter**.

**2. Check Git.** It must be 2.34 or newer.

```bash
git --version
```

If it says `command not found`, install Apple's developer tools. A pop-up appears. Click **Install** and wait.

```bash
xcode-select --install
```

**3. Check uv.** uv is a Python tool that installs this course. learn_terminal installed it.

```bash
uv --version
```

If it is missing, install it, then **close Terminal and open it again**:

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

**4. Download and install the course.** It goes in your home folder.

```bash
cd ~
git clone https://github.com/marks-mentorships/learn_git_github.git
cd learn_git_github
uv venv
source .venv/bin/activate
uv pip install -e .
```

**5. Start.**

```bash
git-learn
```

### Windows (WSL)

Every command in this course runs in Ubuntu (WSL), not in PowerShell. If you do not have Ubuntu yet, do learn_terminal Stage 0 first.

**1. Open Ubuntu.** Click Start, type `Ubuntu`, press **Enter**.

**2. Install Git and curl.**

```bash
sudo apt update && sudo apt install -y git curl
git --version
```

Git must be 2.34 or newer. Ubuntu 20.04 gives you 2.25, which is too old. Fix it with:

```bash
sudo add-apt-repository ppa:git-core/ppa
sudo apt update && sudo apt install -y git
```

**3. Check uv.**

```bash
uv --version
```

If it is missing, install it, then **close Ubuntu and open it again**:

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

**4. Download and install the course.** It goes in your Linux home folder, **not** under `/mnt/c`. Files there are much slower for Git.

```bash
cd ~
git clone https://github.com/marks-mentorships/learn_git_github.git
cd learn_git_github
uv venv
source .venv/bin/activate
uv pip install -e .
```

**5. Start.**

```bash
git-learn
```

### Your GitHub account

Stages 6, 7 and 11 use **one private practice repo** on your own GitHub account, named `git-learn-practice`. You will create it in Stage 6 with `gh`. It holds only practice files, and you can delete it when you finish. You need `gh auth status` to say `Logged in to github.com`. Stage 0 checks this.

### Coming back later

Each time you open a new terminal, start the course again:

```bash
cd ~/learn_git_github
source .venv/bin/activate
git-learn
```

The course remembers where you stopped.

To get the newest version of the course, update it and install it again. Your progress stays.

```bash
git pull
uv pip install -e .
```

## How it works

![Two terminal tabs side by side. In tab 1 the course window, you press l to read the lesson, v to check, n for next. In tab 2 you do the exercise. If the check fails, fix it in tab 2 and press v again. If it passes, press n.](images/readme/readme_loop.png)

The course runs in one terminal window. **Do the exercises in a second window or tab.** On Mac, press **Cmd + T**. In Windows Terminal, press **Ctrl + Shift + D**, which duplicates your Ubuntu tab.

- **Lessons**: press `l` to open the lesson in your browser. Read it, then press `n`.
- **Exercises**: read the lesson with `l`. Do the task in your second terminal, then press `v` to check your work. Once it passes, press `n` to move on.
- **Your workspace**: practice repos go in `playground/<exercise>/`. Delete or break anything in there. Press `x` to get a fresh copy.
- **Your answers**: some exercises ask you to write an answer into `answers/<exercise>.txt`.
- **Your computer and GitHub**: Stage 0 changes your global Git settings (`~/.gitconfig`). Stages 6, 7 and 11 create a private repo on your GitHub account and a folder `~/git-learn-practice`. Each lesson says what it changes.

### Keys

![Hand-drawn keycaps for l lesson, v verify, h hint, n next, p previous, c curriculum, x reset exercise, q quit, pressed in the course window.](images/readme/readme_keys.png)

| Key | Action |
| --- | --- |
| `l` | Open the lesson in your browser |
| `v` | Check your work |
| `h` | Show hints |
| `n` | Next item (an exercise must pass first) |
| `s` | Skip this exercise if you already know it. `list` marks it skipped until it passes |
| `p` | Previous item |
| `c` | Open the full curriculum in your browser |
| `x` | Reset this exercise's playground folder |
| `r` | Start over from the first item |
| `q` | Quit |

### Commands

```bash
git-learn                  # start the interactive course
git-learn list             # see every item and your progress
git-learn quiz             # take the quiz questions
git-learn reset-progress   # start over; keeps your playground files
git-learn reset            # start over AND wipe playground/ and answers/; asks first
git-learn doctor           # check that Python, uv, git and gh are installed
git-learn certificate      # make your certificate once every exercise passes
git-learn lint             # for contributors: check the course files for mistakes
```

`reset` asks before it deletes anything. `git-learn reset --yes` skips the question. An exercise you skipped does not count for the certificate until it passes. To see a sample first, run `git-learn certificate --preview`.

`reset` never touches your `~/.gitconfig`, your SSH keys, `~/git-learn-practice` or your GitHub account.

## Study with an AI tutor

If you use an AI coding agent (Claude Code, Codex, Copilot, Cursor or Gemini CLI), the course has a tutor for it. Open the agent in the course folder and type:

```
tutor me
```

- The tutor asks a few questions to see what you already know. Then it teaches with one question at a time.
- Say `I'm stuck` when an exercise does not pass. The tutor checks your work with the course's own check and helps you find the mistake. It does not hand you the solution.
- Say `resume` next time. The tutor keeps your skill map in `tutor-state.md`, a private file that git ignores.
- Say `just tell me` if you want the answer to one question anyway.

You do not need an agent for the course. Everything works without one.

## Curriculum

| Stage | Topics |
| --- | --- |
| 0 Setup | What Git, GitHub and `gh` are · Git on Mac / WSL · `core.editor`, `init.defaultBranch`, `pull.rebase` |
| 1 First repo | `git init` `git status` · working tree, staging, repository · `git add` `git commit` · commit messages · `.gitignore` |
| 2 History | `git log` · `git diff` · `git blame` `git show` · the history graph |
| 3 Undo | `git restore` · `git commit --amend` · `git reset` soft, mixed, hard · `git revert` · which undo to use |
| 4 Branches | What a branch is · `git branch` `git switch` · fast-forward and merge commits · cleaning up branches |
| 5 Merge conflicts | Why they happen · resolve a conflict · ours, theirs and `--abort` |
| 6 Remotes and GitHub | `origin` and `fetch` · push and pull · your practice repo on GitHub · rejected pushes |
| 7 Pull requests | The GitHub flow · open a PR · merge a PR · close an issue with a PR · merge, squash or rebase |
| 8 Clean history | `git stash` · `git rebase` · squash with interactive rebase · `git cherry-pick` · rewriting history safely |
| 9 Rescue | `git reflog` · `git bisect` · detached HEAD · tags |
| 10 Power tools | Aliases and handy config · `git worktree` · branch in your prompt · VS Code and lazygit |
| 11 More GitHub | GitHub Actions CI · releases · branch protection and rulesets · forks and upstream |

## Next course

Finished? You can now work on any team's repo. The next course on the path is [learn_sql](https://github.com/marks-mentorships/learn_sql). It teaches SQL, the language you use to ask questions of data.

## For contributors

- The commands and keys come from [learn_engine](https://github.com/marks-mentorships/learn_engine), the engine all our courses share. This repo holds the content, the Git checks in `verifier/shell.py` and the settings in `cli/main.py`.
- Authoring guide: see `CLAUDE.md`. Words are defined in `GLOSSARY.md`. It covers the item file layout, writing style, seeds and `setup.sh`, reference solutions, check rules, the practice-repo contract, quizzes and drawings. Follow it when you add or change a lesson.
- Lessons and exercise pages are written in Markdown. To regenerate the HTML: `uv run python build_lessons.py [file.md ...]`. Never edit the `.html` by hand.
- The full curriculum is in `curriculum.yaml`. Exercise checks are declared there under `shell_checks.rules`; see `verifier/shell.py`.
- Run the tests: `uv run pytest`. Check the course files: `uv run git-learn lint`
- Lesson drawings: the source of each one is a small JS file in `drawings/src/<stage>/<lesson>/`, rendered to `images/` with rough.js. To redraw: `cd drawings && npm ci && cd .. && uv run python drawings/render.py [file.js ...]`. This needs Google Chrome; set `CHROME=/path/to/chrome` if it isn't in the default Mac location.
