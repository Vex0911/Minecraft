# Eaglercraft Fullbright

`fullbright.zip` is a Minecraft 1.12.2 resource pack for this Eaglercraft client. It overrides the Eagler GLSL core fragment shader to bypass block lightmap and fixed-function ambient/diffuse darkening. Fog and texture colors remain unchanged.

## Install

1. Download `fullbright.zip`.
2. Open **Options → Resource Packs** in the client and add/select the ZIP.
3. Move the pack into the enabled column and confirm.

The shader override uses Eaglercraft's `eagler` resource namespace; other Minecraft clients may ignore it.

## Outlined ores

`outlined-ores.zip` replaces the diamond, emerald, gold, iron, lapis, nether quartz, and redstone ore textures with the outlined versions from the extracted asset folder. It is a separate Minecraft 1.12.2 resource pack; the original `assets/client-assets.epw` is not modified.

Install it the same way as Fullbright: download the ZIP, open **Options → Resource Packs**, add/select it, move it into the enabled column, and confirm.
