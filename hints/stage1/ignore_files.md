## Hint 1

Git reads a file named `.gitignore` in the repo. Each line is a pattern for names to leave alone. Make that file, then commit it so it is part of the history.

## Hint 2

You need four patterns: the file `.env`, any file ending in `.log`, the folder `__pycache__/` and the folder `build/`. A trailing `/` means a folder, and `*` matches any characters. Check with `git check-ignore -v <path>`.

## Hint 3

```bash
printf '.env\n*.log\n__pycache__/\nbuild/\n' > .gitignore
git add .gitignore
git commit -m "Add gitignore"
git status
```

`git status` should say `nothing to commit, working tree clean`.
