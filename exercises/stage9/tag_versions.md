# Exercise: Tag two releases

## Goal

A small project has seven commits. Two of them prepare releases. Tag the commit `Release prep 0.9` with a **lightweight** tag `v0.9`, and the commit `Release prep 1.0` with an **annotated** tag `v1.0.0`.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows: **Ctrl + Shift + D**, which duplicates your Ubuntu tab).

```bash
cd ~/learn_git_github/playground/tag_versions
git log --oneline
git tag -l
```

You see seven commits and no tags.

## Steps

**1. Find the two commits.** Note the hash of `Release prep 0.9` and of `Release prep 1.0`.

```bash
git log --oneline
```

**2. Make the lightweight tag.** Replace `HASH09` with the hash of `Release prep 0.9`.

```bash
git tag v0.9 HASH09
```

**3. Make the annotated tag.** Replace `HASH10` with the hash of `Release prep 1.0`.

```bash
git tag -a v1.0.0 -m "Version 1.0.0" HASH10
```

**4. Check them.**

```bash
git tag -l
git show v1.0.0
git cat-file -t v0.9
git cat-file -t v1.0.0
git log --oneline --decorate
```

You should see `commit` for `v0.9` and `tag` for `v1.0.0`. In the log, `(tag: v0.9)` sits on `Release prep 0.9` and `(tag: v1.0.0)` on `Release prep 1.0`.

**5.** Go back to the course window and press `v`.

## What the verifier checks

- `v0.9` is a lightweight tag: `git cat-file -t v0.9` prints `commit`.
- `v0.9` points at the commit `Release prep 0.9`.
- `v1.0.0` is an annotated tag: `git cat-file -t v1.0.0` prints `tag`.
- `v1.0.0` points at the commit `Release prep 1.0`.

## If it fails

| What you see | Fix |
|---|---|
| `fatal: tag 'v0.9' already exists` | Delete it with `git tag -d v0.9` and make it again on the right commit. |
| `cat-file -t v1.0.0` prints `commit` | You left out `-a`. Run `git tag -d v1.0.0` and use `git tag -a v1.0.0 -m "Version 1.0.0" HASH10`. |
| The tag is on `Start 1.1 work` | You did not name a commit, so Git used `HEAD`. Delete the tag and give the hash. |
| Git opens an editor | You left out `-m`. Type a message, save and close. In `nano`, press **Ctrl + O**, **Enter**, then **Ctrl + X**. |
| `fatal: Failed to resolve ... as a valid ref` | The hash has a typo. Copy it from `git log --oneline`. |

## After you pass

Press `x` any time you want a fresh copy of the playground folder. Press `n` to move on.
