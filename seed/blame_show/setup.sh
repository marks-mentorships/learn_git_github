git init -q -b main

commit() {
  GIT_AUTHOR_NAME="$1" GIT_AUTHOR_EMAIL="$2" GIT_AUTHOR_DATE="$3" GIT_COMMITTER_DATE="$3" \
    git commit -qm "$4"
}

printf '# Corner Shop\n\nTotals for the shop.\n' > README.md
cat > cart.py <<'PY'
# cart.py: total price of a shopping cart

TAX_RATE = 0.08


def total(items):
    subtotal = sum(items)
    return round(subtotal, 2)
PY
git add README.md cart.py
commit "Sam Lee" "sam@example.com" 2026-01-05T10:00:00+0000 "Add cart total"

cat > cart.py <<'PY'
# cart.py: total price of a shopping cart

TAX_RATE = 0.08


def total(items):
    subtotal = sum(items)
    return round(subtotal * (1 + TAX_RATE), 2)
PY
git add cart.py
commit "Priya Shah" "priya@example.com" 2026-01-06T10:00:00+0000 "Add tax to cart total"

cat > cart.py <<'PY'
# cart.py: total price of a shopping cart

TAX_RATE = 0.08


def total(items, member=False):
    subtotal = sum(items)
    if member:
        discount = 0.5
        subtotal = subtotal * (1 - discount)
    return round(subtotal * (1 + TAX_RATE), 2)
PY
git add cart.py
commit "Diego Alvarez" "diego@example.com" 2026-01-07T10:00:00+0000 "Add member discount"

cat > cart.py <<'PY'
# cart.py: total price of a shopping cart

TAX_RATE = 0.08


def total(items, member=False):
    subtotal = sum(items)
    if member:
        discount = 0.5
        subtotal = subtotal * (1 - discount)
    return round(subtotal * (1 + TAX_RATE), 2)


def label(items, member=False):
    return "Total: " + str(total(items, member))
PY
git add cart.py
commit "Sam Lee" "sam@example.com" 2026-01-08T10:00:00+0000 "Add total label"

cat > cart.py <<'PY'
# cart.py: total price of a shopping cart

TAX_RATE = 0.08


def total(items, member=False):
    subtotal = sum(items)  # add up the prices
    if member:
        discount = 0.5
        subtotal = subtotal * (1 - discount)
    return round(subtotal * (1 + TAX_RATE), 2)


def label(items, member=False):
    return "Total: " + str(total(items, member))
PY
git add cart.py
commit "Priya Shah" "priya@example.com" 2026-01-09T10:00:00+0000 "Comment the subtotal"

cat > cart.py <<'PY'
# cart.py: total price of a shopping cart

TAX_RATE = 0.08


def total(items, member=False):
    subtotal = sum(items)  # add up the prices
    if member:
        discount = 0.5
        subtotal = round(subtotal * (1 - discount), 2)
    return round(subtotal * (1 + TAX_RATE), 2)


def label(items, member=False):
    return "Total: " + str(total(items, member))
PY
git add cart.py
commit "Mei Chen" "mei@example.com" 2026-01-12T10:00:00+0000 "Round the discounted price"

printf '# Corner Shop\n\nTotals for the shop.\n\nMembers get a discount on every cart.\n' > README.md
git add README.md
commit "Diego Alvarez" "diego@example.com" 2026-01-13T10:00:00+0000 "Mention discount in README"
