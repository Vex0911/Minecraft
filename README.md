# Eaglercraft 1.12.2 — separated page and extracted client assets

This repository contains the separated HTML page shell, the original EPW bundle, and the files extracted from that bundle.

## Project layout

- `index.html` — page shell.
- `scripts/` — separated launch configuration, loader, and client bootstrap scripts.
- `assets/client-assets.epw` — EPW bundle used by the launcher.
- `assets/assets/` — extracted resource-pack files, including Minecraft textures, sounds, models, and metadata.
- `client/` — extracted client JavaScript, WebAssembly modules, launcher, icons, and debug data.
- `lang/` — extracted language resources.
- `resourcepacks/` — optional resource packs, including Fullbright and outlined ores.
- `ASSET-MANIFEST.txt` — manifest for extracted asset files.
- `SOURCE-MANIFEST.txt` — manifest for the separated page-shell files.
- `EXTRACTION_REPORT.json` — detailed extraction report.

## Notes

The extraction separates the original page scripts and unpacks the EPW container. It does not decompile WebAssembly into original Java source. The original EPW bundle is kept unchanged so its integrity checks continue to pass. The outlined ore textures are provided as a separate optional resource pack.

If the launcher reports an invalid EPW checksum, reload the page to fetch a current copy. To verify a downloaded bundle, its expected SHA-256 is `0b5190227441ffd0caabfbeab8f0ecd15dc3b4a1fe89b20f81483aa1ef64a048` (16,770,268 bytes).

To use the optional Fullbright pack, download `resourcepacks/fullbright.zip` and enable it from the in-game **Options → Resource Packs** screen. See `resourcepacks/README.md` for details. The outlined ore pack is `resourcepacks/outlined-ores.zip`.
