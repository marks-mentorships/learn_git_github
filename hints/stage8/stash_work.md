## Hint 1

Git will not let you switch branches with unfinished edits in the way. First put the edits somewhere safe, then switch. After the fix, come back and take them out again.

## Hint 2

The command that puts edits away is `git stash`. The command that brings the newest ones back is `git stash pop`. Do the fix on `main` between them, and commit it with `git commit -am "Fix typo on home page"`.

## Hint 3

```bash
git stash
git switch main
printf '<h1>Little Bean Cafe</h1>\n<p>Fresh coffee every day.</p>\n' > index.html
git commit -am "Fix typo on home page"
git switch add-search
git stash pop
```

Check with `git status --short` (it should show ` M search.html`) and `git stash list` (it should print nothing).
