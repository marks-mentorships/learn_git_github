# Git on Windows (WSL)

## Use the git inside Ubuntu

You may have **Git for Windows** installed (`git.exe`). Do not use it for this course. Every command here runs in Ubuntu, so use the git that lives in Ubuntu.

![Two boxes. Windows holds Git for Windows, git.exe under /mnt/c/Program Files/Git, marked not this one. Ubuntu holds git installed with apt, which git printing /usr/bin/git, marked use this one.](../../images/stage0/git_on_wsl/01_two_gits.png)

In your Ubuntu tab, check:

```bash
git --version
which git
```

```
git version 2.43.0
/usr/bin/git
```

If `which git` prints nothing, Ubuntu has no Git yet. Install it next.

`which git` never finds the Windows Git, because that program is named `git.exe`. To see it, run `which git.exe`. A path that starts with `/mnt/c/` is the Windows one. This course uses the Ubuntu one.

## Install Git

```bash
sudo apt update && sudo apt install -y git
```

- `sudo` runs the command as an administrator. It asks for your Ubuntu password.
- `apt update` refreshes the list of packages. `apt install -y git` installs Git without asking "are you sure?".

## Is your Git new enough?

This course needs Git **2.34 or newer**. Ubuntu 20.04 ships Git 2.25, which is too old. Check your Ubuntu version with `lsb_release -d`.

![Horizontal bars for the git version apt gives you: Ubuntu 20.04 has git 2.25.1, marked too old; Ubuntu 22.04 has 2.34.1 and Ubuntu 24.04 has 2.43.0, both at or past the blue 2.34 minimum line. Below: sudo add-apt-repository ppa:git-core/ppa.](../../images/stage0/git_on_wsl/03_git_versions.png)

If your version is older than 2.34, add the Git maintainers' package source (a **PPA**), then install again:

```bash
sudo add-apt-repository ppa:git-core/ppa
sudo apt update && sudo apt install -y git
git --version
```

Press **Enter** if it asks you to confirm. The new version should print.

## Keep repos in your home folder

Ubuntu sees your Windows disk at `/mnt/c`. Do not keep Git repos there.

![Two boxes. ~/projects/app on the Linux disk is fast with no file-mode noise. /mnt/c/Users/sam/app on the Windows disk is slow, and every file looks changed, marked avoid this for repos.](../../images/stage0/git_on_wsl/02_where_repos.png)

- Git is much slower there, because each file access crosses from Linux to Windows.
- Windows does not store Linux file permissions, so Git can report files as changed when they are not.

Keep repos under `~` (your Linux home), for example `~/projects/app`. The course clone is already at `~/learn_git_github`.

## Line endings

Windows ends each line with two characters (**CRLF**). Linux uses one (**LF**). A Windows editor can add CRLF to a file Git expects to have LF, and then `git diff` shows `^M` at the end of every line.

Set this once:

```bash
git config --global core.autocrlf input
```

`input` means: when you commit, change CRLF to LF. Never change files on checkout. That is the right setting for Git in Ubuntu.

![A notes.txt box with hello\r\n from a Windows editor, an arrow labelled git commit to a box where git stores hello\n with only LF, and the command git config --global core.autocrlf input below.](../../images/stage0/git_on_wsl/04_line_endings.png)

## Open things from Ubuntu

- **A GitHub page:** `gh browse` opens the repo you are in. If no browser opens, print the address with `gh browse -n` and open it with `explorer.exe "<address>"`.
- **A folder in Windows Explorer:** `explorer.exe .` opens the current folder.
- **VS Code:** `code .` opens the current folder in VS Code. It needs VS Code on Windows with the **WSL** extension. The first time, it installs a small helper inside Ubuntu.

## Common mistakes

- **`git: command not found`.** Run the install command above.
- **Using the Windows terminal (PowerShell).** Open **Ubuntu** instead. The prompt looks like `sam@PC:~$`.
- **Cloning into `/mnt/c/...`.** Move the repo to `~`.
- **`add-apt-repository: command not found`.** Run `sudo apt install -y software-properties-common` first.

Press `n` to move on.
