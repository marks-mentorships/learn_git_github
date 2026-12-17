## Hint 1

Make the branch first, then the file. If you create the file while you are still on `main`, you will commit it on `main`. `git status` always names the branch on its first line.

## Hint 2

One command makes a branch and moves you onto it: `git switch -c <name>`. Then add and commit as usual. To go back, `git switch main`.

## Hint 3

```bash
git switch -c add-footer
printf '<footer>Open 7 to 5</footer>\n' > footer.html
git add footer.html
git commit -m "Add footer"
git switch main
```

Check with `git branch -v`. `add-footer` should show `Add footer`, and the `*` should be on `main`.
