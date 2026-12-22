"""git-learn: interactive course for Git and GitHub on Mac (zsh) and Windows (WSL)."""

from pathlib import Path

try:
    from learn_engine import run
except ModuleNotFoundError:  # a clone from before the shared engine, updated with `git pull` only
    raise SystemExit("This update needs one more step. In the course folder, run:\n\n"
                     "  uv pip install -e .\n\nYour progress is kept.")
from verifier.shell import ShellVerifier

ROOT = Path(__file__).resolve().parent.parent

# Fixed identity and clock: seeded histories (and their hashes) are the same on every machine.
SEED_ENV = {
    "GIT_AUTHOR_NAME": "Sam Lee", "GIT_AUTHOR_EMAIL": "sam@example.com",
    "GIT_COMMITTER_NAME": "Sam Lee", "GIT_COMMITTER_EMAIL": "sam@example.com",
    "GIT_AUTHOR_DATE": "2026-01-05T10:00:00+0000", "GIT_COMMITTER_DATE": "2026-01-05T10:00:00+0000",
}

app = run(
    ROOT,
    name="git-learn",
    verifiers={"shell": ShellVerifier},
    skip_note="The GitHub exercises in stages 6, 7 and 11 build on each other in git-learn-practice.",
    cover="images/readme/readme_cover.png",
    playground=True,
    seed_env=SEED_ENV,
    workspace_state_dir=".course",
)

if __name__ == "__main__":
    app()
