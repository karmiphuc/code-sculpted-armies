# Join src/ and assets/ into one offline HTML file.
# Usage: python tools/build.py OUT.html [--debug] [--src DIR]
# --debug exposes window.lab (the running app) and window.X(code) (eval inside the game's scope) for tests.
import sys, re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
args = sys.argv[1:]
debug = "--debug" in args
src = pathlib.Path(args[args.index("--src") + 1]) if "--src" in args else root / "src"
skip = {"--debug", "--src", str(src)} if "--src" in args else {"--debug"}
names = [a for a in args if a not in skip]
out = pathlib.Path(names[0]) if names else root / "out" / "game.html"
parts = sorted(p for p in src.iterdir() if p.suffix in (".js", ".html", ".css"))
text = b"\n".join(p.read_bytes() for p in parts)
if debug:
    hook = b"    let i = new LA();"
    assert text.count(hook) == 1, "app entry not found"
    text = text.replace(hook, b"    let i = new LA();window.lab=i;window.X=(code)=>eval(code);")
# Sounds, fonts and title pictures are not part of the kit: a missing file becomes an empty one. No soldier or building uses any.
def asset(m):
    f = root / "assets" / m.group(1).decode()
    return f.read_bytes() if f.exists() else b""
text = re.sub(rb"@@ASSET:([^@]+)@@", asset, text)
assert b"@@ASSET" not in text
out.parent.mkdir(parents=True, exist_ok=True); out.write_bytes(text); print(out, len(text))
