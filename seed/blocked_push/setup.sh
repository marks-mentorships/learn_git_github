#!/bin/bash
set -e
# server.git plays the part of GitHub. GitHub refuses a file over 100 MB.
# This hook refuses a file over 1 MB, so the exercise stays small.
git init -q --bare -b main server.git
cat > server.git/hooks/pre-receive <<'HOOK'
#!/bin/sh
# Refuse a push that brings in a file over 1 MB. --not --all leaves out what the server already has.
big=$(while read -r old new ref; do
  git rev-list --objects "$new" --not --all 2>/dev/null
done | git cat-file --batch-check='%(objecttype) %(objectsize) %(rest)' |
  awk '$1 == "blob" && $2 > 1048576 { printf "error: File %s is %.2f MB; this exceeds the practice server\047s file size limit of 1.00 MB\n", $3, $2 / 1048576 }')
[ -z "$big" ] && exit 0
echo "$big" >&2
echo "error: GH001: Large files detected." >&2
exit 1
HOOK
chmod +x server.git/hooks/pre-receive
git -C server.git config core.hooksPath hooks  # a global core.hooksPath on the learner's machine must not switch the hook off

git clone -q server.git laptop 2>/dev/null
cd laptop
git remote set-url origin ../server.git
n=0
# each commit gets a later minute, so git log order is stable
ci() {
  n=$((n+1))
  d=$(printf "2026-01-05T10:%02d:00+0000" "$n")
  GIT_AUTHOR_DATE=$d GIT_COMMITTER_DATE=$d git commit -qm "$1"
}
printf 'print("Little Bean Cafe: sales report")\n' > report.py
git add report.py && ci "Add sales report"
git push -q -u origin main

# the next three commits are not pushed. The first one carries the big file.
mkdir data
awk 'BEGIN { print "id,date,drink,price"; for (i = 1; i <= 60000; i++) printf "%d,2026-01-05,latte,3.50\n", i }' > data/raw.csv
printf 'import csv\n\nwith open("data/raw.csv") as f:\n    sales = list(csv.DictReader(f))\nprint(len(sales), "sales loaded")\n' > load.py
git add load.py data/raw.csv && ci "Add loader and raw export"
printf 'print("January: 60000 drinks sold")\n' > summary.py
git add summary.py && ci "Add monthly summary"
printf 'print("January: 60,000 drinks sold")\n' > summary.py
git add summary.py && ci "Fix number format in summary"
