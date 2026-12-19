# Additional open typefaces

The Font Explorer’s **More open fonts** collection ships the Regular (400) style
of these six families as WOFF. Glyphs and font names are unchanged from the source
font; browser synthesis/fallback is used for unbundled styles. The rest of the
Google Fonts catalog is separately indexed.

| Families | Version and source | License |
| --- | --- | --- |
| DejaVu Sans, DejaVu Serif, DejaVu Sans Mono | 2.37, [DejaVu Fonts](https://github.com/dejavu-fonts/dejavu-fonts/releases/tag/version_2_37), Debian `fonts-dejavu-core` files | [Bitstream Vera and public-domain changes](LICENSE-dejavu.txt) |
| Liberation Sans, Liberation Serif, Liberation Mono | 2.1.5, [Liberation Fonts](https://github.com/liberationfonts/liberation-fonts/releases/tag/2.1.5), Debian `fonts-liberation` files | [SIL Open Font License 1.1](LICENSE-liberation.txt) |

Website previews load a selected WOFF from the current site. Exported CSS and
HTML point to the public UI Tools Worker for these assets; for offline use,
download the WOFF alongside your own project, adjust the font URL, and keep its
notice. No system font installation is needed for online previews.
