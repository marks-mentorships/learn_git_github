## Hint 1

The `notes.md` commit is made on github.com: **Add file**, **Create new file**, then **Commit changes...** with the message `Add notes`. Your laptop does not see it until you pull. Run `git status -sb` after a `git fetch` to see `behind 1`.

## Hint 2

`git pull` brings `notes.md` down. Then create `todo.md`, run `git add` and `git commit -m "Add todo list"`, and send it with `git push`. Do the pull first: a push is rejected if GitHub has commits you lack.

## Hint 3

```bash
cd ~/git-learn-practice
git pull
printf -- '- learn git\n' > todo.md
git add todo.md
git commit -m "Add todo list"
git push
```

Run these after you have committed `notes.md` on GitHub. Check with `git status -sb` and `git log --oneline`.
