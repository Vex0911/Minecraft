# Eaglercraft 1.12.2 — separated page and extracted client assets

This repository contains the separated HTML page shell, the original EPW bundle, and the files extracted from that bundle.

## Project layout

- `index.html` — page shell.
- `scripts/` — separated launch configuration, loader, and client bootstrap scripts.
- `assets/client-assets.epw` — original embedded EPW bundle, preserved unchanged.
- `assets/assets/` — extracted resource-pack files, including Minecraft textures, sounds, models, and metadata.
- `client/` — extracted client JavaScript, WebAssembly modules, launcher, icons, and debug data.
- `lang/` — extracted language resources.
- `ASSET-MANIFEST.txt` — manifest for extracted asset files.
- `SOURCE-MANIFEST.txt` — manifest for the separated page-shell files.
- `EXTRACTION_REPORT.json` — detailed extraction report.

## Notes

The extraction separates the original page scripts and unpacks the EPW container. It does not decompile WebAssembly into original Java source. The original EPW is retained so the existing loader configuration remains available. Keep the directory structure intact when hosting the project.
