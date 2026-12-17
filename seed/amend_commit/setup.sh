git init -q -b main
printf '# Corner Cafe site\n' > README.md
git add README.md
git commit -qm "Add readme"
printf 'Corner Cafe\n12 Main Street\nphone: 555-0100\n' > contact.md
git add contact.md
git commit -qm "Add contcat page"
# written for the same commit, but never added
printf 'Opening hours\nMon-Fri 8:00-17:00\nSat 9:00-14:00\n' > hours.md
