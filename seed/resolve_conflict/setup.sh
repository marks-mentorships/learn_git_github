git init -q -b main
printf 'Cafe menu\nCoffee 3.00\nTea 2.50\nBagel 4.00\n' > menu.txt
git add menu.txt
git commit -qm "Add menu"
git switch -qc price-update
printf 'Cafe menu\nCoffee 3.50\nTea 2.50\nBagel 4.00\n' > menu.txt
git commit -qam "Raise coffee price to 3.50" --author="Priya Shah <priya@example.com>"
git switch -q main
printf 'Cafe menu\nCoffee 3.20\nTea 2.50\nBagel 4.00\nMuffin 3.00\n' > menu.txt
git commit -qam "Add muffin and a coffee deal" --author="Diego Alvarez <diego@example.com>"
