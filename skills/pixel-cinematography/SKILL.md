---
name: pixel-cinematography
description: >
  Direct and implement cinematic 16x16 / 480x270 pixel-art cutscenes in Phaser 3
  for Salma's Adventure: Dari Tiket Pulang ke Pelaminan. Use this for shot language, 2.39:1 letterbox
  framing, parallax camera motion, pixel lighting, color grading, split-screen
  WhatsApp/Video Call staging, and audio ducking. Inspired by fal-ai-community's
  cinematography skill, adapted for real-time 2D pixel-art game engines.
---

# Pixel-Art Cinematography Director (Phaser 3)

Use this skill whenever building or polishing a cutscene in **Salma's Adventure: Dari Tiket Pulang ke Pelaminan** (especially travel sequences, WhatsApp chats, Video Calls, and the Braja Mustika finale). Write concrete pixel-art visual direction—never generic "make it cinematic" instructions.

Load references as needed:
- `references/shot-language.md` — Shot sizes, parallax speeds, match cuts, and split-screen blocking at `480x270`.
- `references/lighting-and-palette.md` — Pixel dithering, practical light bands, `pvfx-foundry` blend modes, and hex palettes.

## SCLCAM Pixel-Art Directing Order

Define every cutscene beat using the **SCLCAM** build order adapted for Phaser 3:

1. **Subject:** Exact pixel sprites in frame (`Adzril`, `Salma`, `27Trans Bus`, `White Honda BR-V`, `Red Aerox 155cc`, `KRL Car`, `Nintendo 3DS`, `Pixel Phone`).
2. **Context:** Verified real-world Indonesian location, time of day, weather, and story milestone (`data/cinematics.json` & `assets/real_world_references/*.jpg`).
3. **Lens / Framing:** Virtual canvas `480x270` with animated `2.39:1` letterbox bars (`32px` top/bottom, `#0b090c`, `450ms Cubic.easeOut`), shot size (`wide_exterior`, `medium_two_shot`, `insert_closeup`, `split_screen`, `crane_down`).
4. **Camera Motion:** Integer-locked (`roundPixels: true`) `camera.pan()`, `camera.zoomTo()`, multi-layer parallax (`px/s`), or subtle `0.5px–1.0px` vehicle suspension bobbing.
5. **Atmosphere:** Practical lights (`lantern-glow`, `candle-flame`), weather (`rain`, `fog-bank`, `sunbeams`, `cloud-drift`), and passing headlight/streetlamp sweeps.
6. **Mood / Color:** Intentional hex grade per era (cool slate `lu_gue` vs. warm rose-gold `aku_kamu`, sunset highway amber, Mahogany & Gold `#4c3229` / `#bfa397` / `#d4af37` wedding finale).
7. **Audio & Pacing:** Duck BGM to `0.3` over `200ms` during Adzril's narrator VO (`public/audio/vo/<id>.mp3`), hold `350ms` silence on emotional reveals, layer diegetic foley at `0.2`.

## Non-Negotiable Technical Rules
- **100% Pixel Art:** Never mix smooth vector gradients, anti-aliased fonts, or photorealistic UI overlays into cutscenes. Even WhatsApp bubbles, Video Call frames, and the Jan 2027 calendar MUST be rendered on the `480x270` integer pixel grid.
- **Data-Driven Sequences:** Read all cutscene shot lists, parallax speeds, and foley cues from `public/data/cinematics.json`.
- **Graceful Skip:** Hold `[Space]` / `[E]` or tap Skip to fast-forward cleanly without breaking `relationshipMode` flags or Album unlocks.
