"""Generate UI-focused Unicode tables from UnicodeData.txt (Unicode 17.0)."""
import json
import pathlib
import sys

BLOCKS = {
    "Arrows": [(0x2190, 0x21FF), (0x27F0, 0x27FF), (0x2900, 0x297F), (0x2B00, 0x2B11), (0x2B30, 0x2B4C), (0x1F800, 0x1F8FF)],
    "Punctuation & spaces": [(0x2010, 0x2027), (0x2030, 0x205E), (0x2E00, 0x2E5F)],
    "Math & logic": [(0x2200, 0x22FF), (0x27C0, 0x27EF), (0x2980, 0x2AFF)],
    "Science & units": [(0x0370, 0x03FF), (0x2100, 0x214F), (0x2070, 0x209F), (0x2150, 0x2189), (0x2300, 0x2306), (0x23B0, 0x23B6)],
    "Geometric shapes": [(0x25A0, 0x25FF), (0x2B12, 0x2B2F), (0x2B50, 0x2B59), (0x1F780, 0x1F7FF)],
    "Box drawing": [(0x2500, 0x257F)],
    "Blocks, bars & shades": [(0x2580, 0x259F), (0x1FB00, 0x1FBFF)],
    "UI marks & controls": [(0x2307, 0x232B), (0x237E, 0x239A), (0x23CE, 0x23FF), (0x2600, 0x26FF), (0x2700, 0x27BF)],
    "Accent marks & letters": [(0x00C0, 0x024F)],
    "Currency & rights": [(0x20A0, 0x20CF)],
    "Enclosed letters & numbers": [(0x2460, 0x24FF)],
    "Braille patterns": [(0x2800, 0x28FF)],
}
skipped_categories = {"Cc", "Cf", "Cn", "Co", "Cs", "Mn", "Mc", "Me"}
ucd = [line.split(";") for line in pathlib.Path(sys.argv[1]).read_text(encoding="utf8").splitlines()]
data = {}
for group, ranges in BLOCKS.items():
    rows = []
    for row in ucd:
        cp = int(row[0], 16)
        if row[2] in skipped_categories or row[1].startswith("<") or not any(a <= cp <= b for a,b in ranges):
            continue
        if group == "Accent marks & letters" and not row[2].startswith("L"):
            continue
        rows.append([row[0], row[1].lower()])
    data[group] = rows
pathlib.Path(sys.argv[2]).write_text("// Generated from UnicodeData 17.0.0; see asset-catalogs/README.md.\nexport default "+json.dumps(data, separators=(",", ":"), ensure_ascii=True)+";\n")
