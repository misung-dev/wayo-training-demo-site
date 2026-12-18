"""Assemble the offline presentation from its screen files."""
from pathlib import Path
from base64 import b64encode
import json

ROOT = Path(__file__).resolve().parent


def read(path):
    return (ROOT / path).read_text(encoding="utf-8").rstrip()


def inline(source, name, content):
    marker = f"<!-- {name} -->"
    if source.count(marker) != 1:
        raise ValueError(f"Expected one {marker} placeholder")
    return source.replace(marker, content)


def capture_images(directory):
    return json.dumps({
        path.stem: "data:image/png;base64," + b64encode(path.read_bytes()).decode("ascii")
        for path in sorted((ROOT / "assets" / directory).glob("*.png"))
    })


def build():
    screens = sorted((ROOT / "screens").glob("*/*.js"))
    screen_js = "\n\n".join(screen.read_text(encoding="utf-8").rstrip() for screen in screens)
    app = inline(read("app.js"), "screen-js", screen_js)
    app = inline(app, "manual-images", capture_images("biz-manual"))
    app = inline(app, "member-manual-images", capture_images("member-manual"))
    page = inline(read("shell.html"), "app-js", app)
    page = inline(page, "app-css", read("app.css"))
    for role in ("partner", "member"):
        page = inline(page, f"{role}-login", read(f"screens/{role}/login.html"))
    (ROOT / "index.html").write_text(page + "\n", encoding="utf-8")


if __name__ == "__main__":
    build()
