#!/bin/bash
set -e
cd laptop
printf 'Open 8am to 5pm\n' > hours.txt
git add hours.txt
git commit -qm "Add opening hours"
git pull --no-edit
git push
