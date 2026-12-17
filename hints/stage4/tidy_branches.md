## Hint 1

A branch is safe to delete when its commits are already inside the branch you are standing on. Git can list them for you. Be on `main` first.

## Hint 2

`git branch --merged` lists the merged branches. `git branch -d <name>` deletes one safely. You can give several names. Leave `experiment` alone: Git will refuse to delete it with `-d`, and that is the right result.

## Hint 3

```bash
git switch main
git branch --merged
git branch -d add-footer fix-typo
git branch
```

The last command should list only `experiment` and `main`.
