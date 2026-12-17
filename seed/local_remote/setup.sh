#!/bin/bash
set -e
# server.git is a bare repo that plays the part of GitHub. Both clones reach it by a relative path.
git init -q --bare -b main server.git

git clone -q server.git teammate 2>/dev/null
(
  cd teammate
  git remote set-url origin ../server.git
  printf 'Little Bean Cafe\nCoffee 3.00\nTea 2.50\n' > menu.txt
  git add menu.txt
  GIT_AUTHOR_DATE="2026-01-05T10:01:00+0000" GIT_COMMITTER_DATE="2026-01-05T10:01:00+0000" git commit -qm "Add menu"
  git push -q origin main
)

# laptop is cloned now, so it will not see the teammate's next commit until it fetches
git clone -q server.git laptop
git -C laptop remote set-url origin ../server.git

(
  cd teammate
  printf 'Today: lemon cake\n' > specials.txt
  git add specials.txt
  GIT_AUTHOR_NAME="Priya Shah" GIT_AUTHOR_EMAIL="priya@example.com" \
  GIT_AUTHOR_DATE="2026-01-05T10:02:00+0000" GIT_COMMITTER_DATE="2026-01-05T10:02:00+0000" \
  GIT_COMMITTER_NAME="Priya Shah" GIT_COMMITTER_EMAIL="priya@example.com" git commit -qm "Add specials board"
  git push -q origin main
)
