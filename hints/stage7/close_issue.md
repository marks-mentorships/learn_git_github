## Hint 1

Four parts: create the issue, make a branch with `CONTRIBUTING.md`, open a PR that says it closes the issue, and merge it. The PR body is what links the PR to the issue.

## Hint 2

`gh issue create` prints the issue number. Put `Closes #N` (with your number) in the PR body. Merge into `main`. After the merge, `git pull` brings `CONTRIBUTING.md` to your folder.

## Hint 3

```bash
cd ~/git-learn-practice
gh issue create --title "Add a contributing guide" --body "New contributors need to know how to send a change."
git switch main && git pull
git switch -c add-contributing
printf '# Contributing\n\n1. Make a branch.\n2. Open a pull request.\n3. Wait for a review.\n' > CONTRIBUTING.md
git add CONTRIBUTING.md
git commit -m "Add contributing guide"
git push -u origin add-contributing
gh pr create --title "Add contributing guide" --body "Adds CONTRIBUTING.md. Closes #N"
gh pr merge add-contributing --squash --delete-branch
git switch main && git pull
```

Replace `N` with the issue number. Check with `gh issue view N --json state --jq .state`.
