## Hint 1

Read both diffs first. One edit corrects a wrong number in the tax calculation. The other adds a `print("DEBUG ...")` line. Only the first belongs in the next commit.

## Hint 2

`git add` takes file names. Name only the file with the fix. Do not use `git add .`, because it stages everything. Do not commit: the check looks at the staging area.

## Hint 3

```bash
cd ~/learn_git_github/playground/diff_changes
git add tax.py
git diff --staged --name-only
git diff --name-only
```

The first command should print `tax.py` and the second `checkout.py`.
