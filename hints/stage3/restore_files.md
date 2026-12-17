## Hint 1

You have two jobs on two different files. One file needs its edits thrown away. The other needs to leave the staging area while keeping its edits. Run `git status`: Git prints the command for each case.

## Hint 2

Both jobs use `git restore`. Without a flag it fixes the file in your folder. With `--staged` it fixes the staging area. Use the plain form on the file with bad edits and the `--staged` form on the file you staged by mistake.

## Hint 3

```bash
git restore plan.txt
git restore --staged todo.txt
```

Check with `git status --porcelain`. It should print ` M todo.txt` only.
