# Forks and upstream

Most open-source projects do not give strangers write access. You still can help. You make your own copy of the project, change that, and ask the owners to take your change. This lesson shows how. It is the last lesson of the course.

## Fork or clone?

- A **clone** is a copy on your laptop. You made one in Stage 6.
- A **fork** is a copy on GitHub, in your own account. You own it, so you can push to it.

You usually do both: fork the project, then clone your fork.

![The original marks-mentorships/learn_terminal on GitHub, an arrow labelled fork to your fork you/learn_terminal (highlighted), and across a vertical line an arrow labelled clone to ~/learn_terminal on your laptop. The caption says you cannot push to the original, so you push to your fork.](../../images/stage11/forks_upstream/01_fork_vs_clone.png)

## Fork and clone in one command

```bash
gh repo fork marks-mentorships/learn_terminal --clone
```

- `gh repo fork` makes the fork in your account.
- `owner/repo` names the original project.
- `--clone` also clones your fork to a new folder in the current directory.

You do not have to run this now. It would add a fork to your account. Run it when you have a real project to help with.

Go into the new folder and look at the remotes:

```bash
cd learn_terminal
git remote -v
```

```
origin	git@github.com:you/learn_terminal.git (fetch)
origin	git@github.com:you/learn_terminal.git (push)
upstream	git@github.com:marks-mentorships/learn_terminal.git (fetch)
upstream	git@github.com:marks-mentorships/learn_terminal.git (push)
```

(`you` is your GitHub name. The URLs start with `https://github.com/` if your `gh` uses HTTPS.)

![The output of git remote -v. Two origin lines point to git@github.com:you/learn_terminal.git and two upstream lines, highlighted, point to the marks-mentorships repo. A black arrow labelled push goes from origin to your fork. A blue arrow labelled fetch goes from upstream to the original.](../../images/stage11/forks_upstream/02_two_remotes.png)

- **`origin`** is your fork. You push here.
- **`upstream`** is the original project. You fetch from here to stay current.

Those two names are a habit that everyone shares. `gh` sets them for you.

### By hand

If you cloned the original yourself, or forked in the browser and cloned later, add `upstream` yourself:

```bash
git remote add upstream https://github.com/marks-mentorships/learn_terminal.git
git remote -v
```

`git remote add <name> <url>` saves a short name for a URL. `origin` is only a name too.

## Keep your fork up to date

The original moves on. Your fork does not follow by itself. To catch up:

```bash
git switch main
git fetch upstream
git merge upstream/main
git push origin main
```

- `git fetch upstream` downloads the new commits and moves `upstream/main`. It changes none of your files.
- `git merge upstream/main` brings them into your `main`. When you have no commits of your own on `main`, this is a fast-forward: your `main` slides forward.
- `git push origin main` updates your fork on GitHub.

![Before: a row of four commits, 3f1a9c2 Add lesson 1, 8d20b7e Fix typo, c41e5a9 Add lesson 2, 0b7f6d3 Add lesson 3. The label main (your fork) sits on 8d20b7e and upstream/main on 0b7f6d3. The three commands are listed, with gh repo sync in blue. After: main equals upstream/main equals 0b7f6d3.](../../images/stage11/forks_upstream/03_sync_fork.png)

One command does the same on GitHub's side:

```bash
gh repo sync you/learn_terminal
git pull
```

- `gh repo sync you/learn_terminal` brings your fork on GitHub up to date with the original.
- `git pull` then brings it down to your laptop.

Both ways need a clean `main`. Do your own work on branches, never on your fork's `main`, and syncing stays simple.

## Open a pull request from a fork

Work on a branch, as you did in Stages 4 and 7:

```bash
git switch -c fix-typo
```

Make your change and commit it. Then push the branch to your fork, and open the pull request:

```bash
git push -u origin fix-typo
gh pr create --fill
```

`gh pr create` sees that the repo is a fork, so it opens the pull request **against the original**. `--fill` takes the title and body from your commit. The pull request goes from `you:fix-typo` to `marks-mentorships:main`.

![A stick figure pointing at your fork, which holds a branch fix-typo and main. A blue arrow labelled pull request goes from fix-typo to main in the original repo marks-mentorships/learn_terminal, where main is highlighted. The commands git push -u origin fix-typo and gh pr create --fill are written under it.](../../images/stage11/forks_upstream/04_pr_from_fork.png)

The owners can then comment, ask for changes, or merge. When you push more commits to `fix-typo`, the pull request updates by itself.

## Open-source manners

- **Read `CONTRIBUTING.md` first.** You wrote one in Stage 7. Real projects use it to say how to set up, how to name things, and what they expect. Read `README.md` and the code of conduct as well.
- **Open an issue first for anything big.** A new feature or a large rewrite may not fit the project. Ask before you spend a week on it.
- **Keep each pull request small.** One fix, one pull request. A small change gets reviewed fast.
- **Explain the why.** Say what you changed and what problem it solves in two or three lines.
- **Be patient and polite.** Owners are often volunteers. If you hear nothing for a week, one friendly nudge is fine.
- **Take feedback well.** A request for changes is not a rejection. Push another commit.

## Common mistakes

- **Pushing to `upstream`.** You have no rights there and the push is refused. Push to `origin`.
- **Committing on your fork's `main`.** Then `git merge upstream/main` makes a merge commit, and your pull requests carry unrelated commits. Make a branch for each change.
- **Branching from an old `main`.** Sync your fork first, then run `git switch -c <branch>`.
- **A pull request that fixes three things.** Split it into three pull requests.
- **No `upstream` remote.** `git fetch upstream` says `fatal: 'upstream' does not appear to be a git repository`. Add it with `git remote add upstream <url>`.

## You finished the course

You can now start a repo, keep a clean history, undo mistakes, work with a team on GitHub, and let GitHub check your work.

Keep the habit going:

- Use a branch and a pull request for every change in your own projects, even when you work alone.
- Add a small `ci.yml` to a project you care about. Start with one check, as you did here.
- Look for a first contribution. Search for issues that maintainers tagged for beginners:

```bash
gh search issues --label "good first issue" --state open --language python --limit 5
```

- Fix a typo in the docs of a project you use. It is a fine first pull request.
- Return to Stage 9 (Rescue) when you break something. `git reflog` is your safety net.

Finished? You are ready for **learn_dbt**, **learn_airflow** and **learn_spark**. All three keep their code in Git, so the habits from this course will pay off at once.

Press `n` to move on.
