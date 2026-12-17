## Hint 1

The rejection needs GitHub to have a commit your laptop lacks. So make the GitHub edit first (message `Update notes`), then commit on your laptop without pulling. `git push` should now say `! [rejected]`.

## Hint 2

Read the rejection: `(fetch first)` means pull before you push. `git pull` merges GitHub's commit into yours and makes a merge commit. If it opens an editor, save and exit, or use `git pull --no-edit`. Then `git push` works.

## Hint 3

```bash
cd ~/git-learn-practice
printf -- '- try a rejected push\n' >> todo.md
git add todo.md
git commit -m "Update todo list"
git push
git pull --no-edit
git push
```

Run these after you have committed `Update notes` on github.com. The first push fails on purpose.
