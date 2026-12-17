## Hint 1

Interactive rebase lets you edit a plan of the last few commits. You want to look at the last 4. `HEAD~4` names the point four commits back. The plan lists the oldest commit first.

## Hint 2

In the plan, the first word of each line is a command. Keep the top commit but change its message: `reword`. Melt each of the other three into the commit above it without keeping their messages: `fixup`. Save and close. When Git asks for the message, type `Add footer`.

## Hint 3

```bash
git rebase -i HEAD~4
```

Edit the list so it reads:

```text
reword 1c63d8b wip
fixup 1886810 wip 2
fixup 4bdc5f5 fix typo
fixup 1cf16ea really done
```

Save and close. Replace `wip` with `Add footer`, then save and close again.

No editor at all? This also works:

```bash
git reset --soft HEAD~4
git commit -m "Add footer"
```
