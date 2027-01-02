"""
Makes the app's fonts small: only the letters and the icons that are in use.

Run it again when an icon is used for the first time (the type checker tells you
that it is missing):  python3 scripts/make-fonts.py      needs: pip install fonttools
"""
import json
import re
from pathlib import Path

from fontTools import subset

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'assets/fonts'
GOOGLE = ROOT / 'node_modules/@expo-google-fonts'
ICONS = ROOT / 'node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons'

# All of Latin with its accents, and the marks that belong to good typesetting.
LETTERS = [*range(0x20, 0x7F), *range(0xA0, 0x250), *range(0x1E00, 0x1F00), *range(0x2010, 0x2045), 0x20AC, 0x2122, 0x2190, 0x2192, 0x2212]
FONTS = [
    ('cormorant-garamond', '500Medium', 'CormorantGaramond_500Medium'),
    ('cormorant-garamond', '500Medium_Italic', 'CormorantGaramond_500Medium_Italic'),
    ('cormorant-garamond', '600SemiBold', 'CormorantGaramond_600SemiBold'),
    ('eb-garamond', '400Regular', 'EBGaramond_400Regular'),
    ('eb-garamond', '400Regular_Italic', 'EBGaramond_400Regular_Italic'),
    ('eb-garamond', '500Medium', 'EBGaramond_500Medium'),
]


def cut(source: Path, target: Path, unicodes: list[int], features: list[str]):
    options = subset.Options(layout_features=features, hinting=False, notdef_outline=True)
    font = subset.load_font(str(source), options)
    cutter = subset.Subsetter(options)
    cutter.populate(unicodes=unicodes)
    cutter.subset(font)
    subset.save_font(font, str(target), options)
    print(f'{target.name}: {source.stat().st_size // 1024} -> {target.stat().st_size // 1024} kB')


OUT.mkdir(parents=True, exist_ok=True)
for family, weight, name in FONTS:
    cut(GOOGLE / family / weight / f'{name}.ttf', OUT / f'{name}.ttf', LETTERS, subset.Options().layout_features)

glyphs = json.loads((ICONS / 'glyphmaps/MaterialCommunityIcons.json').read_text())
words = {w for f in (ROOT / 'src').rglob('*.ts*') for w in re.findall(r"['\"]([a-z0-9]+(?:-[a-z0-9]+)*)['\"]", f.read_text())}
used = {name: glyphs[name] for name in sorted(words & glyphs.keys())}
(OUT / 'icons.json').write_text(json.dumps(used, indent=2) + '\n')
cut(ICONS / 'Fonts/MaterialCommunityIcons.ttf', OUT / 'icons.ttf', list(used.values()), [])
