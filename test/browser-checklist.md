# Browser smoke check

Serve `public/` over local HTTP. Run these in a fresh tab before shipping UI changes.

- **Fonts:** Open Typography, search for IBM Plex Mono and assign it to Inline. Stage a suggested pairing and open its independent specimen. The canvas must not change until Apply. Block Google Fonts and check the system fallback and retry message.
- **Colors and backgrounds:** Check a complementary harmony and two pattern samples in a separate theme. Selecting or comparing a candidate must not mutate the canvas. Apply the choice and confirm it does. Verify that `#888888` on white passes for large text only.
- **Layout and motion:** Desktop, Tablet and Phone keep canvas widths of 1120, 768 and 390 CSS pixels. A width slider change should alter actual paragraph width. Confirm there is no horizontal page overflow at 320 px. Button effects must be still with reduced motion enabled.
- **Components:** Insert two cards and a two-panel block; remove one insert. Hide and restore the editor, and switch to the full-page view without clearing the remaining inserts.
- **Assets:** Search for Arrow right in Icons and U+1F600 in Emoji. Confirm SVG, emoji and clipboard-denied fallback. On a small screen open the tools grid with the keyboard, dismiss it with Escape, and verify focus returns to the grid button.
- **Exports:** Open the downloaded SVG independently. Open the downloaded example HTML at 320 px with the network disconnected. Check the selected theme and inserted blocks. Insert a square button and a 24 px card, then change the editor radius. Verify both keep their own corners in the download; Google-hosted faces should fall back locally.

- **Composer columns:** At 1440 and 1920 px, the rail, editor and preview take 10%, 40% and 50% of the width after gaps. On narrower desktops the rail stays at least 120 px. Test Typography and Colors at 1024 px, then hide/show the rail and editor and return from the full-page view. At 390 px the panels stack without horizontal overflow.

- **Pattern Explorer:** Open `/?tool=backgrounds&explore=patterns`. Try searching for Malecón without the accent, favoriting a mosaic, reloading, filtering by Favorites, changing both colors, expanding, hiding the controls and returning with Escape. Check that closing discards the draft, applying transfers the selected theme, and SVG and CSS match the preview. Test the mobile Edit and Done controls at 320 px and switch Pattern only on and off in Composer.

- **Navigation and state** — Insert a card and switch through all eight explorers. Check that the same toolbar remains, the URL and title match the selected tool, and the card survives Back, Forward, and return to Composer. Test the tools grid at 320 and 390 px. Switch quickly between panels as catalogs load.
- **Apply and export** — Apply a font, dark palette, pattern, layout, and motion in sequence. Confirm each lands in the appropriate Composer editor and earlier choices remain. Check the downloaded page at phone and desktop widths. On mobile, open the preview editor from each explorer and verify the Apply control is reachable.
