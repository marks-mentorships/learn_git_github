git init -q -b main
c() { GIT_AUTHOR_DATE="2026-01-05T10:0$1:00+0000" GIT_COMMITTER_DATE="2026-01-05T10:0$1:00+0000" git commit -qm "$2"; }
printf '# Home\nWelcome to the shop.\n' > home.md
git add home.md; c 1 "Add home page"
printf '# About\nWe sell tea.\n' > about.md
git add about.md; c 2 "Add about page"
printf '# Pricing\nGreen tea: 8\nBlack tea: 6\n' > pricing.md
git add pricing.md; c 3 "Add pricing page"
# a slip: the reset throws the pricing commit off main
git reset -q --hard HEAD~1
