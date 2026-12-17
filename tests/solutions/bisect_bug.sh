first=$(git rev-list --max-parents=0 HEAD)
git bisect start HEAD "$first" >/dev/null
git bisect run ./check.sh >/dev/null
git log -1 --format=%s refs/bisect/bad > "$ANSWERS/bisect_bug.txt"
git bisect reset >/dev/null 2>&1
