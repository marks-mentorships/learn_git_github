## Hint 1

Do everything from the repo folder `app`, except the fix itself. The fix goes in a second folder that Git creates with `git worktree add`. `git worktree list` shows what you have.

## Hint 2

`git worktree add <path> <branch>` checks the branch out in a new folder. The path is `../hotfix`, so the folder sits next to `app`. Then `cd` into it, change `menu.txt`, and commit there with the message `Fix cappuccino typo`. Leave the worktree in place.

## Hint 3

```bash
cd ~/learn_git_github/playground/worktrees/app
git worktree add ../hotfix hotfix
cd ../hotfix
printf 'Espresso 2.50\nCappuccino 3.50\nLatte 3.80\n' > menu.txt
git commit -am "Fix cappuccino typo"
```

Check with `git worktree list` and `git log --oneline hotfix`.
