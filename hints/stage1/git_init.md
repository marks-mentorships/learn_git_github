## Hint 1

Git decides which repo you are in by looking for a `.git` folder, starting in your current folder and then going up. Right now it finds the course's repo. The exercise wants `playground/git_init` to have its own.

## Hint 2

One command creates a `.git` folder in the folder you are in. Check you are in `playground/git_init` first with `pwd`. Then check the result with `git rev-parse --show-toplevel`.

## Hint 3

```bash
cd ~/learn_git_github/playground/git_init
git init
git rev-parse --show-toplevel
git status
```

The path should end in `playground/git_init`, and `git status` should say `On branch main`.
