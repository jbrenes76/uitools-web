# UI Tools

A lightweight, English-language design studio for making web design decisions quickly. Change the page in the editor, or open a decision aid without changing the design. Intended address: **uitools.pod.do**.

## Composer and the explorers

Use the toolbar to switch panels. On narrow screens, open the grid next to the workspace title. Each explorer has a direct URL such as `/?explore=fonts`. The eight routes are `patterns`, `fonts`, `colors`, `layouts`, `motion`, `icons`, `emoji`, and `characters`.

Composer stays open in the current tab while you browse. **Apply to Composer** commits a draft and opens its settings. Switching panels without applying discards the draft. Bookmarks reopen a tool, while the actual design is local to the page until you export it. **Tools** and **Editor** toggle independently. **Preview only** hides both, and Escape restores the previous arrangement.

Font Explorer offers role assignments, sample text, and pairings. Choose a font or **Load samples** to request Google previews. Color Explorer includes paired light and dark themes, contrast, harmonies, and local image sampling. Layout Explorer applies responsive grids to your page while keeping its inserted blocks. Motion Explorer previews the transform, timing, and duration used by the demo and the exported styles.

## Working in Composer

- **Typography**: search Google Fonts by name, browse by category or writing system, assign different heading/body/inline roles, and test pairings. Type scale changes sizes, spacing, line height, and heading weight. System fonts work without network access; Google font files are requested only when you explicitly preview or apply a font.
- **Colors**: edit the active Light or Dark theme, apply a two-theme preset, compare and copy color harmonies or tints, and check contrast against the actual opaque text surface or button fill. Exploring a swatch does not change the canvas until you apply it.
- **Backgrounds**: browse 506 SVG patterns in 11 collections, plus a solid fill. Use **Pattern only** to hide the sample page, or launch **Pattern Explorer** at `/?tool=backgrounds&explore=patterns`. Search by name or collection, shuffle, save favorites on this device, or compare patterns in either Composer theme. Adjust ink, background, scale and intensity in isolation. **Apply to Composer** transfers those choices to the selected theme. **Copy CSS** and **Download SVG** export the draft directly.
  - On a phone, tap **Edit** to adjust or export a pattern and **Done** to return to browsing. Tap the large swatch for full screen, then tap the pattern to hide or show controls.
  - Keyboard shortcuts outside form fields include **/** to search, **←** and **→** to browse, **F** to expand, and **Escape** to close the full-screen pattern.
- **Components & blocks**: preview and insert a button, a card or a field, or build the page from one-panel, two-panel, and text-plus-visual blocks. These edits stay in the current tab.
- **Motion**: choose short hover/focus effects or press feedback; the canvas and exported CSS honor reduced motion.
- **Layout**: change the page frame, reading line length, alignment, padding, and vertical spacing. Use the live preview toolbar to compare Desktop (1120 px), Tablet (768 px) and Phone (390 px). The canvas keeps the chosen width and scales to fit its panel; use **View full page** for a larger view.
- **Icon, Emoji, and Character Explorers**: use the top bar to find an SVG icon, emoji, or special character to copy. Character samples use the current inline font. These catalogs do not modify the live page.

Use **Copy CSS** to bring the styles into a project, **Download SVG** for the current pattern, or **Download example HTML** to save the edited sample and its styles as a single file. It needs no app server. Applied Google fonts still need internet access; if unavailable, the file uses its fallback fonts. In copied CSS, use a `.ui-page` wrapper with `.ui-panel` for the reading surface and `data-theme="dark"` or `data-theme="light"` to select the theme.

## Run and contribute

No dependencies or build step. Run `python -m http.server 8080 --directory public` and open `http://localhost:8080`. Run `node --test test/*.test.mjs` before opening a PR. Small PRs with a screenshot or a reproducible test are welcome; see [Contributing](CONTRIBUTING.md). Keep the interface in English and preserve notices for third-party data.

On Cloudflare Workers, connect the repo and deploy with `npx wrangler deploy`. Wrangler serves the static `public/` directory. Attach the custom domain to the Worker separately.

## Inspiration and licenses

[IT Tools](https://it-tools.tech/), [Pattern Monster](https://pattern.monster/), [Hero Patterns](https://heropatterns.com/), [MagicPattern](https://www.magicpattern.design/tools/css-backgrounds), [Uiverse](https://uiverse.io/), and [CodePen](https://codepen.io/) inspired the tools. UI Tools does not copy their pattern collections.

The original app and designs use the [MIT license](LICENSE). The explorer catalogs retain their own source notices. Google Fonts uses its individual font licenses; the project ships a metadata index, not the font binaries.
