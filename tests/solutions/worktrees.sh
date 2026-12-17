#!/bin/bash
set -e
cd app
git worktree add ../hotfix hotfix
cd ../hotfix
printf 'Espresso 2.50\nCappuccino 3.50\nLatte 3.80\n' > menu.txt
git commit -qam "Fix cappuccino typo"
