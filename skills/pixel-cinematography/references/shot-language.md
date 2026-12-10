# Pixel-Art Shot Language (480x270 Virtual Canvas)

| Shot Type | Framing at 480x270 | Phaser 3 Implementation | Used In |
| :--- | :--- | :--- | :--- |
| **Wide Establishing** | Full vehicle/landscape, subject 15–25% frame height | 3–4 `TileSprite` parallax layers (`3`, `18`, `42`, `130 px/s`) | Stage 04 (27Trans), Stage 06 & 12 (BR-V), Stage 08 (Batu) |
| **Medium Two-Shot** | Adzril & Salma side-by-side in cabin/cafe | `camera.zoomTo(1.25, 1200)` with `roundPixels: true` | Stage 04 cabin, Stage 05 Soekapi, Stage 10 Pane e Pane |
| **Insert Close-Up** | Single prop fills 50%+ of letterbox frame | Dedicated pixel art vignette (`croissant`, `rearview mirror`, `Jan 2027 calendar`, `Nintendo 3DS`) | Stage 04, Stage 12, Stage 25, Stage 27 |
| **Split-Screen** | Vertical `2px` `#0b090c` divider at `x = 240` | Dual Phaser cameras (`0,0,239,270` & `241,0,239,270`) with contrasting color grades | Stage 15 (1st Anniv), Stage 23 (Roblox/Minecraft LDR), Stage 25 (3rd Anniv) |
| **Diegetic Phone UI** | Centered `140x210` pixel phone bezel over darkened room | Typewriter WA bubbles + animated `...` typing indicator + clock tick `11:59 -> 12:00` | Stage 05 (7–8 Jan 2023 Language Shift) |
| **Crane Down / Pull-Back** | Vertical pan or gradual zoom-out revealing full venue | `camera.pan(x, y, 5000, 'Sine.easeInOut')` | Stage 24 (Stasiun Tanjung Barat), Stage 28 (Braja Mustika) |
