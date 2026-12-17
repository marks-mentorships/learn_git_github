## Hint 1

The commit is not on any branch, so `git log` will not show it. Git has a second list that records everywhere `HEAD` has been. Look at it and find the line that says `Add pricing page`.

## Hint 2

The list is `git reflog`. Each line starts with the commit's short hash. To keep a commit that no branch reaches, create a branch on it with `git branch <name> <hash>`. Do not move `main`.

## Hint 3

```bash
cd ~/learn_git_github/playground/reflog_rescue
git reflog
git branch rescue HASH
git log --oneline rescue
```

Replace `HASH` with the hash on the `commit: Add pricing page` line.
