git merge redesign >/dev/null 2>&1 || true
git merge --abort
git merge redesign >/dev/null 2>&1 || true
git checkout --ours config.json
git checkout --theirs README.md
git add config.json README.md
git commit -q --no-edit
