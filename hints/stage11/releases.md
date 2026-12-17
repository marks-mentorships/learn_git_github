## Hint 1

You need three things, in this order: an annotated tag on your laptop, the tag pushed to GitHub, and the release made from it. A plain `git push` does not send tags.

## Hint 2

`git tag -a v1.0.0 -m "First release"` makes the tag. `git push origin v1.0.0` sends it. `gh release create v1.0.0` builds the release. Add `--generate-notes` so you do not have to write notes by hand.

## Hint 3

```bash
cd ~/git-learn-practice
git switch main
git pull
git tag -a v1.0.0 -m "First release"
git cat-file -t v1.0.0
git push origin v1.0.0
gh release create v1.0.0 --title "v1.0.0" --generate-notes --verify-tag
```

`git cat-file -t v1.0.0` must print `tag`.
