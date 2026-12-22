# Glossary

Terms this course and its docs use in one fixed sense. Engine terms (item, stage, verifier, hook) are defined in the [learn_engine glossary](https://github.com/marks-mentorships/learn_engine/blob/main/GLOSSARY.md).

## The course

**Course window**:
The terminal tab where `git-learn` runs and listens for keys.
_Avoid_: Course tab, CLI window

**Second tab**:
The terminal tab where the learner types Git commands.
_Avoid_: Work window, other terminal

**Playground folder**:
`playground/<id>/`, the learner's own copy of one exercise's starting repo. `x` builds it again.
_Avoid_: Sandbox, workspace

**Seed**:
`seed/<id>/`, the committed starting files of an exercise, with a `setup.sh` that builds its git history.
_Avoid_: Template, fixture

**Answer file**:
`answers/<id>.txt`, where the learner writes a name or a commit subject for a detective exercise.
_Avoid_: Solution file

**Reference solution**:
`tests/solutions/<id>.sh`, a script that brings a fresh playground folder to a passing state. Learners do not see it in the course.
_Avoid_: Answer, original

**Practice repo**:
`git-learn-practice`, the one private GitHub repo the learner creates in Stage 6 and uses again in Stages 7 and 11.
_Avoid_: Test repo, demo repo

**Local exercise**:
An exercise that needs only a playground folder, so the tests can solve it offline.
_Avoid_: Offline exercise

**GitHub exercise**:
An exercise checked with `gh` against the learner's own practice repo. It has no seed and no reference solution.
_Avoid_: Live exercise, remote exercise

## Git words

**Working tree**:
The files the learner sees and edits in a repo. This is Git's own term.
_Avoid_: Working folder, working directory

**Staging area**:
The changes chosen with `git add` for the next commit.
_Avoid_: Index, cache

**Merge commit**:
A commit with two parents, made when both branches have new commits.
_Avoid_: Join commit

**Pull request**:
A request on GitHub to merge one branch into another. PR for short.
_Avoid_: Merge request
