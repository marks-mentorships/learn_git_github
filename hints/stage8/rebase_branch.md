## Hint 1

The branch whose commits move is the one you are standing on. Your commits are on `add-search`, so be on `add-search`. `git branch --show-current` tells you where you are.

## Hint 2

`git rebase` takes the name of the branch to start from. You want your commits to start from the tip of `main`, so the command ends with `main`. Do not merge.

## Hint 3

```bash
git switch add-search
git rebase main
```

Check with `git log --oneline --graph --all`. You should see one straight line, with `Add search styles` and `Add search page` on top of `Add footer`.
