"""Render hand-drawn lesson images: python3 drawings/render.py [src.js ...]

Each drawings/src/<stage>/<lesson>/<name>.js becomes images/<stage>/<lesson>/<name>.png.
No args = render everything. First line may be `// size: 2000x1000` (default 2000x1000).
Needs `npm ci` in drawings/ and Google Chrome (or set CHROME=/path/to/chrome).
"""
import base64, os, re, subprocess, sys, tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
CHROME = os.environ.get("CHROME", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
rough = (HERE / "node_modules/roughjs/bundled/rough.js").read_text()
font = base64.b64encode((HERE / "node_modules/@fontsource/architects-daughter/files/architects-daughter-latin-400-normal.woff2").read_bytes()).decode()
helpers = (HERE / "helpers.js").read_text()


def render(src: Path) -> Path:
    code = src.read_text()
    m = re.match(r"//\s*size:\s*(\d+)x(\d+)", code)
    W, H = (int(m[1]), int(m[2])) if m else (2000, 1000)
    out = ROOT / "images" / src.relative_to(HERE / "src").with_suffix(".png")
    out.parent.mkdir(parents=True, exist_ok=True)
    html = f"""<!doctype html><meta charset=utf-8><style>@font-face{{font-family:hand;src:url(data:font/woff2;base64,{font})}}
html,body{{margin:0;background:#fff}} svg{{display:block;background:#fff}} text{{font-family:hand}}</style>
<svg id=s width={W} height={H} viewBox="0 0 {W} {H}"></svg>
<script>{rough}</script><script>const W={W},H={H};{helpers}
try{{ {code} }}catch(e){{document.title='JS ERROR: '+e}}</script>"""
    with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False) as f:
        f.write(html)
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
                    f"--window-size={W},{H}", "--virtual-time-budget=3000", f"--screenshot={out}", f"file://{f.name}"],
                   check=True, capture_output=True)
    os.unlink(f.name)
    return out


if __name__ == "__main__":
    srcs = [Path(a).resolve() for a in sys.argv[1:]] or sorted((HERE / "src").rglob("*.js"))
    for s in srcs:
        print("saved", render(s).relative_to(ROOT))
