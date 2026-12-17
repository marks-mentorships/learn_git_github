## Hint 1

Do not read all 18 commits. Git can search for you. You need to tell it one commit where `./check.sh` passes (the first one) and one where it fails (the one you are on now). It then asks you to test commits in between.

## Hint 2

The tool is `git bisect`. Start it, mark `HEAD` as bad, mark the first commit as good, and then run `./check.sh` at each commit Git picks. Say `git bisect good` or `git bisect bad`. When Git prints `is the first 'bad' commit`, copy the subject and run `git bisect reset`.

## Hint 3

```bash
cd ~/learn_git_github/playground/bisect_bug
git bisect start
git bisect bad
git bisect good FIRSTHASH
git bisect run ./check.sh
git bisect reset
cd ~/learn_git_github
echo "THE-SUBJECT" > answers/bisect_bug.txt
```

`FIRSTHASH` is the hash of `Start cart` from `git log --oneline`. `THE-SUBJECT` is the subject printed under the first bad commit.
