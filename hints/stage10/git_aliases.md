## Hint 1

You need three global settings: two aliases and one push setting. All three are saved with `git config --global`. Read them back with `git config --global --get <name>`.

## Hint 2

An alias is a setting named `alias.<short name>`. Its value is the Git command without the word `git`, in quotes. The push setting is named `push.autoSetupRemote` and its value is `true`.

## Hint 3

```bash
git config --global alias.lg "log --oneline --graph --all"
git config --global alias.st "status -sb"
git config --global push.autoSetupRemote true
```

Try them with `git lg` and `git st`.
