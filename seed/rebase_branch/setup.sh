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
printf '<h1>About us</h1>\n<p>We roast our own beans.</p>\n' > about.html
git add about.html && ci "Add about page"

git switch -q -c add-search
printf '<h1>Search</h1>\n<input type="search" placeholder="Find a drink">\n' > search.html
git add search.html && ci "Add search page"
printf 'input { width: 300px; }\n' > search.css
git add search.css && ci "Add search styles"

# main moves on after add-search branched; no file overlaps
git switch -q main
printf '<h1>Contact</h1>\n<p>hello@littlebean.example.com</p>\n' > contact.html
git add contact.html && ci "Add contact page"
printf '<footer>Little Bean Cafe</footer>\n' > footer.html
git add footer.html && ci "Add footer"
git switch -q add-search
