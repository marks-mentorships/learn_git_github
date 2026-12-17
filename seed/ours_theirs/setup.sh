git init -q -b main
printf '# Bakery site\nA small site for the bakery.\nRun it with npm start.\n' > README.md
printf '{\n  "name": "bakery-site",\n  "port": 3000,\n  "debug": false\n}\n' > config.json
git add README.md config.json
git commit -qm "Add bakery site"
git switch -qc redesign
printf '# Bakery site\nA new look for the bakery. Open on weekdays.\nRun it with npm start.\n' > README.md
printf '{\n  "name": "bakery-site",\n  "port": 4000,\n  "debug": false\n}\n' > config.json
git commit -qam "Redesign the site" --author="Mei Chen <mei@example.com>"
git switch -q main
printf '# Bakery site\nA small site for our bakery.\nRun it with npm start.\n' > README.md
printf '{\n  "name": "bakery-site",\n  "port": 8080,\n  "debug": false\n}\n' > config.json
git commit -qam "Move the site to port 8080" --author="Diego Alvarez <diego@example.com>"
