"""Per-item content checks, read straight from curriculum.yaml (no platform filter).

Parametrized by item id, so `pytest -k "git_init or add_commit"` checks just those items.
"""

import re
from pathlib import Path

import pytest
import yaml

from build_lessons import render
from quiz.loader import _load_topic_at

ROOT = Path(__file__).resolve().parent.parent
STAGES = yaml.safe_load((ROOT / "curriculum.yaml").read_text())["stages"]
ITEMS = [item for stage in STAGES for item in stage["items"]]
IDS = {item["id"] for item in ITEMS}
IMG = re.compile(r"!\[([^\]]*)\]\(([^)]+)\)")
MIN_DRAWINGS = 3


def _lesson_md(item: dict) -> Path:
    return (ROOT / (item.get("lesson") or item["file"])).with_suffix(".md")


@pytest.mark.parametrize("item", ITEMS, ids=[i["id"] for i in ITEMS])
def test_item_files(item):
    pages = [item.get("lesson") or item["file"]] + ([item["exercise"]] if item["type"] == "exercise" else [])
    for page in pages:
        html = ROOT / page
        assert html.with_suffix(".md").is_file(), f"missing {html.with_suffix('.md').relative_to(ROOT)}"
        assert html.is_file(), f"missing {page}: run python3 build_lessons.py"
        assert html.read_text() == render(html.with_suffix(".md")), f"{page} is out of date: rebuild it"
    if item["type"] == "exercise":
        hints = (ROOT / item["hints"]).read_text()
        assert hints.count("## Hint") >= 3, f"{item['hints']} needs 3 hints"
        assert item.get("shell_checks", {}).get("rules"), "exercise has no shell_checks rules"
        for rule in item["shell_checks"]["rules"]:
            assert rule.get("message"), f"rule {rule.get('type')} has no message"


@pytest.mark.parametrize("item", ITEMS, ids=[i["id"] for i in ITEMS])
def test_lesson_drawings(item):
    md = _lesson_md(item)
    images = IMG.findall(md.read_text())
    assert len(images) >= MIN_DRAWINGS, f"{md.relative_to(ROOT)} has {len(images)} drawings, want {MIN_DRAWINGS}+"
    for alt, src in images:
        assert alt.strip(), f"image {src} has no alt text"
        assert (md.parent / src).resolve().is_file(), f"{md.relative_to(ROOT)}: image not found: {src}"


QUIZZED = [i for i in ITEMS if i.get("quiz")]


@pytest.mark.parametrize("item", QUIZZED, ids=[i["id"] for i in QUIZZED])
def test_quiz(item):
    topic = _load_topic_at(ROOT / item["quiz"], item["id"])
    assert topic, f"missing {item['quiz']}"
    assert 8 <= len(topic.questions) <= 12, f"{item['quiz']} has {len(topic.questions)} questions, want 8-12"
    letters, longest, multi = set(), [], 0
    for q in topic.questions:
        assert q.related_item in IDS, f"{q.id}: related_item {q.related_item!r} is not an item id"
        if q.type == "multiple_choice":
            assert q.answer in q.options, f"{q.id}: answer {q.answer!r} is not an option"
            if len(q.options) > 2:
                letters.add(q.answer)
                multi += 1
                lens = {k: len(str(v)) for k, v in q.options.items()}
                if all(lens[q.answer] > n for k, n in lens.items() if k != q.answer):
                    longest.append(q.id)
    assert len(letters) > 1 or not letters, f"{item['quiz']}: every answer is {letters}, vary the letter"
    # the right option being the longest is a tell; allow it about as often as chance would
    assert len(longest) <= multi // 4, f"{item['quiz']}: right option is the longest in {longest}, even out the lengths"
