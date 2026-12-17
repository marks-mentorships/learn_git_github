# Which undo do I need?

## Ask where the mistake is

You now know five ways to undo something. Pick by **where the mistake is**, not by which command you remember.

![A decision map. The question what do you want to undo leads to five boxes: edits not staged uses git restore file; staged uses git restore --staged file; last commit not pushed uses git commit --amend or git reset; already pushed or shared uses git revert hash, highlighted; lost something uses git reflog, see Stage 9.](../../images/stage3/which_undo/01_decision_map.png)

| Where is the mistake? | Command |
|---|---|
| Edits in a file, not staged | `git restore <file>` |
| Staged, not committed | `git restore --staged <file>` |
| Last commit, not pushed: wrong message or missing file | `git commit --amend` |
| Last commit(s), not pushed: remove them | `git reset` |
| Already pushed or shared | `git revert <hash>` |
| Lost a commit | `git reflog` (Stage 9) |

## Does it rewrite history?

This is the question that keeps you safe. `restore` and `revert` never change commits that exist. `--amend` and `reset` replace them. Replaced commits are fine while only you have them. Once you push, other people have the old ones.

![A table with five commands and whether they rewrite history. restore file: no. restore --staged: no. commit --amend: yes. reset: yes. revert hash: no. The yes rows are highlighted, with the note to use them only on commits you have not pushed.](../../images/stage3/which_undo/04_rewrites_history.png)

## Worked case 1: a typo, not pushed

You committed `Add contcat page` a minute ago and have not pushed. Nobody else has the commit, so replace it:

```bash
git commit --amend -m "Add contact page"
```

![Before: git log shows ed259b9 Add contcat page. An arrow labelled git commit --amend -m "Add contact page" leads to after: 4602840 Add contact page. Nobody else has the old commit, so replacing it hurts no one.](../../images/stage3/which_undo/02_case_typo.png)

## Worked case 2: already pushed

`Change button color to red` went to GitHub. Priya pulled it. Do not rewrite. Add a commit that cancels it:

```bash
git revert b3a398b
git push
```

Priya runs a normal `git pull` and gets the fix.

![Three boxes: your laptop, GitHub and Priya's laptop. You run git revert b3a398b and git push. GitHub then holds the new commit c999a3a Revert, and Priya gets it with git pull. Nobody throws history away.](../../images/stage3/which_undo/03_case_pushed.png)

## When in doubt

1. Run `git status`. It says what state you are in and prints a hint.
2. Ask whether anyone else has the bad commit. If it is already shared (pushed to GitHub, Stage 6), use `revert`. If only you have it, `--amend` or `reset` is fine.
3. Before any `--hard`, make sure nothing uncommitted is worth keeping.

## Common mistakes

- **Reaching for `reset --hard` first.** It is the only one here that destroys uncommitted work. Try `restore` or `revert` if they fit.
- **Amending or resetting after a push.** Use `revert`.
- **Forgetting the reflog exists.** A commit you "lost" is often still listed there.

Press `n` to move on.
