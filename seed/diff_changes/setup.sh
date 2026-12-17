git init -q -b main

# commit <name> <email> <date> <subject>: author and committer dates match, so order is fixed.
commit() {
  GIT_AUTHOR_NAME="$1" GIT_AUTHOR_EMAIL="$2" GIT_AUTHOR_DATE="$3" GIT_COMMITTER_DATE="$3" \
    git commit -qm "$4"
}

printf '# Corner Shop\n\nPrices and tax for the shop.\n' > README.md
printf 'item,price\napple,1.20\nbread,2.50\nmilk,1.80\n' > prices.csv
git add README.md prices.csv
commit "Sam Lee" "sam@example.com" 2026-01-05T10:00:00+0000 "Add README and price list"

printf 'def add_tax(price):\n    return price * 1.8\n' > tax.py
git add tax.py
commit "Priya Shah" "priya@example.com" 2026-01-06T10:00:00+0000 "Add tax calculation"

printf 'from tax import add_tax\n\n\ndef checkout(prices):\n    total = sum(add_tax(p) for p in prices)\n    return round(total, 2)\n' > checkout.py
git add checkout.py
commit "Diego Alvarez" "diego@example.com" 2026-01-07T10:00:00+0000 "Add checkout"

# Two uncommitted edits: a real fix in tax.py and a leftover debug print in checkout.py.
printf 'def add_tax(price):\n    return price * 1.08\n' > tax.py
printf 'from tax import add_tax\n\n\ndef checkout(prices):\n    print("DEBUG prices =", prices)\n    total = sum(add_tax(p) for p in prices)\n    return round(total, 2)\n' > checkout.py
