# Eaglercraft 1.12.2 — separated page and extracted client assets

This repository contains the separated HTML page shell, the original EPW bundle, and the files extracted from that bundle.

## Project layout

- `index.html` — page shell.
- `scripts/` — separated launch configuration, loader, and client bootstrap scripts.
- `assets/client-assets.epw` — EPW bundle used by the launcher.
- `assets/assets/` — extracted resource-pack files, including Minecraft textures, sounds, models, and metadata.
- `client/` — extracted client JavaScript, WebAssembly modules, launcher, icons, and debug data.
- `lang/` — extracted language resources.
- `resourcepacks/` — optional resource packs, including the Eaglercraft Fullbright pack.
- `ASSET-MANIFEST.txt` — manifest for extracted asset files.
- `SOURCE-MANIFEST.txt` — manifest for the separated page-shell files.
- `EXTRACTION_REPORT.json` — detailed extraction report.

## Notes

The extraction separates the original page scripts and unpacks the EPW container. It does not decompile WebAssembly into original Java source. Ore texture changes are synchronized in both the extracted resource files and the bundled EPW loaded by the game. Keep the directory structure intact when hosting the project.

To use the optional Fullbright pack, download `resourcepacks/fullbright.zip` and enable it from the in-game **Options → Resource Packs** screen. See `resourcepacks/README.md` for details.
