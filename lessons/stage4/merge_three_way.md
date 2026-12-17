# Merge commits

## When both branches moved

In the last page, only the branch had new commits. Real teams are busier. While `add-search` was being built, someone also added a contact page to `main`. Now both lines have commits the other lacks.

![A fork. 15b7505 is the parent of bb23581 on main and of 5d904fe, then b9964cd, on add-search. After the merge, a new commit 5430c9d on main has two arrows: one to bb23581 and one to b9964cd.](../../images/stage4/merge_three_way/01_two_parents.png)

`main` cannot slide forward: it has its own commit. So Git makes a new commit whose job is to join the two lines. This is a **merge commit**. It has **two parents**: the tip of `main` and the tip of `add-search`.

## Run the merge

Stand on `main`, then merge:

```bash
git switch main
git merge add-search
```

Git opens your editor (`nano`, from the setup in Stage 0) with a ready message:

```
Merge branch 'add-search'
# Please enter a commit message to explain why this merge is necessary,
# especially if it merges an updated upstream into a topic branch.
#
# Lines starting with '#' will be ignored, and an
# empty message aborts the commit.
```

The first line is a good message. Keep it, or change it.

- **Save:** press **Ctrl + O**, then **Enter**.
- **Exit:** press **Ctrl + X**.

This works the same on Mac and WSL. If your editor is VS Code (`code --wait`), save the tab and close it.

![The nano editor showing the merge message, with notes: keep or change the first line, Ctrl+O then Enter to save, Ctrl+X to exit, or skip the editor with git merge add-search --no-edit.](../../images/stage4/merge_three_way/03_editor_screen.png)

To skip the editor and accept the ready message, add `--no-edit`:

```bash
git merge add-search --no-edit
```

Either way, Git prints:

```
Merge made by the 'ort' strategy.
 search.css  | 1 +
 search.html | 2 ++
 2 files changed, 3 insertions(+)
 create mode 100644 search.css
 create mode 100644 search.html
```

`ort` is just the name of Git's default merge method.

Why did this go smoothly? The two branches changed **different files**. Git can combine them without help. When both change the same lines, you get a conflict. That is Stage 5.

## See the result

```bash
git log --oneline --graph
```

```
*   5430c9d (HEAD -> main) Merge branch 'add-search'
|\
| * b9964cd (add-search) Add search styles
| * 5d904fe Add search page
* | bb23581 Add contact page
|/
* 15b7505 Add about page
* 5dcd98d Add home page
```

Read it from the top:

- `*` is a commit. The top one is the merge commit.
- `|\` is where the line **forks** into two: the merge commit's two parents.
- The left column is `main`. The right column is `add-search`.
- `|/` is where the two lines **start from** the same commit.

![The git log graph with the merge commit on top, a fork opening at the backslash and closing at the slash, and labels for main work and add-search work.](../../images/stage4/merge_three_way/02_log_graph_map.png)

Check the parents yourself:

```bash
git log -1 --format=%p
```

```
bb23581 b9964cd
```

Two hashes: two parents.

Now `main` has both sets of files:

```bash
ls
```

```
about.html  contact.html  index.html  search.css  search.html
```

![The files of main before the merge (index, about, contact), the files of add-search (search.html, search.css), and main after the merge holding all five.](../../images/stage4/merge_three_way/04_both_in_main.png)

## Common mistakes

- **Closing the editor with an empty message.** Git aborts the commit. The merge is half done. Run `git merge --continue`, or give up with `git merge --abort`.
- **Merging from the wrong side.** The branch you stand on receives the work. Run `git switch main` first.
- **Panic at the editor.** It is only a text file with a suggested message. Save and exit.
- **Thinking the branch is gone.** `add-search` still exists after the merge. A later page shows how to delete it.

Press `n` and do the exercise.
