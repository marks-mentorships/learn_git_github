git init -q -b main
c() { GIT_AUTHOR_DATE="2026-01-05T10:0$1:00+0000" GIT_COMMITTER_DATE="2026-01-05T10:0$1:00+0000" git commit -qm "$2"; }
printf '<h1>Corner Cafe</h1>\n<button>Order now</button>\n' > page.html
printf 'button {\n  color: blue;\n}\n' > button.css
git add page.html button.css; c 1 "Add order page"
printf 'button {\n  color: red;\n}\n' > button.css
git add button.css; c 2 "Change button color to red"
printf '<footer>Open Mon-Sat</footer>\n' > footer.html
git add footer.html; c 3 "Add footer"
printf '<h1>Corner Cafe</h1>\n<button>Order now</button>\n<a href="contact.html">Contact</a>\n' > page.html
git add page.html; c 4 "Add contact link"
