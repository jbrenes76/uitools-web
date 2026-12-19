# Asset catalogs

The icon explorer downloads the local icon data on first use; the emoji explorer downloads its own local data separately. No external code, requests, or fonts are needed for either explorer.

- `icons.json`: 2,199 non-hidden canonical Lucide icons plus alias names. Source: [Iconify's Lucide mirror](https://github.com/iconify/icon-sets/blob/master/json/lucide.json) (Git blob `1a5336e041852fe3d466b80bdc38f3128757f476`). Upstream: [Lucide](https://github.com/lucide-icons/lucide). Body geometry is validated at rendering time; only simple SVG shapes and paint attributes are accepted. See [Lucide's ISC license and Feather notices](LICENSE-lucide.txt).
- `emoji.json`: 3,944 fully-qualified sequences (not separate or minimally qualified components) from [Unicode Emoji 17.0's emoji-test.txt](https://github.com/unicode-org/unicodetools/blob/main/unicodetools/data/emoji/17.0/emoji-test.txt), with English names, groups and subgroups. No artwork is bundled; your system supplies emoji glyphs. See [Unicode License v3](LICENSE-unicode.txt).

Run `node --test test/asset-explorers.test.mjs` to verify SVG serialization, rejected markup, and catalog counts.
