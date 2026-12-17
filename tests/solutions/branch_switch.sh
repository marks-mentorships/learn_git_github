#!/bin/bash
set -e
git switch -c add-footer
printf '<footer>Open 7 to 5</footer>\n' > footer.html
git add footer.html
git commit -m "Add footer"
git switch main
