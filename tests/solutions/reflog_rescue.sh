hash=$(git reflog --format='%h %gs' | grep -m1 'commit: Add pricing page' | cut -d' ' -f1)
git branch rescue "$hash"
