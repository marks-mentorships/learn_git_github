## Hint 1

Three things to set: the editor Git opens for messages, the name of the first branch, and what a plain `git pull` does. All three are `git config --global` settings. `gh` and the Git version are not settings, so you only need to confirm them.

## Hint 2

The pattern is `git config --global <setting> <value>`. The settings are `core.editor`, `init.defaultBranch` and `pull.rebase`. Use `nano` as the editor, `main` as the branch, and `false` for pull.

## Hint 3

```bash
git --version
git config --global core.editor nano
git config --global init.defaultBranch main
git config --global pull.rebase false
gh auth status
```

If `gh auth status` fails, run `gh auth login`. If `user.name` or `user.email` is empty, set them with `git config --global user.name "Your Name"` and `git config --global user.email "you@example.com"`.
