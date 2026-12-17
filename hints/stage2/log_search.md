## Hint 1

Two facts narrow the search: the **author** (Mei) and a **word in the message** (tax). Git has one flag for each. Flags can be combined in one command.

## Hint 2

The flags are `--author=` and `--grep=`. Add `--oneline` for short output, or `--format=%s` to print only the subject. Do not copy the hash.

## Hint 3

```bash
cd ~/learn_git_github/playground/log_search
git log --author=Mei --grep=tax --format=%s
```

Copy the line it prints, then write it into the answer file from the course folder:

```bash
cd ~/learn_git_github
echo "THE-SUBJECT" > answers/log_search.txt
```
