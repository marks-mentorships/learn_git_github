## Hint 1

You are on `main`, so "ours" is `main` and "theirs" is `redesign`. Run `git merge redesign` and look at `git status`: two files are unmerged.

## Hint 2

`git checkout --ours <file>` takes `main`'s whole file. `git checkout --theirs <file>` takes `redesign`'s. Use `--ours` for `config.json` and `--theirs` for `README.md`. Then `git add` both files and commit.

## Hint 3

```bash
git merge redesign
git checkout --ours config.json
git checkout --theirs README.md
git add config.json README.md
git commit --no-edit
```

Want to practice the exit first? Run `git merge --abort` right after the first line, then start again.
