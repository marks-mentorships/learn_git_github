git init -q -b main
c() { GIT_AUTHOR_DATE="2026-01-05T10:0$1:00+0000" GIT_COMMITTER_DATE="2026-01-05T10:0$1:00+0000" git commit -qm "$2"; }
printf 'item,cost\nrent,900\n' > budget.csv
git add budget.csv; c 1 "Add budget file"
printf 'item,cost\nrent,900\nfood,300\n' > budget.csv
git add budget.csv; c 2 "Add food row"
printf 'item,cost,tax\nrent,900,90\nfood,300,30\n' > budget.csv
git add budget.csv; c 3 "Add tax column"
# the broken experiment
printf '# New layout\ncolumns: 7\nfont: tiny\n' > layout.md
git add layout.md; c 4 "Experiment: new layout"
printf 'item,cost,tax\nrent,0,0\nfood,0,0\n' > budget.csv
git add budget.csv; c 5 "Experiment: rewrite totals"
