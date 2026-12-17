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

git switch -q -c add-footer
printf '<footer>\n' > footer.html
git add footer.html && ci "wip"
printf '<footer>\n<p>2026 Little Bean Cafe</p>\n' > footer.html
git add footer.html && ci "wip 2"
printf '<footer>\n<p>2026 Little Bean Cafe</p>\n<p>Open dialy 8 to 5</p>\n' > footer.html
git add footer.html && ci "fix typo"
printf '<footer>\n<p>2026 Little Bean Cafe</p>\n<p>Open daily 8 to 5</p>\n</footer>\n' > footer.html
git add footer.html && ci "really done"
git tag before-squash
