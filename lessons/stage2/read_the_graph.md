# Reading the history graph

## One command, the whole picture

```bash
git log --oneline --graph --all
```

- `--oneline` prints one line per commit.
- `--graph` draws the lines between commits with `*`, `|`, `\` and `/`.
- `--all` includes every branch, not only the one you are on.

Try it now in the exercise folder from the first lesson:

```bash
cd ~/learn_git_github/playground/log_search
git log --oneline --graph --all
```

```
* b981a08 (HEAD -> main) Raise coffee price
* e078742 Fix typo in README
* a90277a Add tea to price list
* 9039ae7 Skip tax on bread
...
```

On a terminal Git adds the names in brackets by itself. If you do not see them, add `--decorate`.

## A history is a chain

Every commit remembers its **parent**, the commit that came right before it. Git follows these links backwards, from the newest commit to the first one. That is why `git log` lists the newest commit on top.

In drawings, the oldest commit sits on the left and the newest on the right. In the terminal it is the other way: newest at the top.

![Three commits in a row, cc53d19 Add README, 2d5c593 Add price list and 8f4507d Add tax calculation, with arrows labelled parent pointing from each commit back to the one before. A highlighted label HEAD -> main sits above the newest commit.](../../images/stage2/read_the_graph/01_straight_line.png)

## Hashes are snapshots, names are labels

- A **hash** such as `8f4507d` names one **snapshot** of the whole project at one moment. It never changes. If anything in the snapshot were different, the hash would be different.
- A **branch** is a label stuck on a commit. When you make a new commit, Git moves the label forward to it. `main` is a branch.
- A **tag** is a label that stays where you put it. People use tags for releases, like `v1.0`.
- **`HEAD`** marks where you are now. `HEAD -> main` means you are on the branch `main`.

Many labels can sit on one commit. The commit does not care.

![The commit 8f4507d with three labels pointing at it: HEAD -> main (highlighted), tag: v1.0 and fix-tax. A note says a branch label moves when you commit and a tag label stays where you put it.](../../images/stage2/read_the_graph/02_labels_are_notes.png)

You make branches in Stage 4. For now, only learn to read them.

## Read a graph with branches and a merge

Here is a bigger history. A teammate worked on `fix-tax` while `main` got a new commit. Then the two were joined.

```
* 6ec465f (add-tea) Add tea
*   6e902b8 (HEAD -> main) Merge branch 'fix-tax'
|\
| * b651ec8 (fix-tax) Skip tax on bread
| * d815018 Round tax
* | 359af67 Add coffee
|/
* 8f4507d (tag: v1.0) Add tax calculation
* 2d5c593 Add price list
* cc53d19 Add README
```

Read it from the bottom up, because that is the order things happened:

1. Three commits on one line: README, price list, tax calculation. The tax commit has the tag `v1.0`.
2. Above `8f4507d` the line forks, drawn as `|/`. Two lines of work go on side by side: `main` gets `Add coffee`, and `fix-tax` gets two commits in the second column.
3. At `|\` the two lines join in the **merge commit** `6e902b8`. Its message is `Merge branch 'fix-tax'`.
4. `add-tea` is a separate label on `6ec465f`, one commit newer than `main`. You are on `main`, so `HEAD` sits there.

![A commit graph from left to right: cc53d19, 2d5c593, 8f4507d, 359af67, a merge commit 6e902b8 highlighted, and 6ec465f. A second row holds d815018 and b651ec8, joined back to 8f4507d, with a label fix-tax. Arrows from the merge commit point to two parents, labelled first parent and second parent. Labels: tag v1.0, HEAD -> main, add-tea.](../../images/stage2/read_the_graph/03_merge_graph.png)

## A merge commit has two parents

An ordinary commit has one parent. A merge commit has two, one for each line of work it joined. You can see them:

```bash
git log -1 --format="%h parents: %p"
```

```
6e902b8 parents: 359af67 b651ec8
```

The first parent is the line you were on (`main`). The second is the line you merged in (`fix-tax`).

## Text and drawing side by side

This is the same graph as above, with the `*` and `|` characters drawn as circles and lines.

![The text graph redrawn vertically: eight commits with a second column for the fix-tax branch. The merge line is highlighted. Notes on the right: newest commit on top, merge where two lines join, second column is the fix-tax line of work, tags show as (tag: ...), oldest commit at the bottom.](../../images/stage2/read_the_graph/04_text_graph.png)

## Common mistakes

- **Reading the graph from the top as if it were the story.** The top is the newest commit. The story starts at the bottom.
- **Thinking a branch is a copy of the project.** A branch is only a label on one commit.
- **Forgetting `--all`.** Without it you see only the history that leads to the branch you are on.
- **Thinking a hash is the name of a branch.** Hashes name snapshots. Branches and tags are names that point at them.
- **Stuck in the pager.** Press `q`.

Press `n` to move on.
