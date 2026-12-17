## Hint 1

Run `git log --oneline` and count the Experiment commits at the top. The branch has to move back by that many commits. The work in them must disappear from your folder too.

## Hint 2

Use `git reset`. Of its three kinds, only one also changes the files in your folder to match the older commit: `--hard`. Name the target with `HEAD~N`, where N is the number of commits to remove.

## Hint 3

```bash
git reset --hard HEAD~2
```

Check with `git log --oneline` (three commits left) and `git status` (clean).
