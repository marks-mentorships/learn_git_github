#!/bin/bash
set -e
git switch add-footer
git reset --soft main
git commit -qm "Add footer"
