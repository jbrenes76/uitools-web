# Contributing to UI Tools

Start with a small web-design decision someone needs to make. An explainer or comparison should not edit the canvas on its own; give it an explicit **Apply** or **Insert** action. Preserve the three-column workflow and keep preview controls with the preview.

1. Serve `public/` with `python -m http.server 8080 --directory public`.
2. Run `node --test test/*.test.mjs`.
3. Try your feature with a keyboard, both themes, and a roughly 320 px screen. Check any downloaded file separately from the app. Include a screenshot or short reproduction when opening a PR.
4. Keep controls and documentation in English. Prefer small local assets and static HTML/CSS/JS. If a catalog or example relies on third-party work, include its source, version, and required notices. Never add API keys or font binaries just to show a specimen.

Good contributions: a clearer font pairing explanation, an original seamless SVG tile, a more useful color comparison, or a tested block that teaches one layout concept.
