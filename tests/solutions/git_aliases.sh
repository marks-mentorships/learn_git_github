#!/bin/bash
set -e
git config --global alias.lg "log --oneline --graph --all"
git config --global alias.st "status -sb"
git config --global push.autoSetupRemote true
