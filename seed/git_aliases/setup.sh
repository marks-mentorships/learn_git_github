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
git add README.md index.html && ci "Add home page"
printf '<h1>Menu</h1>\n<ul><li>Espresso</li><li>Latte</li></ul>\n' > menu.html
git add menu.html && ci "Add menu page"

git switch -q -c add-search
printf '<h1>Search</h1>\n<input type="search" placeholder="Find a drink">\n' > search.html
git add search.html && ci "Add search page"
printf 'input { width: 300px; }\n' > search.css
git add search.css && ci "Add search styles"

git switch -q main
printf '<h1>About us</h1>\n<p>We roast our own beans.</p>\n' > about.html
git add about.html && ci "Add about page"
n=$((n+1))
d=$(printf "2026-01-05T10:%02d:00+0000" "$n")
GIT_AUTHOR_DATE=$d GIT_COMMITTER_DATE=$d git merge -q --no-ff -m "Merge branch 'add-search'" add-search

git switch -q -c add-hours
printf '<h1>Hours</h1>\n<p>Open 7am to 5pm.</p>\n' > hours.html
git add hours.html
n=$((n+1))
d=$(printf "2026-01-05T10:%02d:00+0000" "$n")
GIT_AUTHOR_NAME="Priya Shah" GIT_AUTHOR_EMAIL="priya@example.com" GIT_AUTHOR_DATE=$d GIT_COMMITTER_DATE=$d git commit -qm "Add opening hours"
git switch -q main
