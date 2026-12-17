## Hint 1

Work inside `laptop/`, not in the folder above it. A push only works when your branch already has everything the server has, so the order is: commit, pull, push. `git status -sb` shows `ahead` and `behind` counts.

## Hint 2

Create `hours.txt`, then `git add hours.txt` and `git commit -m "Add opening hours"`. `git pull` fetches Priya's commit and merges it with yours. It may open an editor for the merge message: save and exit, or add `--no-edit`. Then `git push` sends the merge to `server.git`.

## Hint 3

```bash
cd ~/learn_git_github/playground/local_remote/laptop
printf 'Open 8am to 5pm\n' > hours.txt
git add hours.txt
git commit -m "Add opening hours"
git pull --no-edit
git push
```

Check with `git status -sb`: there should be nothing in brackets after `origin/main`.
