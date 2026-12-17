# Writing good commit messages

A commit message is a note to your future self and your team. In six months you will read it to answer one question: why did this change?

## Good and bad history

Both histories below are for the same project.

![Two lists of commits. On the left: stuff, fix, asdf, more changes, final FINAL v2. On the right, highlighted: Add invoice page, Fix tax rounding on invoices, Add PDF download button, Remove unused logo file, Update README setup steps.](../../images/stage1/commit_messages/02_good_bad.png)

`git log --oneline` shows only the subject line, so the subject has to carry the meaning. "fix" does not say what was fixed. "Fix tax rounding on invoices" does.

## Anatomy of a message

```
Fix tax rounding on invoices

Totals were rounded per item, so an invoice of 3 items
could be off by one cent. Round once, on the invoice total.
```

- **Subject**: one short line, about 50 characters. It says what the commit does.
- **Blank line**: required. Git uses it to tell the subject from the body.
- **Body** (optional): says why you made the change, and anything a reader should know. Wrap lines at about 72 characters.

![A commit message box with the subject Fix tax rounding on invoices highlighted, then a blank line, then a body of three short lines, with labels for subject, empty line and body.](../../images/stage1/commit_messages/01_anatomy.png)

## Rules for the subject

- Use the **imperative mood**, as if giving an order: `Add`, `Fix`, `Remove`, `Update`. A test: the subject should finish the sentence "If applied, this commit will ...".
- Start with a capital letter. No full stop at the end.
- Say what changed, not how you feel. `Add contact page`, not `Added some stuff to the website`.
- One commit, one idea. If the subject needs "and", you may have two commits.

## Writing the body

The diff already shows what changed. The body is for what the diff cannot show: why you did it, what you tried first, what to watch for. A short subject is enough for small changes. Add a body when someone might ask "why?".

## Use the editor for longer messages

`git commit -m "..."` is fine for a subject. For a body, run `git commit` with no `-m`. Git opens the editor you chose in the ready check.

![The command git commit with an arrow to a nano window containing the subject Add contact page, a body, and grey comment lines. Beside it the three steps: type the message, Ctrl + O then Enter to save, Ctrl + X to close.](../../images/stage1/commit_messages/03_editor.png)

- **nano:** type the message, press **Ctrl + O** then **Enter** to save, then **Ctrl + X** to exit.
- **VS Code:** type the message, save the tab (**Cmd + S** on a Mac, **Ctrl + S** on Windows), then close the tab. Git waits for the tab to close.

Lines that start with `#` are comments. Git ignores them. If the message is empty, Git cancels the commit.

You can also give two `-m` flags. The first is the subject and the second is the body:

```bash
git commit -m "Fix tax rounding on invoices" -m "Round once, on the invoice total."
```

## Conventional Commits

Some teams start every subject with a type word and a colon: `feat: add invoice page`, `fix: round tax once, on the total`, `docs: update README setup steps`. This style is called **Conventional Commits**. Tools can read it to build change logs. It is optional. Follow the style your team already uses, and do not mix styles in one repo.

![A list of four conventional commit subjects with the type words feat, fix, docs and chore highlighted in a column, each followed by a short subject.](../../images/stage1/commit_messages/04_conventional.png)

## Common mistakes

- **Vague subjects** such as `update`, `fix`, `changes`, `wip`. Say what.
- **Subjects over 72 characters.** `git log --oneline` prints the whole subject, but GitHub cuts long ones off at around 72 characters. Move the detail into the body.
- **No blank line** between subject and body. Git then treats the whole thing as the subject.
- **Past tense or feelings**: `Fixed the bug!!!`. Use `Fix tax rounding on invoices`.
- **Closing the editor without saving.** Git sees an empty message and aborts. Run `git commit` again.

Press `n` to move on.
