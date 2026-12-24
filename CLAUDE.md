# learn_git_github: authoring guide

An interactive, rustlings-style CLI course for Git and GitHub (`git-learn`). It runs on **Mac** (zsh) and on **Windows through WSL** (Ubuntu, bash). Learners have finished [learn_terminal](https://github.com/marks-mentorships/learn_terminal). That course already covers `cd`/`ls`, `git config user.name/email`, SSH keys and `gh auth login`, so do not teach those again; link back when needed.

The CLI comes from the shared engine, [learn_engine](https://github.com/marks-mentorships/learn_engine), a git dependency pinned to a tag. This repo holds only the content, its own verifier (`verifier/shell.py`) and the settings in `cli/main.py`. Words are defined in [GLOSSARY.md](GLOSSARY.md). The course clone lives at `~/learn_git_github`. Learners do exercises in a second terminal tab inside `playground/<id>/`.

## The engine

Lessons, keys, quizzes, progress, `reset`, `lint`, `doctor` and `certificate` live in learn_engine, so fix or change them there, not here. `run()` in `cli/main.py` passes this course's settings; the engine README explains each one. `requires:` at the top of `curriculum.yaml` is what `doctor` checks.

To move to a new engine version:

1. Change the tag in `pyproject.toml`: `learn-engine @ git+https://github.com/marks-mentorships/learn_engine@v0.1.2`.
2. Run `uv lock` and `uv sync`.
3. Run `uv run pytest` and `uv run git-learn lint`.
4. Commit `pyproject.toml` and `uv.lock` together.

## Files for one item

| What | Path |
|---|---|
| Lesson page | `lessons/stageN/<id>.md` (every item has one) |
| Exercise page | `exercises/stageN/<id>.md` (exercises only) |
| Hints | `hints/stageN/<id>.md`: exactly 3 `## Hint N` sections. Hint 3 gives the commands. |
| Seed | `seed/<id>/`: starting files plus an optional `setup.sh` that builds the git history |
| Reference solution | `tests/solutions/<id>.sh` (local exercises only) |
| Check rules | `shell_checks.rules` on the item in `curriculum.yaml` |
| Quiz | `quiz/stageN.yaml`, attached to the stage's last item |
| Drawings | `drawings/src/stageN/<id>/NN_name.js`, rendered to `images/stageN/<id>/NN_name.png` |

After writing Markdown, build the HTML: `uv run python build_lessons.py lessons/stageN/<id>.md exercises/stageN/<id>.md`. Never edit `.html` by hand.

## Writing style

Read the reference pages first and match them: `../learn_terminal/lessons/stage7/git_config.md`, `../learn_terminal/exercises/stage7/git_config.md`, `../learn_terminal/hints/stage7/git_config.md`.

- Short, plain sentences. Active voice. One idea per sentence. Bold the term the first time you define it.
- Show the command, then say what each part does in a short list.
- Show real output in code blocks. Learners compare what they see with what you show.
- Use a consistent cast in examples and seeds: **Sam Lee** (the learner's teammate, default author), **Priya Shah**, **Diego Alvarez**, **Mei Chen**. Use `example.com` emails.
- Where Mac and WSL differ, write both, as `**Mac:** ...` and `**WSL:** ...` lines. Common cases: the new-tab key (Mac **Cmd + T**; Windows Terminal **Ctrl + Shift + D**, which duplicates the current Ubuntu tab, because Ctrl + Shift + T opens the default profile, which may be PowerShell), opening a browser (`open` or `explorer.exe`; `gh browse` works on both), the clipboard (`pbcopy` or `clip.exe`), and the editor.
- No filler words, no hype, and no em dashes.

**Lesson page:** `# Title`, short sections with `##` headings, 3 or 4 drawings placed next to the text they explain, a `## Common mistakes` list, and the last line `Press \`n\` and do the exercise.` (exercises) or `Press \`n\` to move on.` (lesson-only items).

Say **working tree** (git's own term), never "working folder".

**Exercise page:** `# Exercise: ...`, then `## Goal`, `## Before you start` (open a second tab, `cd ~/learn_git_github/playground/<id>`), `## Steps` (numbered, bold step titles, one command block each, last step "Go back to the course window and press `v`."), `## What the verifier checks` (a bullet per rule, in plain words), `## If it fails` (a table: What you see | Fix), and `## After you pass`. Tell learners `x` gives a fresh copy of the playground folder.

## Course-wide conventions

`ready_check` (Stage 0) makes every learner set these, so later stages can rely on them:

- git 2.34 or newer (`git switch`, `git restore`, `-b` on `git init`).
- `user.name`, `user.email` (from learn_terminal), and `core.editor` (`nano`, or `code --wait` if VS Code's `code` command works).
- `init.defaultBranch main`.
- `pull.rebase false`. A plain `git pull` on diverged branches merges. Stage 8 teaches `git pull --rebase` as the other choice.
- `gh auth status` shows them logged in.

Branch names are lowercase with dashes (`add-about`, `fix-tax`). The default branch is always `main`.

## Seeds and setup.sh

A committed seed cannot contain a nested `.git`. So `seed/<id>/setup.sh` builds the repo when the exercise is seeded. The CLI copies `seed/<id>/` to `playground/<id>/`, runs `bash setup.sh` there, then deletes `setup.sh`.

The CLI runs it with a fixed environment (`SEED_ENV` in `cli/main.py`): author and committer **Sam Lee <sam@example.com>**, date `2026-01-05T10:00:00+0000`, the learner's own git config hidden. Histories and hashes are the same on every machine.

- Start with `git init -q -b main`.
- Another author for one commit: `GIT_AUTHOR_NAME="Priya Shah" GIT_AUTHOR_EMAIL="priya@example.com" git commit -qm "..."`.
- Commits that must appear in a certain order in `git log`: give each a later `GIT_AUTHOR_DATE` and `GIT_COMMITTER_DATE`.
- Everything stays inside the folder: bare remotes (`git init -q --bare remote.git`), extra clones, and worktree targets all live in `playground/<id>/`. Then `x` resets everything.
- Never commit a `.gitignore`, `node_modules/`, `build/`, `*.pyc`, `.venv/` or other ignored names inside `seed/`. The course repo's own `.gitignore` would hide or ignore them. Let `setup.sh` write those files.
- An exercise with no history (`git_init`) still needs a `seed/<id>/` folder with its starting files, so the playground folder exists.

**Portability.** `setup.sh` and solution scripts must run on Mac (bash 3.2, BSD tools) and on WSL (GNU tools). Write files with `printf` and heredocs. Do not use `sed -i`, `date`, `stat`, `readlink -f`, `mapfile`, `${var,,}` or other bash-4 features.

## Reference solutions

`tests/solutions/<id>.sh` runs with the current directory set to the seeded `playground/<id>/`. `$ANSWERS` is the answers folder, so an answer goes to `"$ANSWERS/<id>.txt"`. It may reach the end state by any route. A squash solution can use `git reset --soft HEAD~4 && git commit -qm "..."` and needs no editor.

`tests/test_engine_smoke.py` seeds each local exercise into a temp course root (itself a git repo, like a real clone) and checks three things: the checks fail on the fresh seed, the solution exits 0, and the checks then pass. It uses a temp HOME and global config (`user.name = Test Learner`, `init.defaultBranch = main`, `pull.rebase = false`, `GIT_EDITOR=true`), so your own `~/.gitconfig` is never touched.

## Check rules

Rule types are listed in `verifier/shell.py`. For this course:

- **`git_output`**: `{type: git_output, repo: playground/<id>, args: "log --format=%s main", expect: "^Add notes$", message: "..."}`. It runs `git -C <repo> <args>` with no shell, `LC_ALL=C` and no colour, and matches stdout as a multi-line regex. `repo` defaults to the course root, which suits `config --global ...`. An empty-output check is `expect: "\\A\\s*\\Z"`. Git stops looking for a repo at `playground/`, so an uninitialized exercise folder fails, as it should.
- **`answer_equals`** for detective tasks: the learner writes a name or a commit subject into `answers/<id>.txt`. Ask for a name or a subject, never a hash.
- **`shell_output`** runs through the learner's login shell. Use it for `gh` and for anything that needs their PATH. When the command itself fails, the learner sees its error under the `message`.

Rules:

- Match porcelain or `--format` output (`status --porcelain`, `log --format=%s`, `rev-parse`, `for-each-ref --format`, `cat-file -t`, `rev-list --count`). Never match human messages. Learners may have localized git.
- Every rule has a `message` that says the fix in one sentence.
- Check the end state, not the commands. Learners may get there another way.
- Exercises must fail on a fresh seed. Do not write a rule that is already true.
- Keep regexes anchored (`^...$`) so a check cannot pass by accident.

## The practice repo (GitHub exercises)

Stages 6, 7 and 11 use one private repo on the learner's own account, `git-learn-practice`, cloned to `~/git-learn-practice`. Each exercise builds on the one before. Use these exact names:

| Exercise | Learner does | Check proves |
|---|---|---|
| practice_repo | `gh repo create git-learn-practice --private`, clone to `~/git-learn-practice`, commit `README.md`, push `main` | repo exists, local `origin` points to it, `main` pushed |
| push_pull | add `notes.md` on github.com, `git pull`; commit `todo.md` ("Add todo list") locally, push | both commits on `origin/main` |
| rejected_push | edit `notes.md` on github.com, commit a `todo.md` change locally, push (rejected), pull (merge), push | both subjects and a merge commit on `origin/main` |
| first_pr | branch `add-about`, `about.md`, PR "Add about page" | open PR with head `add-about` |
| merge_pr | squash-merge that PR with `--delete-branch`, pull `main` | PR merged, `about.md` on local `main` |
| close_issue | issue "Add a contributing guide", branch `add-contributing`, `CONTRIBUTING.md`, PR body "Closes #N", merge | issue closed |
| actions_ci | `.github/workflows/ci.yml`, push to `main` | latest `ci.yml` run concluded `success` |
| releases | annotated tag `v1.0.0`, push it, `gh release create v1.0.0` | release `v1.0.0` exists |

GitHub exercises have no `seed/` folder and no solution script. Their exercise page's "Before you start" says `cd ~/git-learn-practice`, not the playground. To confirm a `gh` command, its `--json` fields and its `--jq` expression, run it read-only against a public repo that already has PRs, issues and releases, for example `gh pr list -R marks-mentorships/learn_terminal --state merged --json title,headRefName`. Never create, edit or merge anything.

Every `gh` rule must name the repo: `gh ... -R "$(gh api user -q .login)/git-learn-practice" --json ... --jq ...`. Two commands take it differently: `gh repo view` takes the repo as a positional argument, and `gh api` takes the login inside the path (`repos/$(gh api user -q .login)/git-learn-practice/...`) or, for `gh api graphql`, in a field (`-f owner="$(gh api user -q .login)"`). Without `-R`, `gh` reads the course clone (`marks-mentorships/learn_git_github`) and the check can pass falsely. Local state is checked with `git_output` and `repo: "~/git-learn-practice"`. Confirm every `gh` flag with `gh <command> --help` before using it. Ubuntu 24.04's `apt` installs `gh` 2.45, so use only flags and `--json` fields it has. Read a newer field with `gh api graphql`, as `close_issue` does. These exercises have no solution script and cannot run in tests.

## Quizzes

Copy the format of `../learn_terminal/quiz/stage7.yaml`: 8 to 12 questions, `multiple_choice` with `a`–`d` options or True/False, an `explanation`, and a `related_item` that names an item id from this stage. Make options similar in length and vary the right letter. The longest option must not be the right one by habit.

The engine shuffles the options each learner sees. In an `explanation`, write "option b" for the option with key `b`; the engine changes it to the letter shown. Never write "(b)", "the first option" or "all of the above".

## Drawings

Load the `draw-like-me` skill and follow its style. The pipeline is already here:

- One file per drawing: `drawings/src/stageN/<id>/NN_name.js`. The first line is `// size: 2000x900` (2000 wide, 800 to 1200 high). The second line is a comment that says what the reader should understand.
- Helpers are preloaded from `drawings/helpers.js`: `rect`, `ell`, `line`, `curve`, `arrow`, `highlight` (violet swipe, drawn before the ink on top of it), `text(s, x, y, size, anchor, color)`, `person(...)`, `signature()`, and the colours `INK`, `BLUE`, `VIOLET`. End every drawing with `signature();`.
- Render: `uv run python drawings/render.py drawings/src/stageN/<id>/NN_name.js`. Output goes to `images/stageN/<id>/NN_name.png`.
- Open every PNG with the Read tool. Check that no text is cut off or overlaps, that arrows point at the right thing, and that the git data is correct. Fix it and render again until it is clean. After every re-render, open the PNG again: a fix often moves something else.
- Seeded commits have the same hashes on every machine, so a lesson may show them exactly. Commits the learner makes get different hashes; say so where it matters.
- Draw real git data: short hashes (`a3f9c1e`), branch names, commit subjects, file lines, `HEAD ->` pointers, `<<<<<<<` markers. Commit graphs read left to right, oldest first. Use one or two violet swipes on the point and at most one blue accent.
- 3 or 4 drawings per lesson page. Link them as `![alt text that describes the picture](../../images/stageN/<id>/NN_name.png)`. The alt text says what the picture shows, not "diagram".

## Tests

```bash
uv run pytest                                              # everything
uv run pytest tests/test_engine_smoke.py -k "add_commit or ignore_files"
uv run pytest tests/test_course_files.py -k "stage_ids or ..."
uv run git-learn lint                                      # curriculum.yaml, files and quizzes agree
```

`tests/test_engine_smoke.py` loads the course through learn_engine. It skips the GitHub exercises and `ready_check`, because they need a real account. CI (`.github/workflows/ci.yml`) runs all of `tests/` and the lint.

`tests/test_course_files.py` checks each item: pages exist and are built, 3 hints, check rules with messages, 3+ drawings with alt text that resolve, and quizzes with 8 to 12 questions whose answer letters vary.

## Rules for agents working in parallel

- Do not commit, push or open PRs. The lead does that.
- Touch only your own stage's files: `lessons/stageN/`, `exercises/stageN/`, `hints/stageN/`, `seed/<your ids>/`, `tests/solutions/<your ids>.sh`, `quiz/stageN.yaml`, `drawings/src/stageN/`, `images/stageN/`.
- In `curriculum.yaml`, edit only your stage's items (fill in `rules: []`, and you may fix a title). If an edit fails because the file changed, read it again and retry. Do not reorder or rename items.
- Never run a `gh` command that changes anything (create, edit, merge, delete). Read-only `gh ... --help` is fine.
- Do not edit `cli/`, `verifier/`, `drawings/helpers.js`, `drawings/render.py` or the tests. If the engine blocks you, say so in your report.
