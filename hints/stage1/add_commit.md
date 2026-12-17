## Hint 1

You need two commits with one file each. A commit contains what is staged, so stage one file, commit, then stage the next file and commit again.

## Hint 2

`git add <file>` stages a file, and `git commit -m "message"` commits what is staged. Name each file. Do not use `git add .` here, because it would also stage `notes-to-self.txt`.

## Hint 3

```bash
git add index.html
git commit -m "Add homepage"
git add style.css
git commit -m "Add stylesheet"
git log --oneline
```

`git status` should list only `notes-to-self.txt` as untracked.
