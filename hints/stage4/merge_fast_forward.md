## Hint 1

Merging brings another branch's commits into the branch you are standing on. So first decide which branch receives the work, and stand on it. Here `main` receives the fixes.

## Hint 2

Check the branch with `git status` (first line). Then the merge command has one argument: the branch that has the new commits.

## Hint 3

```bash
git switch main
git merge fix-typo
```

The output should say `Fast-forward`. Check with `git log --oneline --graph --all`: one column of stars, and `fix-typo` and `main` on the same commit.
