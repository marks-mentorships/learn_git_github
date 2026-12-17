## Hint 1

You do not need a new commit. One command can replace the last commit with a fixed one. It needs the forgotten file to be staged first.

## Hint 2

Stage `hours.md` with `git add`. Then run `git commit` with the `--amend` flag and give the corrected message with `-m`. The correct subject is `Add contact page`.

## Hint 3

```bash
git add hours.md
git commit --amend -m "Add contact page"
```

Check with `git log --oneline`. You should see two commits, not three.
