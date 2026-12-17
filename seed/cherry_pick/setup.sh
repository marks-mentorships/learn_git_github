#!/bin/bash
set -e
git init -q -b main
n=0
# each commit gets a later minute, so git log order is stable
ci() {
  n=$((n+1))
  d=$(printf "2026-01-05T10:%02d:00+0000" "$n")
  GIT_AUTHOR_DATE=$d GIT_COMMITTER_DATE=$d git commit -qm "$1"
}
printf '<h1>Little Bean Cafe</h1>\n<p>Fresh coffee every day.</p>\n' > index.html
git add index.html && ci "Add home page"
printf 'subtotal: sum of items\nround: floor\n' > totals.txt
git add totals.txt && ci "Add totals"

git switch -q -c release-1.0
printf '1.0\n' > VERSION
git add VERSION && ci "Bump version to 1.0"
printf 'subtotal: sum of items\nround: half-up\n' > totals.txt
git add totals.txt && GIT_AUTHOR_NAME="Priya Shah" GIT_AUTHOR_EMAIL="priya@example.com" ci "Fix rounding in totals"
printf 'Version 1.0: first release.\n' > RELEASE_NOTES.md
git add RELEASE_NOTES.md && ci "Add release notes"

git switch -q main
printf '<h1>Search</h1>\n<input type="search" placeholder="Find a drink">\n' > search.html
git add search.html && ci "Add search page"
