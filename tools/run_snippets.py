#!/usr/bin/env python3
"""Run every python example of the chapters and compare what it prints with the text block below it.

usage: python3 tools/run_snippets.py --check      fail if a page shows something else
       python3 tools/run_snippets.py --write      put the real output below each example
Needs the packages in requirements.txt. A block runs alone, so it must import what it uses. "# no-run" on the first line skips it.
"""
import concurrent.futures as cf, pathlib, re, subprocess, sys
R = pathlib.Path(__file__).resolve().parent.parent
PAT = re.compile(r"^```python\n(.*?)^```\n(?:\n?```text\n(.*?)^```\n)?", re.S | re.M)
NUM = re.compile(r"(?<![\w])[-+]?\d+\.?\d*(?:e[-+]?\d+)?")
def same(a, b):
    """equal text, and numbers equal up to the last digits, which differ between machines"""
    x, y = NUM.findall(a), NUM.findall(b)
    return re.sub(r"\s+", " ", NUM.sub("#", a)) == re.sub(r"\s+", " ", NUM.sub("#", b)) and all(abs(float(p) - float(q)) <= 1e-9 + 1e-6 * abs(float(q)) for p, q in zip(x, y))
def go(job):
    f, m = job
    if m[1].startswith("# no-run"): return f, m, None, ""
    p = subprocess.run([sys.executable, "-W", "ignore", "-c", m[1]], capture_output=True, text=True, timeout=120)
    return f, m, "\n".join(x.rstrip() for x in p.stdout.rstrip().split("\n")), p.stderr[-600:] if p.returncode else ""
def main():
    write = "--write" in sys.argv; files = sorted((R / "chapters").rglob("*.md")); txt = {f: f.read_text(encoding="utf-8") for f in files}; bad = 0
    with cf.ThreadPoolExecutor(4) as ex: res = list(ex.map(go, [(f, m) for f in files for m in PAT.finditer(txt[f])]))
    for f in files:
        t, out, pos = txt[f], [], 0
        for g, m, o, err in res:
            if g != f: continue
            if err: print("ERROR", f.name, err); bad += 1; continue
            if o is None: continue
            if write: out += [t[pos:m.start()], f"```python\n{m[1]}```\n" + (f"\n```text\n{o}\n```\n" if o else "")]; pos = m.end()
            elif not same((m[2] or "").rstrip(), o): print("DIFFERS", f.name, "\n--- page\n" + (m[2] or "(nothing)") + "\n--- run\n" + o); bad += 1
        if write and out: f.write_text("".join(out) + t[pos:], encoding="utf-8")
    print(f"{len(res)} examples, {bad} problems"); return 1 if bad else 0
if __name__ == "__main__": sys.exit(main())
