## Hint 1

`gh repo create` needs a name, a visibility flag and a flag to clone. Run it from your home folder (`cd ~`), because the clone goes into the folder you are in. After that, work inside `~/git-learn-practice`.

## Hint 2

An empty repo has no `main` until it has a commit. Write `README.md`, run `git add` and `git commit`, and then push with `-u origin main`. The `-u` links your local `main` to `origin/main`.

## Hint 3

```bash
cd ~
gh repo create git-learn-practice --private --clone
cd ~/git-learn-practice
printf '# git-learn-practice\n' > README.md
git add README.md
git commit -m "Add README"
git push -u origin main
```

Check with `git status -sb` (nothing in brackets) and `gh browse`.
