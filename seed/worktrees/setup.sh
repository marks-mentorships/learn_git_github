#!/bin/bash
set -e
mkdir app
cd app
git init -q -b main
n=0
# each commit gets a later minute, so git log order is stable
ci() {
  n=$((n+1))
  d=$(printf "2026-01-05T10:%02d:00+0000" "$n")
  GIT_AUTHOR_DATE=$d GIT_COMMITTER_DATE=$d git commit -qm "$1"
}
printf 'Espresso 2.50\nCapuccino 3.50\nLatte 3.80\n' > menu.txt
git add menu.txt && ci "Add menu"
printf 'Little Bean Cafe roasts its own beans.\n' > about.txt
git add about.txt && ci "Add about text"
git branch hotfix
# half-finished work on main that you do not want to commit or stash
printf 'Little Bean Cafe roasts its own beans.\nOur story starts in 2019 when\n' > about.txt
