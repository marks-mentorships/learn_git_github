## Hint 1

GitHub only reads workflow files from one folder at the top of the repo: `.github/workflows/`. The file is named `ci.yml`. Make sure you are on `main` and in `~/git-learn-practice` first.

## Hint 2

The file needs `on: [push, pull_request]`, one job, `runs-on: ubuntu-latest`, an `actions/checkout` step, and a `run:` step with `test -f` for each file. Use spaces, never tabs. After `git push`, give GitHub a few seconds, then use `gh run list`.

## Hint 3

```bash
cd ~/git-learn-practice
git switch main
git pull
mkdir -p .github/workflows
cat > .github/workflows/ci.yml <<'EOF'
name: CI
on: [push, pull_request]
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - name: Check files
        run: |
          test -f README.md
          test -f CONTRIBUTING.md
EOF
git add .github/workflows/ci.yml
git commit -m "Add CI workflow"
git push
gh run watch
```
