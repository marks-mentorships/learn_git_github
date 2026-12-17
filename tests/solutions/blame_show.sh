# the oldest commit that added the line (-S finds commits that add or remove it)
git log -S'discount = 0.5' --format=%an -- cart.py | tail -1 > "$ANSWERS/blame_show.txt"
