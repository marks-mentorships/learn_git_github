## Hint 1

Find the two commits with `git log --oneline`, then tag each one. You do not need to be on the commit to tag it: you can name it. One tag is a plain name, the other carries a message.

## Hint 2

`git tag <name> <hash>` makes a lightweight tag. Add `-a` and `-m "message"` and it becomes annotated. If you do not name the hash, Git tags `HEAD`, which is the wrong commit here.

## Hint 3

```bash
cd ~/learn_git_github/playground/tag_versions
git log --oneline
git tag v0.9 HASH09
git tag -a v1.0.0 -m "Version 1.0.0" HASH10
git cat-file -t v0.9
git cat-file -t v1.0.0
```

`HASH09` is the hash of `Release prep 0.9`. `HASH10` is the hash of `Release prep 1.0`.
