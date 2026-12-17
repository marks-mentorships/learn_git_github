# git commit --amend: fix the last commit

## The problem

You just committed. Then you see a typo in the message, or you remember a file you forgot to add. You do not need a second commit for that. You can fix the last one.

```bash
git log --oneline
```

```
ed259b9 Add contcat page
2229895 Add readme
```

## Fix the message

```bash
git commit --amend -m "Add contact page"
```

- `--amend` means "redo the last commit".
- `-m "..."` gives the new message. Without `-m`, Git opens your editor with the old message.

```
[main 4602840] Add contact page
 Date: Mon Jan 5 10:00:00 2026 +0000
 1 file changed, 3 insertions(+)
 create mode 100644 contact.md
```

Your hash will differ from the one shown here. That is normal, and it matters: see below.

## Add a forgotten file

`git status` shows a file that belongs in the last commit but is untracked:

```
Untracked files:
	hours.md
```

Stage it, then amend:

```bash
git add hours.md
git commit --amend --no-edit
```

- `--no-edit` keeps the old message and does not open the editor.
- The new commit holds everything the old one had, plus `hours.md`.

You can change both at once: `git add hours.md` and `git commit --amend -m "Add contact page"`.

![Two panels. Fix the message: git commit --amend -m "Add contact page" changes the subject from Add contcat page to Add contact page. Add the forgotten file: git add hours.md then git commit --amend --no-edit adds hours.md to the last commit.](../../images/stage3/amend_commit/02_two_fixes.png)

## What amend really does

A commit cannot be edited. Amend makes a **new commit** with the fixed content and moves `main` to it. The old commit still exists for a while, but nothing points to it.

![Before: main points to ed259b9, Add contcat page. After git commit --amend: main points to a new commit 4602840, Add contact page, with contact.md and hours.md. The old ed259b9 sits to the side with a dashed outline, and nothing points to it.](../../images/stage3/amend_commit/01_amend_replaces.png)

That is why the hash changed from `ed259b9` to `4602840`.

## Do not amend what you already pushed

Once you push a commit, other people can have it. If you amend it, your copy and the shared copy are two different commits. Git then refuses your next push.

![The first commit 2229895 splits into two. On GitHub the commit is ed259b9 Add contcat page, and Priya has it. On your laptop it is 4602840 Add contact page. The two are different commits, so git push is rejected.](../../images/stage3/amend_commit/03_dont_amend_pushed.png)

Amend only commits that are still local. Stage 8 shows what to do when a push is rejected. If the commit is already shared, use `git revert` later in this stage.

## Common mistakes

- **Forgetting `git add` before `--amend`.** Amend only includes what is staged. An untracked file is left out.
- **Typing `git commit -m "..."` without `--amend`.** That makes a second commit and the typo stays in the first one.
- **Amending an old commit.** `--amend` only touches the newest commit. Stage 8 shows how to rewrite older commits.
- **Stuck in the editor.** If Git opens nano, change the text, press **Ctrl + O**, **Enter**, then **Ctrl + X**. Or avoid the editor with `-m` or `--no-edit`.

Press `n` and do the exercise.
