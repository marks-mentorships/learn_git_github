## Hint 1

`git log` shows who changed the file last. You need who wrote one particular line. There is a Git command that tags every line with its author.

## Hint 2

Use `git blame -L start,end cart.py` on the lines around `discount = 0.5`. Read the author column on that line only. If you want to double-check, copy its hash and run `git show <hash>`: the `+` lines should include the discount line.

## Hint 3

```bash
cd ~/learn_git_github/playground/blame_show
git blame -L 9,9 cart.py
```

The name in the brackets is the author. Write it from the course folder:

```bash
cd ~/learn_git_github
echo "THE-NAME" > answers/blame_show.txt
```
