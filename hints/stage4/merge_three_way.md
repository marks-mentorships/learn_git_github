## Hint 1

The branch that receives the work is the one you stand on. `main` receives `add-search`, so be on `main` before you merge. `git status` names your branch on the first line.

## Hint 2

The merge command takes the name of the branch to bring in. Git opens your editor with a ready-made message. Save it (Ctrl + O, Enter) and exit (Ctrl + X). To skip the editor, add `--no-edit`.

## Hint 3

```bash
git switch main
git merge add-search --no-edit
```

Check with `git log --oneline --graph`. The top commit should be `Merge branch 'add-search'`, and `ls` should list five files.
