#!/bin/bash
set -e
cd laptop
# the route the lesson teaches. The sequence editor stands in for the learner: it marks the first commit `edit`
GIT_SEQUENCE_EDITOR='f() { sed "1s/^pick/edit/" "$1" > "$1.new" && mv "$1.new" "$1"; }; f' git rebase -i origin/main
git rm -q --cached data/raw.csv
git commit -q --amend --no-edit
git rebase --continue
printf 'data/\n' > .gitignore
git add .gitignore
git commit -qm "Ignore the data folder"
git push -q
