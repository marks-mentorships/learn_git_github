# git revert: undo a commit safely

## A bad commit in the middle

Someone changed the button color to red. Since then, two good commits landed on top of it.

```bash
git log --oneline
```

```
67a65f1 Add contact link
9cc8b77 Add footer
b3a398b Change button color to red
9977ef5 Add order page
```

You want the red change gone. You want the footer and the contact link to stay. `git reset` cannot do that: it would drop every commit after the target.

![Two rows. git reset --hard 9977ef5 leaves only Add order page: the footer and the contact link are lost too. git revert b3a398b keeps all four commits and adds a fifth that undoes the red change.](../../images/stage3/revert_commit/03_reset_vs_revert.png)

## Undo one commit: `git revert <hash>`

```bash
git revert b3a398b
```

- `git revert` creates a **new commit** that does the opposite of the one you name.
- `b3a398b` is the hash of the commit to undo. Copy it from `git log --oneline`.
- Git opens your editor with the message `Revert "Change button color to red"`. Save and close it. In nano: **Ctrl + O**, **Enter**, **Ctrl + X**.

To skip the editor, add `--no-edit`:

```bash
git revert --no-edit b3a398b
```

```
[main c999a3a] Revert "Change button color to red"
 1 file changed, 1 insertion(+), 1 deletion(-)
```

Your hash will differ. Now the history is:

```
c999a3a Revert "Change button color to red"
67a65f1 Add contact link
9cc8b77 Add footer
b3a398b Change button color to red
9977ef5 Add order page
```

![Five commits in a row. The last one, c999a3a Revert "Change button color to red", is highlighted and main points to it. A curved blue arrow labelled undoes goes back to b3a398b. The bad commit stays in the history.](../../images/stage3/revert_commit/01_revert_adds.png)

The old commit stays. The new one cancels its change.

![Three cards of button.css. After 9977ef5: color blue. After b3a398b: color red. After the revert c999a3a: color blue again.](../../images/stage3/revert_commit/02_file_content.png)

## Why revert is safe on shared history

`revert` only adds a commit. It never changes or removes an old one. So you can push it, and teammates get it with a normal `git pull`. `reset` and `--amend` rewrite history and break other people's copies.

Rule of thumb: **if the commit is already pushed, revert it.**

## If Git reports a conflict

If a later commit changed the same lines, Git stops and marks the file. Stage 5 teaches how to resolve conflicts. After you fix the file, run `git add <file>` and `git revert --continue`. To give up, run `git revert --abort`.

## Common mistakes

- **Reverting the wrong hash.** Check `git show <hash>` first. It prints the change you are about to undo.
- **Expecting the old commit to disappear.** It stays. Only the new revert commit cancels it.
- **Using `git revert HEAD` when you meant to remove the commit.** That adds a second commit. Use `reset` if the commit is local and you want it gone.
- **Reverting a revert by accident.** If you revert the revert commit, the bad change comes back.

Press `n` and do the exercise.
