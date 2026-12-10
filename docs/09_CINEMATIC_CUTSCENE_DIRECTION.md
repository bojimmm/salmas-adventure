# Pixel-Art Cinematic Cutscene Direction Bible (Director's Cut)
## Salma's Adventure: Dari Tiket Pulang ke Pelaminan

**Visual Philosophy:** 100% authentic **16x16 / 480x270 pixel art** inspired by *A Space for the Unbound*, *To the Moon*, and *Coffee Talk*. Every travel sequence, WhatsApp chat, and Video Call is directed like an indie pixel-art film—using animated letterbox bars, multi-layer parallax, intentional camera choreography, pixel-dithered lighting, and timed audio beats.

---

## Global Pixel-Art Cinematic Grammar (Phaser 3 Rules)
1. **Cinema Letterbox (`2.39:1`):** Ease two `#0b090c` bars (32px top, 32px bottom) into `480x270` over `450ms` (`Cubic.easeOut`) whenever a cinematic cutscene begins; ease out on return to gameplay.
2. **Integer Camera Choreography:** Use `camera.pan()` and `camera.zoomTo()` with `roundPixels: true` so pixel art never shimmers. Subtle `0.5px` micro-bobbing simulates bus/car/KRL suspension.
3. **Pixel Lighting & Atmosphere:** Layer `pvfx-foundry` overlays (`rain`, `sunbeams`, `lantern-glow`, `cloud-drift`) with `ADD` or `MULTIPLY` blend modes and dithered vignette frames.
4. **Audio Direction:** Drop BGM to `30%` over `200ms` during Adzril's narrator VO, while keeping diegetic pixel foley (bus diesel hum, highway wind, WA typing tick, KRL door chime) at `20%`.

---

## Scene-by-Scene Director's Shot Lists

### 1. Stage 04 — Bus 27Trans: Malang -> Bogor (Night Highway Cutscene)
- **Mood & Palette:** Cozy midnight indigo (`#11182c`), warm amber reading lamp (`#f5d796`), sodium-vapor toll lights (`#ff9e44`).
- **Shot 1 (Wide Establishing, 4s):** Side-view exterior of the pixel-art **27Trans** sleeper/executive bus cruising right-to-left across a 3-layer parallax night highway (stars/mountains `4 px/s`, silhouettes of Javanese trees `18 px/s`, glowing toll-road lampposts zipping past at `95 px/s`).
- **Shot 2 (Match Cut -> Cabin Interior, 8s):** Cut inside the bus cabin. Adzril and Salma sit by the rain-streaked pixel window. Warm overhead lamp flickers gently (`lantern-glow`). Passing highway streetlights sweep golden light bands across their faces every `2.5s`.
- **Shot 3 (Insert Close-Up, 3s):** Pixel close-up of a **27Trans croissant** being split in half + wired earphones shared between them.
- **Shot 4 (Dialogue & Fade):** `lu–gue` banter plays while Salma leans against the window. Narrator VO wraps over a slow fade-to-black as the "BOGOR — EXIT" pixel sign drifts past.

### 2. Stage 05 — Soekapi Ciapus -> Midnight WhatsApp Shift (7–8 Jan 2023)
- **Mood & Palette:** Pine-forest golden hour (`#3e6b48`, `#f4c97a`) transforming into midnight bedroom glow (`#1b2438` -> warm rose-gold `#f7c6c7`).
- **Shot 1 (Slow Dolly-In, 5s):** Afternoon at **Soekapi, Ciapus**—`sunbeams` slant through pixel Norfolk pines with Gunung Salak in the background. Slow camera push-in on Adzril & Salma clinking iced coffees.
- **Shot 2 (Time-Lapse Match Cut, 2s):** Sun drops behind Gunung Salak; pixel sky dithers from amber to deep midnight blue.
- **Shot 3 (Diegetic Pixel Phone UI, 12s):** Camera frames a glowing pixel-art smartphone screen held in a dark room. Real WhatsApp-style bubbles appear with authentic timing:
  - Status bar ticks `11:50 PM` -> `11:59 PM` -> **`12:00 AM`**.
  - Animated `sedang mengetik...` dots build playful tension before *"emang kita pacaran sal?"* and *"yaudah iyaa pacaran"*.
- **Shot 4 (The Language-Shift Climax):** On *"kan km pacarnya"*, fire `round_heart_burst_001` from the phone screen; the entire UI border smoothly crossfades from cool `lu_gue` slate-blue to warm `aku_kamu` rose-gold!

### 3. Stage 06 — Road Trip Bogor -> Malang (White Honda BR-V, Trans-Java Toll)
- **Mood & Palette:** Crisp morning sky (`#6fa8dc`), clean white BR-V (`#f4f6f9`), emerald Javanese rice fields (`#5d8c52`).
- **Shot 1 (Tracking Shot, 6s):** Side-scrolling pixel tracking shot of Adzril's **white Honda BR-V** cruising along Tol Trans-Jawa (`1px` road-bump cycle every `0.4s`). 4-layer parallax: distant volcanoes (`3 px/s`), clouds (`8 px/s`), green sawah & rest-area arches (`42 px/s`), foreground guardrails & KM markers (`130 px/s`).
- **Shot 2 (Dashboard Cut-In, 4s):** Pixel interior view over the steering wheel—windshield shows scrolling highway clouds, little pixel cassette/playlist widget bouncing on the dashboard, Salma handing Adzril a drink from the passenger seat.
- **Shot 3 (Time Progression):** Sky palette smoothly shifts Morning Blue -> Noon -> Warm Afternoon as pixel signs flash `CIKAMPEK` -> `SEMARANG` -> `SOLO` -> `MALANG`.

