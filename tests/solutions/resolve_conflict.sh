git merge price-update >/dev/null 2>&1 || true
printf 'Cafe menu\nCoffee 3.50\nTea 2.50\nBagel 4.00\nMuffin 3.00\n' > menu.txt
git add menu.txt
git commit -q --no-edit
