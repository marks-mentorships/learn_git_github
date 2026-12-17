git init -q -b main
cat > check.sh <<'SH'
#!/bin/bash
# Exit 0 when the total in cart.txt matches the items, exit 1 when it does not.
sum=0
total=-1
while read -r name price; do
  case "$name" in
    "") ;;
    total) total=$price ;;
    *) sum=$((sum + price)) ;;
  esac
done < cart.txt
if [ "$sum" -eq "$total" ]; then
  echo "ok: items add up to $total"
  exit 0
fi
echo "bad: items add up to $sum but the total says $total"
exit 1
SH
chmod +x check.sh
items=""
shown=0
n=0
# add <subject> <name> <price> [<price added to the total>]
add() {
  n=$((n + 1))
  items="${items}$2 $3
"
  shown=$((shown + ${4:-$3}))
  printf '%s' "$items" > cart.txt
  printf 'total %s\n' "$shown" >> cart.txt
  git add check.sh cart.txt
  d=$(printf '2026-01-05T10:%02d:00+0000' "$n")
  GIT_AUTHOR_DATE="$d" GIT_COMMITTER_DATE="$d" git commit -qm "$1"
}
add "Start cart" tea 8
add "Add mug" mug 12
add "Add spoon" spoon 3
add "Add teapot" teapot 25
add "Add filter" filter 4
add "Add honey" honey 6
add "Add tray" tray 14
add "Add napkins" napkins 5
add "Add kettle" kettle 30
add "Add cups" cups 18
add "Add biscuits" biscuits 7
add "Add gift card" giftcard 15 5
add "Add sugar" sugar 2
add "Add lemon" lemon 3
add "Add timer" timer 9
add "Add scale" scale 20
add "Add poster" poster 11
add "Add tote bag" tote 10
