# Show the branch in your prompt

Many mistakes come from one question: which branch am I on? You can ask `git status`. Or you can make your **prompt** (the text before your cursor) answer it on every line.

![Two terminal boxes. Before: the prompt app %. After: the prompt app (add-hours*) % with the branch name in brackets highlighted, and a blue arrow labelled branch plus changes.](../../images/stage10/branch_in_prompt/01_before_after.png)

The prompt shows the branch inside a repo and nothing outside one. A small sign after the name shows the state of your files:

![Four prompts. app (main) % means clean. app (add-hours*) % means edited files not staged yet. app (add-hours+) % means staged files ready to commit. app % with no brackets means you are not in a repo. A note says bash prints a space before the sign.](../../images/stage10/branch_in_prompt/02_prompt_parts.png)

Mac uses zsh and WSL uses bash. The setup differs, so each has its own section. Do the one for your system.

![Two boxes. Mac (zsh): file ~/.zshrc, option 1 an Oh My Zsh theme, option 2 vcs_info with a PROMPT line, then source ~/.zshrc. WSL (bash): file ~/.bashrc, source git-sh-prompt, PS1 with __git_ps1, then source ~/.bashrc. A note says Starship works on both.](../../images/stage10/branch_in_prompt/03_mac_wsl.png)

## Mac (zsh)

**Option 1: Oh My Zsh.** If you installed Oh My Zsh in learn_terminal, you may already have it. The default theme, `robbyrussell`, shows the branch like this:

```
➜  app git:(add-hours) ✗
```

`✗` means you have changes. Check which theme you use:

```bash
grep ZSH_THEME ~/.zshrc
```

Most themes show the branch. Change the theme by editing that line and running `source ~/.zshrc`.

**Option 2: no Oh My Zsh.** Zsh has a built-in helper called `vcs_info`. Add this block to the end of `~/.zshrc`, then reload the file:

```bash
autoload -Uz vcs_info
precmd() { vcs_info }
setopt PROMPT_SUBST
zstyle ':vcs_info:*' check-for-changes true
zstyle ':vcs_info:*' unstagedstr '*'
zstyle ':vcs_info:*' stagedstr '+'
zstyle ':vcs_info:git:*' formats ' (%b%u%c)'
PROMPT='%1~${vcs_info_msg_0_} %# '
```

```bash
source ~/.zshrc
```

Open the file with `nano ~/.zshrc` and paste the block at the bottom. Save with **Ctrl + O**, **Enter**, and exit with **Ctrl + X**.

- `precmd` runs before each prompt and asks `vcs_info` what the repo looks like.
- `formats ' (%b%u%c)'` is the text: `%b` is the branch, `%u` the `*` for unstaged changes, `%c` the `+` for staged changes.
- `PROMPT` is the prompt itself: `%1~` is the current folder, then the branch part, then `%#` (a `%` for a normal user).
- The single quotes around the `PROMPT` value matter. `PROMPT_SUBST` makes zsh fill in the branch each time the prompt is drawn, and the quotes stop it from filling it in only once.

Test it: `cd` into a repo. You should see `app (main) %`. Outside a repo, the brackets disappear. Do not use this option together with an Oh My Zsh theme, because the theme sets `PROMPT` as well.

## WSL (bash)

Ubuntu's Git comes with a script called `git-sh-prompt` that fills in the branch. Check that it is there:

```bash
ls /usr/lib/git-core/git-sh-prompt
```

If `ls` finds it, add this block to the end of `~/.bashrc` (open it with `nano ~/.bashrc`), then reload the file:

```bash
source /usr/lib/git-core/git-sh-prompt
GIT_PS1_SHOWDIRTYSTATE=1
PS1='\W$(__git_ps1 " (%s)") \$ '
```

```bash
source ~/.bashrc
```

- `source ...git-sh-prompt` loads the function `__git_ps1`.
- `GIT_PS1_SHOWDIRTYSTATE=1` adds `*` for unstaged changes and `+` for staged changes.
- `PS1` is the prompt. `\W` is the current folder, `__git_ps1 " (%s)"` prints ` (branch)` inside a repo and nothing outside, and `\$` is the `$`.
- Use single quotes around the `PS1=` value. With double quotes, bash runs `__git_ps1` once and the branch never updates.

This replaces Ubuntu's coloured prompt with a plain one. To keep your old prompt, find the line that starts with `PS1=` in `~/.bashrc` and add `$(__git_ps1 " (%s)")` just before the final `\$` instead.

**Not tested on Ubuntu.** The same `__git_ps1` snippet was run in bash 3.2 on a Mac, using Git's `git-prompt.sh` (the same script under another name). The path `/usr/lib/git-core/git-sh-prompt` was not checked on Ubuntu. If `ls` says the file is missing, search for it with `find /usr -name 'git-*prompt*' 2>/dev/null` and use the path it prints.

## Starship on either system

**Starship** is a prompt program that works in zsh and bash and shows the branch with no extra settings.

- **Mac:** `brew install starship`
- **WSL:** `curl -sS https://starship.rs/install.sh | sh`

Then add one line as the **last line** of `~/.zshrc` (Mac) or `~/.bashrc` (WSL), and `source` the file:

```bash
eval "$(starship init zsh)"
```

On WSL, use `bash` instead of `zsh` in that line.

Starship draws the branch with a symbol that needs a special font. If you see empty boxes, switch to plain text:

```bash
mkdir -p ~/.config && starship preset plain-text-symbols -o ~/.config/starship.toml
```

Remove any hand-made `PROMPT` or `PS1` lines first, so they do not fight. The Starship steps were not tested for this page.

## Common mistakes

- **Double quotes around `PS1` or `PROMPT`.** The branch is looked up once and then never changes. Use single quotes.
- **Forgot `source`.** Edits to `~/.zshrc` or `~/.bashrc` only apply to new tabs. Run `source ~/.zshrc` (Mac) or `source ~/.bashrc` (WSL) to reload.
- **Two prompt setups at once.** An Oh My Zsh theme or Starship plus a hand-written `PROMPT` fight each other. Keep one.
- **Edited the wrong file.** zsh reads `~/.zshrc`. bash reads `~/.bashrc`.
- **Slow prompt in a huge repo.** The `*` and `+` signs ask Git about every file. Remove the `check-for-changes` line (zsh) or `GIT_PS1_SHOWDIRTYSTATE` (bash) if it lags.

Press `n` to move on.
