# Exercise: Publish release v1.0.0

## Goal

Tag the current `main` of `git-learn-practice` as `v1.0.0` with an annotated tag, push the tag, and create a GitHub release from it.

## Before you start

Open a **second terminal tab** (Mac: **Cmd + T**, Windows Terminal: **Ctrl + Shift + D**, which duplicates your Ubuntu tab). This exercise uses your practice repo, not the playground:

```bash
cd ~/git-learn-practice
```

There is no seeded folder, so `x` has nothing to reset.

## Steps

**1. Start from an up-to-date `main`.**

```bash
git switch main
git pull
```

**2. Make an annotated tag.**

```bash
git tag -a v1.0.0 -m "First release"
```

**3. Confirm it is annotated.** The answer must be `tag`, not `commit`.

```bash
git cat-file -t v1.0.0
```

**4. Push the tag.**

```bash
git push origin v1.0.0
```

**5. Create the release.**

```bash
gh release create v1.0.0 --title "v1.0.0" --generate-notes --verify-tag
```

`gh` prints the address of the release page.

**6. Look at it.**

```bash
gh release view v1.0.0 --web
```

This opens your browser on the release page. If nothing opens, copy the address from step 5.

**7.** Go back to the course window and press `v`.

## What the verifier checks

- In `~/git-learn-practice`, `v1.0.0` is an annotated tag.
- GitHub has the annotated tag `v1.0.0` for `git-learn-practice`, so you pushed it.
- A release named by the tag `v1.0.0` exists in your `git-learn-practice` repo.
- The release is published, not a draft.

## If it fails

| What you see | Fix |
|--------------|-----|
| `fatal: tag 'v1.0.0' already exists` | The tag is there already. Check it with `git cat-file -t v1.0.0`. If it says `commit`, delete it with `git tag -d v1.0.0` and redo step 2. |
| Step 3 prints `commit` | You made a lightweight tag. Run `git tag -d v1.0.0`, then step 2 again with `-a`. |
| Step 5 says the tag does not exist | You skipped step 4. Run `git push origin v1.0.0`, then step 5. |
| `a release with the same tag name already exists` | The release is done. Run `gh release view v1.0.0` to see it, then press `v`. |
| `git push` of the tag is rejected | A tag named `v1.0.0` is already on GitHub. Run `git push origin --delete v1.0.0`, then push again. |
| The verifier says `Create the release: gh release create v1.0.0 ...` | GitHub has no release for `v1.0.0` yet. Do step 5. If you did, run `gh release view v1.0.0` and check you are in the right repo: `gh repo view --json name --jq .name` must print `git-learn-practice`. |
| The verifier says `The release is still a draft.` | Open the release on github.com and press **Publish release**. Or run `gh release delete v1.0.0` and do step 5 again. |
| The verifier says `Push the annotated tag to GitHub: git push origin v1.0.0.` | Do step 4. If it printed `Everything up-to-date`, check step 3 says `tag`. |
| The verifier says `Make an annotated tag: ...` | The tag is missing or plain. Run `git tag -d v1.0.0` if it is plain, then step 2 again. |

## After you pass

Press `n` to move on.
