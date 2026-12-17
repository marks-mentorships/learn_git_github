#!/bin/bash
set -e
git stash
git switch main
printf '<h1>Little Bean Cafe</h1>\n<p>Fresh coffee every day.</p>\n' > index.html
git commit -qam "Fix typo on home page"
git switch add-search
git stash pop
