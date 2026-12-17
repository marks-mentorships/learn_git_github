# Exercise: Squash four commits into one

## Goal

`add-footer` has four messy commits: "wip", "wip 2", "fix typo" and "really done". Turn them into one commit called **Add footer**. The files at the tip must not change.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab). Go to the exercise folder:

```bash
cd ~/learn_git_github/playground/squash_commits
```

Press `x` in the course window any time to get a fresh copy of this folder. The setup also made a tag `before-squash` on the old tip. The verifier compares your result with it. Do not delete it.

## Steps

**1. Look at the log.** Four commits sit on top of `Add about page`.

```bash
git log --oneline
```

```text
1cf16ea (HEAD -> add-footer, tag: before-squash) really done
4bdc5f5 fix typo
1886810 wip 2
1c63d8b wip
15b7505 (main) Add about page
5dcd98d Add home page
```

**2. Open the interactive rebase** for the last 4 commits.

```bash
git rebase -i HEAD~4
```

**3. Edit the todo list.** Change the first word of each line, so it reads:

```text
reword 1c63d8b wip
fixup 1886810 wip 2
fixup 4bdc5f5 fix typo
fixup 1cf16ea really done
```

Leave the hashes and the rest of each line alone. Save and close.

- **nano:** **Ctrl + O**, **Enter**, **Ctrl + X**.
- **VS Code:** save the file, then close its tab.

**4. Write the new message.** Git opens the editor again with `wip`. Replace it with `Add footer`, then save and close the same way.

**5. Check.** One commit, with your message, on top of `Add about page`.

```bash
git log --oneline
```

**6. Prove the files did not change.** The next command prints nothing.

```bash
git diff --name-only before-squash add-footer
```

**7.** Go back to the course window and press `v`.

## What the verifier checks

- `add-footer` has exactly one commit that `main` lacks.
- That commit's subject is exactly `Add footer`.
- The files on `add-footer` are the same as at the tag `before-squash`.
- The tag `before-squash` still exists.

## If it fails

| What you see | Fix |
|--------------|-----|
| You are stuck in nano | **Ctrl + O**, **Enter**, **Ctrl + X**. |
| `cannot 'fixup' without a previous commit`, and `git status` says "interactive rebase in progress" | The top line was `fixup` or `squash` (for example, you put `fixup` on every line). The rebase stopped and is still open. Run `git rebase --edit-todo`, change the top line to `reword` or `pick` (it has no earlier commit to fold into), save, then run `git rebase --continue`. Or run `git rebase --abort` to start over. |
| Rebase stopped with a conflict | Run `git rebase --abort`, press `x`, and start again. Do not reorder the lines. |
| The subject is still `wip` | Run `git commit --amend -m "Add footer"`. |
| The verifier says the files differ | Press `x` and start again. Squash must not change files. |
| `fatal: not a git repository` | You are in the wrong folder. Run the `cd` command from "Before you start". |

## After you pass

Press `n` to move on.
