"""Build Huddle logo SVGs with text converted to outlines (macOS system fonts)."""
import sys
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

OUT = Path(sys.argv[1])
DIN = TTFont("/System/Library/Fonts/Supplemental/DIN Condensed Bold.ttf")

def avenir(style):
    for i in range(12):
        f = TTFont("/System/Library/Fonts/Avenir Next.ttc", fontNumber=i)
        if f["name"].getDebugName(4) == "Avenir Next " + style:
            return f
AVENIR = avenir("Demi Bold")

C = dict(green="#2F5D3A", pine="#1E3B27", toast="#9A6E42", oat="#F4EFE3",
         sage="#A8BC9C", biscuit="#E3C79A", ink="#1C1C1C")

def text_path(font, text, size, tracking, x, y, anchor="middle"):
    """Return (svg path d, width). tracking in px between letters."""
    gs, cmap = font.getGlyphSet(), font.getBestCmap()
    upm = font["head"].unitsPerEm
    s = size / upm
    names = [cmap[ord(ch)] for ch in text]
    adv = [font["hmtx"][n][0] * s for n in names]
    width = sum(adv) + tracking * (len(text) - 1)
    cx = {"middle": x - width / 2, "start": x}[anchor]
    d = []
    for n, a in zip(names, adv):
        pen = SVGPathPen(gs)
        gs[n].draw(TransformPen(pen, (s, 0, 0, -s, cx, y)))
        d.append(pen.getCommands())
        cx += a + tracking
    return " ".join(d), width

def symbol(fill):
    return f'''<g fill="{fill}">
  <path d="M200 150 C242 150 272 190 272 218 C272 244 246 250 200 250 C154 250 128 244 128 218 C128 190 158 150 200 150 Z"/>
  <circle cx="116" cy="146" r="24"/>
  <ellipse cx="94" cy="152" rx="9" ry="18" transform="rotate(18 94 152)"/>
  <ellipse cx="138" cy="152" rx="9" ry="18" transform="rotate(-18 138 152)"/>
  <circle cx="166" cy="96" r="28"/>
  <circle cx="232" cy="104" r="20"/>
  <circle cx="284" cy="148" r="23"/>
  <path d="M264 140 L266 112 L284 128 Z"/>
  <path d="M284 128 L302 112 L304 140 Z"/>
</g>'''

def svg(viewbox, body, bg=None):
    rect = f'<rect x="-1000" y="-1000" width="3000" height="3000" fill="{bg}"/>' if bg else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{viewbox}">{rect}{body}</svg>\n'

def stacked(mark, word, tag):
    w, _ = text_path(DIN, "HUDDLE", 78, 8, 200, 326)
    t, _ = text_path(AVENIR, "FOR THE WHOLE FAMILY", 16, 3.2, 200, 358)
    return symbol(mark) + f'<path d="{w}" fill="{word}"/><path d="{t}" fill="{tag}"/>'

def horizontal(mark, word, tag):
    # symbol (bbox ~85..307 x 68..250) scaled into left block
    w, ww = text_path(DIN, "HUDDLE", 112, 10, 270, 150, "start")
    t, tw = text_path(AVENIR, "FOR THE WHOLE FAMILY", 21, 4, 272, 190, "start")
    body = f'<g transform="translate(-60 -38) scale(0.95)">{symbol(mark)}</g>'
    body += f'<path d="{w}" fill="{word}"/><path d="{t}" fill="{tag}"/>'
    return body, 270 + max(ww, tw) + 24

STACK_VB = "50 46 300 332"
SYM_VB = "71 34 250 250"
files = {
    "huddle-logo-primary.svg": svg(STACK_VB, stacked(C["green"], C["green"], C["toast"])),
    "huddle-logo-reversed.svg": svg(STACK_VB, stacked(C["oat"], C["oat"], C["biscuit"])),
    "huddle-logo-mono-black.svg": svg(STACK_VB, stacked(C["ink"], C["ink"], C["ink"])),
    "huddle-symbol.svg": svg(SYM_VB, symbol(C["green"])),
    "huddle-symbol-reversed.svg": svg(SYM_VB, symbol(C["oat"])),
}
hb, hw = horizontal(C["green"], C["green"], C["toast"])
files["huddle-logo-horizontal.svg"] = svg(f"0 0 {hw:.0f} 230", hb)
hb2, _ = horizontal(C["oat"], C["oat"], C["biscuit"])
files["huddle-logo-horizontal-reversed.svg"] = svg(f"0 0 {hw:.0f} 230", hb2)
# favicon / app icon: oat symbol on green rounded square
files["favicon.svg"] = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">'
    f'<rect width="512" height="512" rx="112" fill="{C["green"]}"/>'
    f'<g transform="translate(256 256) scale(1.62) translate(-196 -159)">{symbol(C["oat"])}</g></svg>\n')

for name, content in files.items():
    (OUT / name).write_text(content)
    print(name)
print("horizontal width", round(hw))
