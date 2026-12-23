#!/usr/bin/env python3
"""Turn the figures of assets/figures (drawn by scripts/figures) into inline drawings that follow the theme of the site.

Reads <name>-light.svg, replaces its fixed palette by the CSS variables of the site and writes _includes/figs/<name>.svg.
GitHub keeps showing the light and dark files.   usage: python3 tools/themed_figures.py
"""
import pathlib, re
R = pathlib.Path(__file__).resolve().parent.parent; src, out = R / "assets/figures", R / "_includes/figs"
MAP = {"#fcfcfb": "var(--surface)", "#0b0b0b": "var(--ink)", "#52514e": "var(--ink-2)", "#898781": "var(--ink-3)", "#e1e0d9": "var(--rule)", "#c3c2b7": "var(--ink-4)", "#f0efec": "var(--sunk)",
       "#2a78d6": "var(--c1)", "#eb6834": "var(--c5)", "#1baf7a": "var(--c2)", "#eda100": "var(--c4)", "#e87ba4": "var(--c6)", "#008300": "var(--c3)", "#6250d6": "var(--c6)", "#e34948": "var(--c5)", "#0ca30c": "var(--c3)", "#d03b3b": "var(--c5)"}
RAMP = ["#fcfcfb", "#cde2fb", "#86b6ef", "#3987e5", "#256abf", "#184f95", "#0d366b"]
rgb = lambda h: [int(h[i:i + 2], 16) for i in (1, 3, 5)]
def ramp(h):
    """how deep a colour lies in the blue ramp of the filled contours, 0 to 100"""
    best = (1e9, 0)
    for i in range(6):
        a, b = rgb(RAMP[i]), rgb(RAMP[i + 1])
        for t in range(0, 21):
            d = sum((x + (y - x) * t / 20 - z) ** 2 for x, y, z in zip(a, b, rgb(h)))
            best = min(best, (d, (i + t / 20) / 6 * 100))
    return best if best[0] < 300 else None
out.mkdir(parents=True, exist_ok=True); n = 0
for f in sorted(src.glob("*-light.svg")):
    name = f.name[:-10]; t = f.read_text(encoding="utf-8"); dark = (src / f"{name}-dark.svg").read_text(encoding="utf-8")
    vb = re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', t); body = t[t.index("<g id="):]; body = body[:body.rindex("</svg>")]
    defs = re.search(r"<defs>\s*<style.*?</defs>", t, re.S)
    body = re.sub(r"<metadata>.*?</metadata>", "", body, flags=re.S)
    def col(m):
        h = m[0].lower()
        if h in MAP: return MAP[h]
        if h == "#ffffff": return h
        r = ramp(h); return f"color-mix(in oklab,var(--c1) {r[1]:.0f}%,var(--surface))" if r else h
    body = re.sub(r"#[0-9a-fA-F]{6}\b", col, body)
    # pictures: one for light themes and one for dark ones
    di = iter(re.findall(r'<image [^>]*?xlink:href="([^"]+)"', dark))
    def im(m):
        d = next(di, None); s = m[0].replace("<image ", '<image class="im-l" ', 1)
        return s + (re.sub(r'xlink:href="[^"]+"', f'xlink:href="{d}"', m[0]).replace("<image ", '<image class="im-d" ', 1) if d else "")
    body = re.sub(r"<image [^>]*?/>", im, body, flags=re.S)
    keep = set(re.findall(r'(?:url\(#|xlink:href="#)([\w-]+)', body)); body = re.sub(r' id="([^"]+)"', lambda m: m[0] if m[1] in keep else "", body)
    body = re.sub(r"(?<=\d\.)(\d)\d{3,}(?=[\" ,)])", r"\1", body) if False else body
    body = re.sub(r"\n\s*", "\n", body).replace("\n", " ")
    alt = ""
    s = f'<svg class="mf" viewBox="0 0 {vb[1]} {vb[2]}" style="max-width:{float(vb[1]) * 1.45:.0f}px" role="img" aria-label="{{{{ alt | escape }}}}" xmlns:xlink="http://www.w3.org/1999/xlink" stroke-linejoin="round" stroke-linecap="butt">{body}</svg>\n'
    (out / f"{name}.svg").write_text(s, encoding="utf-8"); n += 1
print(n, "figures")
