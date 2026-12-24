# Squash commits with interactive rebase

## The problem

You worked on a footer all afternoon and committed often. The log looks like this:

```text
1cf16ea really done
4bdc5f5 fix typo
1886810 wip 2
1c63d8b wip
15b7505 Add about page
```

Four commits, one idea. Nobody reviewing your PR needs to read "wip". You want one commit called "Add footer", with the same final files.

**Squashing** means melting several commits into one. You do it with **interactive rebase**.

![Top: a line of five commits, Add about page, wip, wip 2, fix typo, really done. Bottom: Add about page followed by one commit, Add footer. A blue arrow labelled rebase -i HEAD~4 joins them. A note says the diff against the old tip is empty.](../../images/stage8/squash_commits/01_four_to_one.png)

## Open the todo list

```bash
git rebase -i HEAD~4
```

- `-i` means interactive: Git shows you a plan before it does anything.
- `HEAD~4` means "the last 4 commits". Git rewrites those four and leaves older ones alone.

Git opens your editor (the one you set in `ready_check`) with a **todo list**. The **oldest** commit is on top, the opposite of `git log`:

```text
pick 1c63d8b wip
pick 1886810 wip 2
pick 4bdc5f5 fix typo
pick 1cf16ea really done

# Rebase 15b7505..1cf16ea onto 15b7505 (4 commands)
# ...
```

Newer Git versions write `# wip` with a `#` before each subject. It does not matter.

Each line is a command: the word, the commit, its message. Git runs the list from top to bottom. You edit the **first word** of each line.

![The todo file in nano: four lines starting with pick. A swipe highlights the word pick on each line. Under it, the edited version: reword on wip, then fixup on the other three.](../../images/stage8/squash_commits/02_todo.png)

## The five words

![A table of the todo words. pick keeps the commit. reword keeps it and changes the message. squash melds it into the commit above and lets you edit both messages. fixup melds it into the commit above and drops its message. drop deletes the commit.](../../images/stage8/squash_commits/03_commands.png)

You can type `p`, `r`, `s`, `f` or `d` instead of the full word. The list also teaches the rule: `squash` and `fixup` always melt a commit into the line **above** it. The top line cannot be `squash` or `fixup`.

## Squash four commits into "Add footer"

Keep the top commit, give it a good message, and fixup the rest into it:

```text
reword 1c63d8b wip
fixup 1886810 wip 2
fixup 4bdc5f5 fix typo
fixup 1cf16ea really done
```

Save and close the todo file:

**nano (default):** **Ctrl + O**, **Enter**, **Ctrl + X**.

**VS Code** (if `ready_check` set `code --wait`): the todo opens as a tab. Press **Cmd + S** (Mac) or **Ctrl + S** (WSL), then close the tab with **Cmd + W** or **Ctrl + W**. Git waits for you to close it.

Git starts working through the list. At `reword` it opens the editor again with the old message `wip`. Replace it with:

```text
Add footer
```

Save and close again. Git finishes:

```text
Successfully rebased and updated refs/heads/add-footer.
```

```bash
git log --oneline
```

```text
03c39da (HEAD -> add-footer) Add footer
15b7505 (main) Add about page
5dcd98d Add home page
```

Your hash will differ. The four commits became one.

**squash instead of fixup:** `squash` keeps every message. Git opens the editor once at the end with all four messages stacked. Delete what you do not want and write the one subject you do. Use `squash` when the old messages hold something worth keeping.

## If you get lost

- **Wrong list, or you want to start over:** delete every line of the todo and save, or run `git rebase --abort` while the rebase is running. The branch goes back as it was.
- **After it finished and you hate the result:** `git reset --hard ORIG_HEAD` puts the branch back. See "Rewriting history safely".
- **Same files, any route:** `git reset --soft HEAD~4` followed by `git commit -m "Add footer"` gives the same result without an editor. `--soft` moves the branch back and keeps all your changes staged.

## Common mistakes

- **Putting `fixup` on the top line.** Git says "cannot 'fixup' without a previous commit". The rebase stops and stays open. Run `git rebase --edit-todo`, make the top line `pick` or `reword`, then `git rebase --continue`. Or run `git rebase --abort`.
- **Counting `HEAD~N` wrong.** Use `git log --oneline` first. Count the commits you want to melt.
- **Squashing commits that were already pushed.** The remote copy still has the four old commits, and a plain `git push` is rejected. See "Rewriting history safely".
- **Leaving the message as `wip`.** The whole point is a clean message. Use `reword`, or edit the squash message.
- **Closing the editor without saving.** Git reads the file when the editor exits. Save first.

Press `n` and do the exercise.