### 4. Stage 12 — Pulang ke Bogor via Tol Malang–Bogor (White Honda BR-V Sunset)
- **Mood & Palette:** Bittersweet golden-hour orange (`#e09f3e`), dusty violet horizon (`#546a7b`), glowing red taillights.
- **Shot 1 (Rear-View Mirror Insert, 4s):** Pixel close-up of the BR-V's rear-view mirror reflecting the shrinking silhouette of Malang's mountains and Tugu Malang in warm sunset haze.
- **Shot 2 (Side Tracking Shot, 7s):** The white Honda BR-V—its rear window visibly stacked with pixel cardboard boxes & suitcases—cruises west into a giant dithered pixel sunset (`sunbeams` + `cloud-drift`).
- **Shot 3 (Quiet Dialogue Beat):** BGM strips down to solo electric piano as Salma says *"engga kerasa ya sayang, habis ini kita pulang ke Bogor."*

### 5. Stage 15 — 1st Anniversary: WhatsApp & Video Call (7 Jan 2024)
- **Mood & Palette:** Split-screen contrast—Left (Adzril): warm desk lamp (`#f4c97a`) with stacked work papers; Right (Salma): soft cool bedroom blue (`#457b9d`).
- **Shot 1 (Split-Screen Establishing, 4s):** Vertical `2px` pixel divider splits the `480x270` canvas. Both stare at their phones; a small wall calendar shows **`7 JAN 2024`**.
- **Shot 2 (Pixel Video Call Overlay, 8s):** A cozy pixel-art video-call window pops center-screen with subtle scanlines, signal bars, and tiny `00:42:18` call timer. Typing bubbles and sincere apologies play out before Salma's heartfelt 1st anniversary message lands with a gentle `round_heart_burst_001`.

### 6. Stage 23 — Mabar Roblox & Minecraft LDR Nights (Jun–Sep 2025)
- **Mood & Palette:** Cozy neon-lit midnight (`#1b263b`, `#5ce1e6`, `#ff8fa3`).
- **Shot 1 (Map Bridge Transition, 3s):** Pixel map of Sumatra–Java lights up a glowing dashed arc connecting **Muara Enim** and **Bogor**.
- **Shot 2 (Split-Screen Gaming, 6s):** Left: Adzril with headset in Muara Enim; Right: Salma smiling with her **new pixel gamepad** in Bogor. Above them, a shared blocky pixel mini-screen animates their characters running together with `directional_music_burst_001` soundwaves.

### 7. Stage 24 — KRL Desek-Desekan & Stasiun Tanjung Barat (2025–2026)
- **Mood & Palette:** Commuter crimson (`#c1121f`), warm station fluorescent (`#fdf0d5`), rainy evening blue (`#2b3d54`).
- **Shot 1 (Packed KRL Interior, 5s):** Side-view inside a red-and-white pixel KRL car packed with silhouettes (`desek-desekan`). Hanging hand-straps sway rhythmically; window frames flash rhythmic dusk city lights + `rain` streaks.
- **Shot 2 (Platform Pull-Back, 6s):** Cut to **Stasiun Tanjung Barat** platform (`09_stasiun_tanjung_barat.jpg` palette). Adzril hoists his backpack for the bus at Terminal Kampung Rambutan; Salma waves beneath the station roof lamp as the camera slowly pulls back along the skybridge.

### 8. Stage 25 — 3rd Anniversary LDR & Prabowo '+10 Hari' Joke (7 Jan 2026)
- **Mood & Palette:** Warm video-call glow + crisp cream calendar paper (`#fff8e7`) with bold red marker (`#e63946`).
- **Shot 1 (LDR Video Call, 5s):** Split-screen video call celebrating 3 years (`7 JAN 2026`).
- **Shot 2 (Comedic Calendar Insert, 6s):** Hard cut to a full-screen pixel-art calendar of **JANUARI 2027**. Red circle lands on **Kamis, 7** -> `question` icon pops + subtle record-scratch SFX -> Adzril's comedic `+10 HARI` stamp bounces across the grid (`7 -> 17`), slamming onto **Minggu, 17 Januari 2027** with `round_firework_burst_001`!

### 9. Stage 28 — Finale: Braja Mustika Pelaminan (Sunday, 17 Jan 2027)
- **Mood & Palette:** Wedding signature **Mahogany Espresso (`#4c3229`)**, **Dusty-Taupe (`#bfa397`)**, **Warm Gold (`#d4af37`)**.
- **Shot 1 (Crane Down, 5s):** Camera starts high on the floral entrance pergola, slowly panning down into the glowing Rotunda Foyer lined with pixel Polaroids from all 28 stages.
- **Shot 2 (Final Walk & Pull-Back, 10s):** Letterbox bars gently ease in. Adzril & Salma walk hand-in-hand up to the **pelaminan**. Petals and golden `lantern-glow` drift upward as the camera widens to frame family and friends cheering -> fade to pixel-art end credits.
