git tag v0.9 "$(git log -1 --format=%H --grep='^Release prep 0.9$')"
git tag -a v1.0.0 -m "Version 1.0.0" "$(git log -1 --format=%H --grep='^Release prep 1.0$')"
