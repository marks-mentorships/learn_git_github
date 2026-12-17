git init -q -b main

# commit <name> <email> <date> <subject>: author date and committer date are the same,
# so `git log` order is fixed.
commit() {
  GIT_AUTHOR_NAME="$1" GIT_AUTHOR_EMAIL="$2" GIT_AUTHOR_DATE="$3" GIT_COMMITTER_DATE="$3" \
    git commit -qm "$4"
}
S() { commit "Sam Lee" "sam@example.com" "$1" "$2"; }
P() { commit "Priya Shah" "priya@example.com" "$1" "$2"; }
D() { commit "Diego Alvarez" "diego@example.com" "$1" "$2"; }
M() { commit "Mei Chen" "mei@example.com" "$1" "$2"; }

printf '# Corner Shop\n\nPrices and tax for the shop.\n' > README.md
git add README.md
S 2026-01-05T10:00:00+0000 "Add README"

printf 'item,price\napple,1.20\nbread,2.50\nmilk,1.80\n' > prices.csv
git add prices.csv
S 2026-01-06T10:00:00+0000 "Add price list"

printf 'def add_tax(price):\n    return price * 1.08\n' > tax.py
git add tax.py
P 2026-01-07T10:00:00+0000 "Add tax calculation"

printf 'item,price\napple,1.20\nbread,2.50\nmilk,1.80\ncoffee,3.20\n' > prices.csv
git add prices.csv
D 2026-01-08T10:00:00+0000 "Add coffee to price list"

printf '# Corner Shop\n\nPrices and tax for the shop.\n\n## Usage\n\nRun `python3 tax.py 2.50`.\n' > README.md
git add README.md
M 2026-01-09T10:00:00+0000 "Add usage example"

printf '# Corner Shop\n\nPrices and tax for the shop.\n\n## Usage\n\nRun `python3 tax.py 2.50`.\n\n## Tax\n\nTax is 8 percnet.\n' > README.md
git add README.md
S 2026-01-12T10:00:00+0000 "Document tax in README"

printf 'item,price\napple,1.20\nbread,2.50\nmilk,1.85\ncoffee,3.20\n' > prices.csv
git add prices.csv
P 2026-01-13T10:00:00+0000 "Fix price of milk"

printf 'def add_tax(price):\n    return round(price * 1.08, 2)\n' > tax.py
git add tax.py
M 2026-01-14T10:00:00+0000 "Round tax to two decimals"

printf 'def add_tax(price, item=""):\n    if item == "bread":\n        return price\n    return round(price * 1.08, 2)\n' > tax.py
git add tax.py
D 2026-01-15T10:00:00+0000 "Skip tax on bread"

printf 'item,price\napple,1.20\nbread,2.50\nmilk,1.85\ncoffee,3.20\ntea,1.50\n' > prices.csv
git add prices.csv
S 2026-01-16T10:00:00+0000 "Add tea to price list"

printf '# Corner Shop\n\nPrices and tax for the shop.\n\n## Usage\n\nRun `python3 tax.py 2.50`.\n\n## Tax\n\nTax is 8 percent.\n' > README.md
git add README.md
M 2026-01-19T10:00:00+0000 "Fix typo in README"

printf 'item,price\napple,1.20\nbread,2.50\nmilk,1.85\ncoffee,3.50\ntea,1.50\n' > prices.csv
git add prices.csv
P 2026-01-20T10:00:00+0000 "Raise coffee price"
