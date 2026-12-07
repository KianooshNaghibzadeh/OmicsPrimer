"""Inline src/data.js and src/app.js into src/shell.html and write index.html."""
from pathlib import Path

root = Path(__file__).parent
shell = (root / "src" / "shell.html").read_text(encoding="utf-8")
data = (root / "src" / "data.js").read_text(encoding="utf-8")
app = (root / "src" / "app.js").read_text(encoding="utf-8")
out = shell.replace("/*DATA*/", data).replace("/*APP*/", app)
(root / "index.html").write_text(out, encoding="utf-8")
print(f"index.html written ({len(out):,} characters)")
