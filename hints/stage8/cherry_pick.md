## Hint 1

The fix lives on `release-1.0`. Its commit has a hash. To list commits that one branch has and another does not, use the `..` form of `git log`: `git log --oneline main..release-1.0`.

## Hint 2

`git cherry-pick <hash>` copies one commit onto the branch you are on. The branch that needs the fix is `main`, so be on `main` first. Take the hash of the line that says "Fix rounding in totals".

## Hint 3

```bash
git log --oneline main..release-1.0
git switch main
git cherry-pick 47d4dd8
```

Check with `git log --oneline` (the fix is on top of `main`) and `cat totals.txt` (`round: half-up`).
