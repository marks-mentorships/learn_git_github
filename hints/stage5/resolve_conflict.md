## Hint 1

The branch is `price-update` and you stand on `main`. Run `git merge price-update` and let it stop. Then open `menu.txt` and read it: Git put both versions of the coffee line in the file.

## Hint 2

Edit `menu.txt` until it has exactly five lines, with no `<<<<<<<`, `=======` or `>>>>>>>` line and only `Coffee 3.50`. Save. Then `git add menu.txt` marks it resolved, and `git commit` finishes the merge.

## Hint 3

```bash
git merge price-update
code menu.txt        # click Accept Incoming Change, save
git add menu.txt
git commit --no-edit
```

No VS Code? Replace the file in one go:

```bash
printf 'Cafe menu\nCoffee 3.50\nTea 2.50\nBagel 4.00\nMuffin 3.00\n' > menu.txt
```
