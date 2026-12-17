# Branch protection and rulesets

`main` is the branch everyone trusts. If one bad push lands there, everyone who pulls gets the problem. **Rules** let a repo owner say how `main` may change. GitHub then enforces the rules for everyone except people you put on a bypass list.

This is a lesson with no exercise. The reason is in the plan table below.

## Where the rules live

GitHub has two tools for this:

- **Rulesets** are the newer one. You find them in **Settings > Rules > Rulesets**.
- **Branch protection rules** are the older one, in **Settings > Branches**.

Both do the same job for the rules in this lesson. Use rulesets when you have a choice.

![A row of repo tabs with Settings highlighted. In the Settings sidebar, Rules is highlighted. An arrow leads to a Rulesets box, then a blue arrow to a New ruleset box with New branch ruleset. The caption reads Settings, Rules, Rulesets.](../../images/stage11/branch_protection/01_settings_path.png)

To make one: open the repo on github.com (`gh browse` works on Mac and WSL), click **Settings**, then **Rules**, then **Rulesets**, then **New ruleset**, then **New branch ruleset**. Give it a name such as `protect-main`, set **Enforcement status** to **Active**, and add `main` as a target branch. Then choose rules. GitHub changes the menu names now and then. The idea stays the same.

## The rules to know

![A ruleset called protect-main with five ticked rules: require a pull request before merging, require approvals 1, require status checks to pass with the name check highlighted, block force pushes, restrict deletions. A blue arrow connects the check name to the job called check in ci.yml.](../../images/stage11/branch_protection/03_rule_list.png)

- **Require a pull request before merging.** Nobody pushes straight to `main`. Every change comes in through a pull request, like the ones you made in Stage 7.
- **Require approvals.** A pull request needs one or more approving reviews. The author cannot approve their own pull request, so a solo repo usually leaves this off.
- **Require status checks to pass.** The pull request cannot merge until the checks you name are green. The name is the **job name** from your workflow. Your `ci.yml` has a job called `check`, so you would type `check`. This is what makes the CI from the last exercise useful: a red run blocks the merge.
- **Block force pushes.** Nobody can rewrite `main`. A force push overwrites the commits on GitHub. On a shared branch it can destroy other people's work.
- **Restrict deletions.** Nobody can delete `main`.

Rulesets also have a **bypass list**. You can let repo admins skip the rules. On a repo you own alone, this is how you keep a way out.

![Two rows. Without rules, git push goes straight to main. With a ruleset, git push hits a highlighted barrier labelled blocked. The only road to main, in blue, goes from a branch and pull request, through ci passes and 1 approval, to merge.](../../images/stage11/branch_protection/02_gate_on_main.png)

## Which repos get rules

The GitHub docs say that rulesets are available in public repositories with GitHub Free, and in public and private repositories with GitHub Pro, GitHub Team and GitHub Enterprise Cloud. The same sentence covers protected branches. This comes from the availability note on GitHub's [About rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets) page.

![A table of plans against repo types. Free: public repo yes, private repo not available (highlighted). Pro or Team: public yes, private yes. A blue label git-learn-practice is here points at the Free and private cell.](../../images/stage11/branch_protection/04_plan_grid.png)

Your `git-learn-practice` repo is private, and you are on the Free plan, so the rules would not apply to it. That is why this stage has no exercise for them. The course does not ask you to make a repo public or to pay.

When you work in a team on a paid plan, or on a public project of your own, set these up on day one. If you do not know your plan, ask the person who owns the GitHub organization.

## What you do not need to remember

You do not need to set rules for this course. Remember the idea: GitHub can refuse a push, a force push, a deletion, or a merge with a red check. If a push to someone's `main` is rejected with a message about "protected branch" or "repository rule violations", that is a rule doing its job. Open a pull request instead.

## Common mistakes

- **Typing the wrong check name.** The rule needs the job name (`check`), not the workflow name (`CI`) and not the file name. GitHub lists checks that have run in the repo, so run the workflow once before you set the rule.
- **Locking yourself out.** Requiring approvals on a repo with one person means nobody can merge. Require a pull request and status checks, and leave approvals at 0, or use the bypass list.
- **Leaving the ruleset on Disabled.** A ruleset does nothing until **Enforcement status** is **Active**.
- **Expecting rules on a private Free repo.** See the plan table. The docs list the feature for public repos only on the Free plan.
- **Trying to fix a rejected push with `--force`.** A force push is also blocked on protected branches. Make a branch and a pull request.

Press `n` to move on.
