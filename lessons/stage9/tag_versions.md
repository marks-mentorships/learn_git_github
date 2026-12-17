# Tags: name a version

## A tag is a fixed name

A branch name moves every time you commit. A **tag** never moves. It marks one commit for good, so people can say "version 1.0" and mean the same code forever. Teams tag releases.

```bash
git log --oneline
```

```
0f9ae69 Start 1.1 work
dbadfc7 Release prep 1.0
1f78e10 Add export
aa3f522 Add search
5852261 Release prep 0.9
8a66ff9 Add login
e83164a Add app skeleton
```

![Six commits in a row. Tag v0.9 points at 5852261 Release prep 0.9 and tag v1.0.0 points at dbadfc7 Release prep 1.0, both highlighted. The branch main points at the newest commit, 0f9ae69. The tags stay put while main moves on.](../../images/stage9/tag_versions/01_tags_on_commits.png)

## Two kinds of tag

**Lightweight tag.** Just a name on a commit:

```bash
git tag v0.9 5852261
```

- `git tag` creates a tag.
- `v0.9` is the name.
- `5852261` is the commit to mark. Leave it out and Git tags the commit you are on (`HEAD`).

**Annotated tag.** A tag with its own record: who made it, when, and a message:

```bash
git tag -a v1.0.0 -m "Version 1.0.0" dbadfc7
```

- `-a` makes it annotated.
- `-m "..."` is the message. Without `-m`, Git opens your editor.

Use annotated tags for releases. GitHub releases (Stage 11) are built on them. Use lightweight tags for private bookmarks.

![Two boxes. Lightweight: the name v0.9 points at commit 5852261 Release prep 0.9. It is just a name on a commit, and cat-file -t prints commit. Annotated: a tag object holding tag v1.0.0, Sam Lee, 2026-01-05 and the message Version 1.0.0 points at commit dbadfc7. cat-file -t prints tag.](../../images/stage9/tag_versions/02_light_vs_annotated.png)

## List and inspect tags

```bash
git tag -l
```

```
v0.9
v1.0.0
```

Pattern: `git tag -l "v1.*"`. Show what a tag points at:

```bash
git show v1.0.0
```

```
tag v1.0.0
Tagger: Sam Lee <sam@example.com>
Date:   Thu Dec 17 14:00:45 2026 +0700

Version 1.0.0

commit dbadfc7eb3112cac210d6a41f449969d2b3df0f5
Author: Sam Lee <sam@example.com>
Date:   Mon Jan 5 10:06:00 2026 +0000

    Release prep 1.0
...
```

An annotated tag shows its own header first. `Tagger` and `Date` are your name and the moment you made the tag. For a lightweight tag, `git show v0.9` goes straight to the commit.

To see which kind a tag is:

```bash
git cat-file -t v0.9
git cat-file -t v1.0.0
```

```
commit
tag
```

`git log --oneline --decorate` also shows `(tag: v1.0.0)` next to commits. `git tag -n` prints each tag's message.

## Use a tag

A tag works wherever a hash works:

```bash
git log -1 --format=%s v1.0.0
git switch --detach v0.9
```

The second command puts `HEAD` on that release, a detached HEAD. Get back with `git switch main`.

## Tags are not pushed by default

`git push` sends commits and branches. It does **not** send tags. Your teammates cannot see `v1.0.0` until you push it by name:

```bash
git push origin v1.0.0
```

Stage 11 does this with the practice repo and makes a GitHub release. To remove a tag you made by mistake, use `git tag -d v0.9`.

![Your laptop holds main, v0.9 and v1.0.0. GitHub holds main only, with a highlighted note no tags here. git push sends the commits. git push origin v1.0.0, in blue, is how a tag travels. Stage 11 pushes tags.](../../images/stage9/tag_versions/03_not_pushed.png)

## Common mistakes

- **Tagging the wrong commit.** With no hash, the tag goes on `HEAD`. Run `git log --oneline` first, and name the commit.
- **Expecting `git push` to send tags.** Push each one by name.
- **Using a lightweight tag for a release.** It has no date, author or message. Add `-a` and `-m`.
- **Reusing a tag name.** Git refuses with `already exists`. Pick a new version, or delete the old tag if nobody has it yet.

Press `n` and do the exercise.
