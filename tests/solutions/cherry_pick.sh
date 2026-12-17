#!/bin/bash
set -e
git switch main
git cherry-pick "$(git log --format=%H --grep='^Fix rounding in totals$' release-1.0)"
