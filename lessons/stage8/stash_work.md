# git stash: put work aside

## The problem

You are halfway through a feature on `add-search`. The files are edited but not ready to commit. Then Diego messages you: there is a typo on the home page, and it must be fixed on `main` now.

You cannot switch branches with a messy folder. Git either refuses, or carries your edits along to the wrong branch. You also do not want a commit that says "half done".

**`git stash`** solves this. It puts your uncommitted work on a shelf and gives you a clean folder. Later you take the work off the shelf.

![Three folders in a row. Left: add-search with search.html edited, labelled dirty. Middle, after git stash: the folder is clean and a shelf holds stash@{0} WIP. Right, after git stash pop: the edit is back and the shelf is empty.](../../images/stage8/stash_work/01_shelf.png)

## Stash, switch, fix, come back

Check what you have:

```bash
git status --short
```

```text
 M search.html
```

Put it on the shelf:

```bash
git stash
```

```text
Saved working directory and index state WIP on add-search: 296470c Add search page
```

- `WIP` means "work in progress".
- The text after it is the branch and the last commit, so you can tell stashes apart later.

The folder is clean now. Switch, fix, commit, and come back:

```bash
git switch main
git commit -am "Fix typo on home page"
git switch add-search
```

(`-a` stages the files Git already tracks, so `git commit -am` skips `git add` for them.) Now take your work off the shelf:

```bash
git stash pop
```

```text
On branch add-search
Changes not staged for commit:
	modified:   search.html

Dropped refs/stash@{0} (c7a8bbfbeefd2c2c1c3cc763bf8afc0510a329c9)
```

Your edit is back, as if you never left. The last line says the shelf entry is gone.

## See the shelf

```bash
git stash list
```

```text
stash@{0}: WIP on add-search: 296470c Add search page
```

The newest stash is `stash@{0}`. You can stack many stashes. Each new one goes on top, and `pop` takes the top one.

Give a stash a name so you can find it later:

```bash
git stash push -m "search button"
```

```text
stash@{0}: On add-search: search button
```

`git stash show` lists the files in the top stash. `git stash show -p` shows the full change.

## pop or apply

![Two panels. git stash pop: the edits come back and the stash list is empty. git stash apply: the edits come back and stash@{0} stays in the list.](../../images/stage8/stash_work/02_pop_apply.png)

- **`git stash pop`** restores the work and **removes** the entry from the shelf.
- **`git stash apply`** restores the work and **keeps** the entry. Use it to put the same work on two branches. Remove the entry later with `git stash drop`.
- Pick an older entry by name: `git stash pop stash@{1}`.

If the pop hits a conflict (the branch changed the same lines), Git keeps the entry on the shelf, puts conflict markers in the file, and you fix it like a merge conflict from Stage 5.

## What a stash does not take

![A table of three files. search.html, modified and tracked: taken by git stash and by git stash -u. notes.txt, new and untracked: left behind by plain git stash, taken by git stash -u. debug.log, ignored: left behind by both.](../../images/stage8/stash_work/03_what_it_takes.png)

Plain `git stash` takes edits to files Git already tracks. A brand new file stays in your folder. Add **`-u`** (short for `--include-untracked`) to take new files too:

```bash
git stash -u
```

`-a` (`--all`) also takes files that `.gitignore` hides. You need it rarely.

## Common mistakes

- **Forgetting the stash.** Work on the shelf is easy to forget. Run `git stash list` before you end the day.
- **Popping on the wrong branch.** A stash is not tied to a branch. `pop` applies it to wherever you are. Check `git branch --show-current` first.
- **Expecting new files in the stash.** Without `-u` they stay behind.
- **Using the stash as storage.** Stashes have no names unless you give one. For work you keep for days, make a branch and commit.

Press `n` and do the exercise.
