# .gitignore

## Files Git should not track

Some files belong in your folder but not in your history:

- **Secrets**: `.env` files with passwords and API keys. Once pushed, a secret is hard to take back.
- **Logs and caches**: `debug.log`, `__pycache__/`. Git would list them as untracked noise forever.
- **Build output**: `build/`, `dist/`, `node_modules/`. They can be rebuilt from the source.

A file called `.gitignore` lists what Git should leave alone. Put it in the repo, and commit it, so the whole team shares the same rules.

![Five files from a folder pass through a gitignore filter that lists .env, *.log, __pycache__/ and build/. Only app.py comes out on the other side, as the file git sees.](../../images/stage1/ignore_files/01_filter.png)

## Write one

The exercise folder has `app.py` committed. Look at it:

```bash
git status
```

```
On branch main
Untracked files:
  (use "git add <file>..." to include in what will be committed)
	.env
	__pycache__/
	build/
	debug.log

nothing added to commit but untracked files present (use "git add" to track)
```

Create `.gitignore` with one pattern per line:

```
.env
*.log
__pycache__/
build/
```

Now the junk is gone from the status, and `.gitignore` itself shows up:

```
Untracked files:
  (use "git add <file>..." to include in what will be committed)
	.gitignore
```

Commit it like any file:

```bash
git add .gitignore
git commit -m "Add gitignore"
```

## Patterns

| Pattern | Matches |
|---|---|
| `.env` | a file or folder with that name, anywhere in the repo |
| `*.log` | any name that ends in `.log` (`*` matches any characters) |
| `build/` | a folder named `build` and everything in it (the trailing `/` means folder) |
| `!keep.log` | an exception: do not ignore this one, even if an earlier pattern matched |
| `# note` | a comment, ignored by Git |

![A table of gitignore patterns with their meanings: .env one file by name, *.log any file ending in .log, build/ a folder and everything in it, !keep.log except this one with a highlight, and a hash comment.](../../images/stage1/ignore_files/02_patterns.png)

Order matters. The last pattern that matches wins, so put `!keep.log` after `*.log`.

Start `.gitignore` from the common templates at github.com/github/gitignore when you begin a real project.

## Ask Git why a file is ignored

```bash
git check-ignore -v debug.log
```

```
.gitignore:2:*.log	debug.log
```

- `check-ignore` tells you if a path is ignored.
- `-v` shows which file, line number and pattern matched.
- It prints nothing and exits with an error when the path is not ignored.

If a file you expect to see is missing from `git status`, run this on it.

## .gitignore does not untrack files

`.gitignore` only affects files Git is **not** tracking yet. If `.env` was committed before you wrote the rule, Git keeps tracking it. To stop tracking while keeping the file on disk:

```bash
git rm --cached .env
git commit -m "Stop tracking .env"
```

```
rm '.env'
```

- `git rm` removes a file from Git.
- `--cached` removes it from the staging area only. The file stays in your folder.

![On the left, a repository holding app.py and .env even after .env is added to gitignore. An arrow labelled git rm --cached .env leads to the repository without .env, while the working tree still has both files and a note that old commits still contain the secret.](../../images/stage1/ignore_files/03_already_tracked.png)

This does not erase the old commits. A secret that was pushed once is still in the history. If it was real, change the password or key.

## Common mistakes

- **Writing the pattern but forgetting to commit `.gitignore`.** Teammates then do not get the rules.
- **Expecting `.gitignore` to hide a tracked file.** Use `git rm --cached`.
- **A trailing space or a typo** in a pattern, such as `*.logs`. Test it with `git check-ignore -v <path>`.
- **Ignoring a file after you pushed a secret.** Rotate the secret. Ignoring is not enough.

Press `n` and do the exercise.
