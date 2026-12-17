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
printf '<h1>Little Bean Cafe</h1>\n<p>Fresh cofee every day.</p>\n' > index.html
git add index.html && ci "Add home page"
printf 'body { font-family: sans-serif; }\n' > style.css
git add style.css && ci "Add stylesheet"

# merged by fast-forward
git switch -q -c add-footer
printf '<footer>Open 7 to 5</footer>\n' > footer.html
git add footer.html && ci "Add footer"
git switch -q main
git merge -q --ff-only add-footer

# merged with a merge commit
git switch -q -c fix-typo
printf '<h1>Little Bean Cafe</h1>\n<p>Fresh coffee every day.</p>\n' > index.html
git add index.html && ci "Fix typo on home page"
git switch -q main
printf '<h1>About us</h1>\n<p>We roast our own beans.</p>\n' > about.html
git add about.html && ci "Add about page"
git merge -q --no-ff -m "Merge branch fix-typo" fix-typo

# not merged
git switch -q -c experiment
printf 'body { background: #222; color: #eee; }\n' > style.css
git add style.css && ci "Try a dark theme"
git switch -q main
