# Exercise: Ours, theirs and --abort

## Goal

Merge `redesign` into `main`. Two files conflict. Practice `git merge --abort` first, then merge again and resolve with no editing:

- Keep **`main`'s** version of `config.json` (port 8080).
- Keep **`redesign`'s** version of `README.md` (the new text).

Then commit the merge.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows: **Ctrl + Shift + D**, which duplicates your Ubuntu tab), then:

```bash
cd ~/learn_git_github/playground/ours_theirs
git log --oneline --all --graph
```

Press `x` in the course window any time for a fresh copy of the playground folder.

## Steps

**1. Start the merge.** Two files conflict.

```bash
git merge redesign
git status --short
```

You should see `UU README.md` and `UU config.json`.

**2. Change your mind: abort.** The merge is undone and the files are back to normal.

```bash
git merge --abort
git status
```

It should say `nothing to commit, working tree clean`.

**3. Merge again.**

```bash
git merge redesign
```

**4. Keep `main`'s `config.json`.** On `main`, "ours" is `main`.

```bash
git checkout --ours config.json
```

**5. Keep `redesign`'s `README.md`.** "Theirs" is `redesign`.

```bash
git checkout --theirs README.md
```

**6. Look at both files.** `config.json` must say `"port": 8080`. `README.md` must say `A new look for the bakery. Open on weekdays.`

```bash
cat config.json README.md
```

**7. Mark both files resolved.**

```bash
git add config.json README.md
```

**8. Commit the merge.**

```bash
git commit --no-edit
```

**9.** Go back to the course window and press `v`.

## What the verifier checks

- No merge is left in progress.
- The latest commit on `main` is a merge commit with two parents.
- `redesign` is fully merged into `main`.
- Compared with old `main`, the merge changed only `README.md`. So `config.json` is `main`'s version.
- Compared with `redesign`, the merge changed only `config.json`. So `README.md` is `redesign`'s version.

## If it fails

| What you see | Fix |
|--------------|-----|
| `Committing is not possible because you have unmerged files` | Run `git add config.json README.md`, then commit. |
| The verifier says `config.json` is not main's version | Before you commit, run `git checkout HEAD -- config.json` (or `git checkout --ours config.json` if you have not run `git add` on it yet), then `git add config.json`. Do not use `main^1` while the merge is running: it points at the commit before `main`, not at `main`. After you commit, run `git checkout main^1 -- config.json`, `git add config.json` and `git commit --amend --no-edit`. |
| The verifier says `README.md` is not the redesign version | Run `git checkout redesign -- README.md` and `git add README.md`. If you already committed the merge, finish with `git commit --amend --no-edit`. |
| `error: pathspec ... did not match` | You are in the wrong folder, or the merge is not running. Check `pwd` and `git status`. |
| Everything is a mess | `git merge --abort`, or press `x` for a fresh playground. |

## After you pass

You can now resolve a conflict by hand, by side, or give up and start over. Press `n` for the Stage 5 quiz.
