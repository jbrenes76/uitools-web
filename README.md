# UI Tools

A lightweight, English-language design studio for trying out a website’s visual choices before writing code. Intended address: **uitools.pod.do**.

## Studio

Navigation on the left, adjustments in the middle, and a live sample page on the right. The top bar switches between the editor and full-page preview and includes an **Inspiration Sources** menu. Each group can be opened directly, for example `?tool=components`.

- **Typography:** local font stacks, body/heading sizes, line height, heading weight, and tracking.
- **Colors:** palettes, separate light/dark settings, pattern ink and card surfaces, and contrast checks.
- **Backgrounds:** 100 lightweight SVG options (20 original families with five variations each), plus solid fill. Search, adjust and download them.
- **Components & blocks:** preview and insert buttons, cards, fields, one-panel layouts, two-panel layouts, and text with a visual. Remove inserted items without affecting the base page.
- **Motion & layout:** optional button effects that respect reduced motion, plus reading width and a phone-sized canvas.

## Run and contribute

No dependencies or build step. Run `python -m http.server 8080 --directory public` and open `http://localhost:8080`. Run `node --test test/engine.test.mjs` before submitting changes. Small PRs with screenshots of the affected tool or a reproducible test are welcome. Keep the interface in English; use original work or credit licensed contributions and preserve their license notices.

For Cloudflare Workers, connect the repo and deploy with `npx wrangler deploy` (no build command). Wrangler serves `public/`. The custom domain must also be attached to the Worker.

## Inspiration

[IT Tools](https://it-tools.tech/), [Pattern Monster](https://pattern.monster/), [Hero Patterns](https://heropatterns.com/), [MagicPattern](https://www.magicpattern.design/tools/css-backgrounds), [Uiverse](https://uiverse.io/), and [CodePen](https://codepen.io/). This repository does not copy the referenced pattern collections.

## License

[MIT](LICENSE). You may use, copy, and modify the original code and pattern designs while keeping the license notice.
