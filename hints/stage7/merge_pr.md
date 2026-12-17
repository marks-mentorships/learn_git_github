## Hint 1

`gh pr merge` merges a pull request from the terminal. Tell it which PR, how to merge, and whether to delete the branch. Then your computer needs to catch up with GitHub.

## Hint 2

The PR is named by its branch, `add-about`. The flags are `--squash` and `--delete-branch`. After the merge, `git switch main` and `git pull` make sure `about.md` is in your folder. If `gh` already pulled, you see `Already up to date.`

## Hint 3

```bash
cd ~/git-learn-practice
gh pr merge add-about --squash --delete-branch
git switch main
git pull
```

Check with `ls`. `about.md` should be there.
