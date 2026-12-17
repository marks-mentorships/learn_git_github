# VS Code and lazygit

You now know the Git commands behind every button. That makes a screen safe to use: you can tell what a click does. This page covers two screens for everyday work and says when to go back to the terminal.

## VS Code: the Source Control panel

Open a repo folder in VS Code (`code .` from the terminal, as in learn_terminal). Click the branch icon in the left bar, or press **Ctrl + Shift + G**, to open **Source Control**.

![The VS Code Source Control panel. A message box holds Fix cappuccino typo, with a Commit button below it. Staged Changes lists menu.txt, Changes lists about.txt and notes.txt, and the status bar shows the branch main. Notes explain plus stages a file, minus unstages it, clicking a file opens a diff, and clicking the branch name switches branches.](../../images/stage10/git_guis/01_vscode_panel.png)

- **Changes** are files you edited. `M` means modified, `U` means new and untracked. This is your working tree.
- Click the **+** next to a file to stage it (`git add`). It moves to **Staged Changes**. Click **-** to unstage it.
- Click a file to see its diff. In the diff, select some lines, right-click and pick **Stage Selected Ranges**. This stages only those lines, which is `git add -p` with a mouse.
- Type a message in the box and press **Commit** (`git commit -m`). If nothing is staged, VS Code asks whether to stage everything first.
- The **branch name** in the bottom-left status bar opens a list. Pick a branch to switch (`git switch`), or choose **Create new branch...**.
- The sync button next to it runs a pull and then a push. Use it when you do not need to look at what comes in.
- When a merge has conflicts, the files appear under **Merge Changes**. Open one and click **Resolve in Merge Editor**. It shows the incoming side, your side and the result below. Tick the lines you want, then click **Complete Merge**. This is the same job as editing the `<<<<<<<` markers from Stage 5.

**WSL:** install the **WSL** extension in VS Code on Windows. Then, in your Ubuntu terminal, `cd` into the repo and run `code .`. VS Code opens in WSL mode and the bottom-left corner says `WSL: Ubuntu`. Source Control then uses Ubuntu's git and your Linux files, with the same settings as your terminal. Without that label, VS Code uses Windows' Git on a Windows path, and you are not on the repo you think you are.

![An Ubuntu terminal running code . in the folder ~/app, with an arrow to a VS Code window that shows Source Control and a highlighted status bar label, WSL: Ubuntu. Notes say to install the WSL extension once and to keep repos in the Linux home, not under /mnt/c.](../../images/stage10/git_guis/03_wsl_vscode.png)

## lazygit: a screen inside the terminal

lazygit was installed in learn_terminal (Stage 6, CLI tools). It works in Ubuntu too. Run it inside a repo folder:

```bash
lazygit
```

![The lazygit window. On the left, four panels: 1 Status, 2 Files (highlighted, listing M menu.txt and ?? notes.txt), 3 Branches (main and hotfix) and 4 Commits. On the right, the diff of the selected file with the typo line removed and the fixed line added. A key bar at the bottom lists space to stage, c to commit, P to push, p to pull, question mark for all keys, q to quit.](../../images/stage10/git_guis/02_lazygit_layout.png)

The four panels on the left are your working tree, branches and history. Press **1** to **4** to jump between them, or move with the arrow keys or **j** and **k**. The bar at the bottom always shows the keys for the panel you are in.

The moves you will use most:

| Key | Where | What it does |
|-----|-------|--------------|
| **space** | Files | Stage or unstage the selected file (`git add`, `git restore --staged`). |
| **a** | Files | Stage all files. |
| **Enter** | Files | Open the file's diff. Press **space** on a line to stage only that line. |
| **c** | Files | Commit what is staged. A box asks for the message. |
| **P** (capital) | anywhere | Push the current branch. |
| **p** (lowercase) | anywhere | Pull the current branch. |
| **3** | anywhere | Jump to the Branches panel. |
| **space** | Branches | Switch to the selected branch. |
| **n** | Branches | Make a new branch. |
| **M** | Branches | Merge the selected branch into the one you are on. |
| **z** | anywhere | Undo the last Git action, using the reflog. |
| **?** | anywhere | List every key for this panel. |
| **q** | anywhere | Quit. |

Capital and lowercase matter: **P** pushes and **p** pulls. One key can mean different things in different panels, such as **space**. Look at the panel name before you press.

lazygit also keeps a **command log**. It prints the real `git` command for every key you press, so you can see what it did. Press **@** to change how the log is shown.

## GitHub Desktop

**GitHub Desktop** is a free app from GitHub with a window for changes, history and branches. It runs on **Mac and Windows only**. There is no Linux version.

- **Mac:** it works. Add your repo with **File > Add Local Repository**.
- **WSL:** do not use it on repos that live in Ubuntu. It runs on Windows with Windows' Git, reaches your Linux files over a slow network path, and can change line endings. Use VS Code in WSL mode or lazygit instead.

## When the terminal is still better

![Two columns. GUI: pick which lines to stage, read a long diff, see all branches at once, fix a merge conflict. Terminal: bash and scripts, remote machines with no screen, copying a command into notes, and, highlighted, knowing exactly what happened because the command shows it. A note says a GUI hides the command, so go back to git status and git log when something goes wrong.](../../images/stage10/git_guis/04_gui_or_terminal.png)

A screen is quick for looking and for picking lines. It is worse when you need to know exactly what happened. A button may run several commands, or add a flag you did not ask for. When something looks wrong, open the terminal and run:

```bash
git status
git log --oneline --graph --all
```

These two commands show the truth, whichever tool made the change. In lazygit, the command log shows the commands too.

## Common mistakes

- **WSL: VS Code opened on a Windows path.** The bottom-left corner does not say `WSL: Ubuntu`. Close the window and run `code .` from the Ubuntu terminal.
- **Pressed `p` when you meant `P` in lazygit.** Lowercase pulls, capital pushes. Check the bottom bar before you press.
- **Discarded changes by accident.** The discard button (VS Code) and **d** (lazygit) throw away edits with no undo. Read the prompt before you confirm.
- **Committed with nothing staged in VS Code.** If you accept "stage everything", every changed file goes into the commit. Stage the files you want first.
- **Used a GUI to fix a mistake you do not understand.** Run `git status` and `git log --oneline --graph --all` first, so you know what state the repo is in.

Press `n` to move on.
