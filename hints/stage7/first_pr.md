## Hint 1

You need a new branch with one commit on it, pushed to GitHub, and then a pull request from that branch. Start from an up-to-date `main`.

## Hint 2

The order is: `git switch main` and `git pull`, then `git switch -c add-about`, write `about.md`, `git add` and `git commit`, then `git push -u origin add-about`. Last, `gh pr create` with `--title "Add about page"`.

## Hint 3

```bash
cd ~/git-learn-practice
git switch main && git pull
git switch -c add-about
printf '# About\n\nThis repo is where I practise Git and GitHub.\n' > about.md
git add about.md
git commit -m "Add about page"
git push -u origin add-about
gh pr create --title "Add about page" --body "Adds about.md with a short description of the repo."
```

Check with `gh pr list`. It should show one open PR.
