## Hint 1

You must keep all the old commits. So do not move the branch back. You need a command that adds a new commit on top which undoes the bad one. First find which commit is the bad one in `git log --oneline`.

## Hint 2

The command is `git revert` followed by the hash of the bad commit (`Change button color to red`). Add `--no-edit` so Git does not open the editor.

## Hint 3

```bash
git log --oneline
git revert --no-edit <hash>
```

Replace `<hash>` with the 7 characters in front of `Change button color to red`. Check with `cat button.css`: it should say blue.
