git init -q -b main
c() { GIT_AUTHOR_DATE="2026-01-05T10:0$1:00+0000" GIT_COMMITTER_DATE="2026-01-05T10:0$1:00+0000" git commit -qm "$2"; }
printf 'version = 0.1\n' > version.txt
printf 'print("tea shop")\n' > app.py
git add version.txt app.py; c 1 "Add app skeleton"
printf 'login: on\n' > features.txt
git add features.txt; c 2 "Add login"
printf 'version = 0.9\n' > version.txt
git add version.txt; c 3 "Release prep 0.9"
printf 'login: on\nsearch: on\n' > features.txt
git add features.txt; c 4 "Add search"
printf 'login: on\nsearch: on\nexport: on\n' > features.txt
git add features.txt; c 5 "Add export"
printf 'version = 1.0\n' > version.txt
git add version.txt; c 6 "Release prep 1.0"
printf 'version = 1.1-dev\n' > version.txt
git add version.txt; c 7 "Start 1.1 work"
