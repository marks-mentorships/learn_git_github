# Tags and releases on GitHub

In Stage 9 you made a **tag**: a name stuck on one commit, such as `v1.0.0`. It lived on your laptop. Now you will send it to GitHub and turn it into a **release**.

![Three commits in a row, with a tag box v1.0.0 pointing at the newest one. A blue arrow labelled built on leads to a highlighted Release v1.0.0 card with a What's Changed list and source code downloads.](../../images/stage11/releases/01_tag_vs_release.png)

- A **tag** is a name on one commit. It is part of the Git history.
- A **release** is a page on github.com built on a tag. It has a title, notes about what changed, and files to download.

A release needs a tag, but a tag does not need a release. People use releases to say "this version is ready to use".

## Make an annotated tag

```bash
git tag -a v1.0.0 -m "First release"
```

- `-a` makes an **annotated** tag. It stores who tagged, when, and your message.
- `-m` is the message.

Check what you made:

```bash
git cat-file -t v1.0.0
```

```
tag
```

`tag` means annotated. A plain `git tag v1.0.0` makes a **lightweight** tag and prints `commit`. Releases should use annotated tags.

## Send the tag to GitHub

A normal `git push` never sends tags. Push the tag by name:

```bash
git push origin v1.0.0
```

```
 * [new tag]         v1.0.0 -> v1.0.0
```

`git push origin --tags` sends every tag you have. It is faster to type, and it also sends tags you forgot about. Prefer the name.

## Create the release

```bash
gh release create v1.0.0 --title "v1.0.0" --generate-notes --verify-tag
```

- `v1.0.0` is the tag the release is built on.
- `--title "v1.0.0"` is the heading on the page.
- `--generate-notes` asks GitHub to write the notes. It lists the pull requests merged since the last release, with their authors. Pushes that did not go through a pull request do not appear.
- `--verify-tag` stops if the tag is not on GitHub yet. Without it, `gh` makes a plain tag for you on the newest commit. That is a lightweight tag you did not choose.

`gh` prints the address of the new page:

```
https://github.com/your-name/git-learn-practice/releases/tag/v1.0.0
```

Open it with `gh release view v1.0.0 --web`. Every release also gets **Source code** downloads (zip and tar.gz). GitHub builds them from the tag.

![Three boxes left to right. Step 1, tag: git tag -a v1.0.0 -m "First release", on your laptop. Step 2, push the tag: git push origin v1.0.0, now GitHub has it. Step 3, release: gh release create v1.0.0 with title and generate-notes, the page on github.com, highlighted.](../../images/stage11/releases/03_three_steps.png)

## Version numbers

Most projects number versions as **MAJOR.MINOR.PATCH**. This is called **semantic versioning**.

![The version 1.4.2 split into three parts, with the first digit highlighted. Under it: MAJOR breaks old users, example 1.4.2 to 2.0.0. MINOR is a new feature where the old still works, example 1.4.2 to 1.5.0. PATCH is a bug fix only, example 1.4.2 to 1.4.3.](../../images/stage11/releases/02_semver.png)

- **PATCH** goes up for a bug fix. `1.4.2` becomes `1.4.3`.
- **MINOR** goes up for a new feature that does not break anything. `1.4.2` becomes `1.5.0`. PATCH goes back to 0.
- **MAJOR** goes up for a change that can break people who use your project. `1.4.2` becomes `2.0.0`.

Your first release is `v1.0.0`. The `v` is part of the tag name, by habit. It is not part of the number.

## Common mistakes

- **Lightweight tag by mistake.** `git tag v1.0.0` without `-a` prints `commit` from `git cat-file -t`. Delete it with `git tag -d v1.0.0` and make it again with `-a`.
- **Forgot to push the tag.** The release page then has no tag to point at, or `--verify-tag` stops you. Run `git push origin v1.0.0`.
- **`fatal: tag 'v1.0.0' already exists`.** You made it already. Check with `git tag -l`. To redo it, delete it with `git tag -d v1.0.0` first.
- **Tagging the wrong commit.** A tag sits on the commit you have checked out. Run `git switch main` and `git pull` first.
- **`release not found` when you view it.** Check the spelling of the tag. It is case sensitive: `v1.0.0`, not `V1.0.0`.

Press `n` and do the exercise.
