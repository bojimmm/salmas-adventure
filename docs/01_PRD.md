# Product Requirements Document (PRD)
## Salma's Adventure: Dari Tiket Pulang ke Pelaminan

**Role Split:** Architect (Design, Narrative, Stage Bible, Data Schemas) -> AI Studio / Antigravity (Web Engineering & Asset Integration)  
**Target Release:** Pre-Wedding / Wedding Day Keepsake (**Sunday, 17 January 2027**)  
**Target Playtime:** **90–120 minutes** (~1.5–2 hours across 28 cohesive stages, with `localStorage` auto-save and Chapter Select)  
**In-Game Language:** **Bahasa Indonesia** (authentic casual *Malang/Bogor/Jakarta* voice)  
**Voiceover Direction:** **Single Custom Voice — Adzril as First-Person Narrator** (pre-generated offline via ElevenLabs API)  
**Platform:** **100% Web-Based** (Desktop + Mobile browser via link / QR code)

---

## 1. Product Vision
*Salma's Adventure: Dari Tiket Pulang ke Pelaminan* is a cozy 16x16 pixel-art narrative RPG told from **Adzril's first-person narrator perspective**, guiding the player through Adzril ("Bojim") and Salma's real 5-year journey—from booking a Malang–Bogor ticket as friends (`lu–gue`) in December 2021, riding the **27Trans** bus home, becoming official on **7 January 2023** at **Soekapi, Ciapus, Bogor** (sealed that midnight on WhatsApp), road-tripping back to Malang in Adzril's **white Honda BR-V**, surviving **FP UB (Fakultas Pertanian Universitas Brawijaya)** skripsi boss fights, celebrating Salma's sidang komprehensif at **Pane e Pane**, completing **Yudisium** (Sep 2023) and returning for **Wisuda UB** (June 2024), navigating work pressure, a 2025 layoff & Bogor flower-shop 2nd anniversary + **Galeri ROH** re-celebration, **Muara Enim <-> Bogor LDR** (with **Kopi Salacca Cigombong**, mid-2025 **Roblox & Minecraft** nights, and **Stasiun Tanjung Barat** goodbyes), the **7 January + 10 days = 17 January 2027** Prabowo math joke, swimming at a Bogor waterfall, **Pink & Denim + Nintendo 3DS** prewedding, and arriving at the **pelaminan** at **Braja Mustika Convention Centre** on **Sunday, 17 January 2027**.

---

## 2. Target Tech Stack
- **Build Tool:** Vite + TypeScript (strict mode)
- **Game Engine:** **Phaser 3** (`pixelArt: true`, `roundPixels: true`, `Scale.FIT`, virtual resolution `480x270`)
- **Content Storage:** Pure JSON (`public/data/dialogues.json`, `album_kenangan.json`, `items_and_skills.json`, `scenes_config.json`, `stage_designs.json`)
- **Persistence:** Browser `localStorage` (auto-save per stage + unlocked Album frames + inventory)
- **Voiceover Pipeline:** Offline Node/TypeScript CLI (`scripts/generate-vo.ts`) calling **ElevenLabs API (`eleven_multilingual_v2`)** with **Adzril's single custom `voice_id`** to output static `.mp3` files into `public/audio/vo/`

---

## 3. Core Functional Requirements

### 3.1 Top-Down 16x16 Exploration, Cutscenes & Real-World-Inspired Stages
- Smooth 4-directional movement (WASD / Arrows + Mobile Virtual D-Pad + `[E]`/`[Space]`/`[A]` interact).
- Y-sorted sprites and props; Salma follows Adzril smoothly at a 24px trail distance in exploration stages.
- Dedicated side-view travel cutscenes: **27Trans Bus** (Malang -> Bogor), **White Honda BR-V** on Trans-Java Toll Road (Bogor <-> Malang), **Red Yamaha Aerox 155cc** in Malang/Batu, and **KRL Commuter Line** to **Stasiun Tanjung Barat**.
- Each stage follows `docs/08_STAGE_DESIGN_BIBLE.md` and `assets/real_world_references/*.jpg` for silhouette, color palette, landmarks, and `pvfx-foundry` weather/ambient overlays.

### 3.2 Narrator-Led Dialogue & "Language Shift" System
- **Narrator Voice (Adzril):** Opens every stage and bridges major transitions in warm first-person Indonesian narration with pre-generated ElevenLabs audio (`speaker: "narrator"`, `vo: true`) while ducking BGM to 30%.
- **Character Dialogue:** Uses `UiCozyFree.png` / `PastelUIFree.png` frames with typewriter text + retro blip SFX (no Salma/NPC voice cloning).
- **Signature Relationship Mode Flag (`relationshipMode`):**
  - `lu_gue` (Stages 01–04): Cool slate-blue UI accent; characters call each other **Sal** & **Jim / Bojim**.
  - `aku_kamu` (Triggered live in Stage 05 — 7–8 January 2023): Fires `round_heart_burst_001`, shifts UI accent to warm pastel gold/rose, and permanently unlocks **Aku–Kamu / Sayang / Gantengku** mode.

### 3.3 Album Kenangan (Memory Album)
- Pause/HUD button (`[M]`) opens **18 collectible Polaroid memories** (2021–2027).
- Clicking any unlocked memory displays its date, location, Indonesian caption, pixel/photo frame, and plays **Adzril's narrator voice note** (`public/audio/vo/mem_*.mp3`).

### 3.4 Four Reusable Mini-Game Modules
1. **Cozy Errand / Choice (`errand`):** Fruit Ninja / Zilong banter warm-up, Sigura-gura drink-carry balance, Pane e Pane order & perfume gift delivery, Bogor florist bouquet picker, Galeri ROH 4-artwork puzzle, Prewedding Pink & Denim + Nintendo 3DS picker.
2. **Side-Scroll / Dodge (`runner`):** Misty Batu uphill ride on Adzril's **red Yamaha Aerox 155cc** (`fog-bank`), and Trans-Java Toll Road cruise in the **white Honda BR-V**.
3. **Turn-Based Cozy JRPG Battle (`battle`):** **Boss Fight Skripsi FP UB** (*Sempro -> Semhas -> Sidang Komprehensif* vs. *Slime Revisi* & *Skeleton Deadline*) using `freefantasy.png` HUD + `Super Pixel Effects` spells + healing items (*Seblak*, *Pastry Pane e Pane*, *Es Krim*).
4. **Rhythm / Signal Timing (`rhythm`):** **Mabar Roblox & Minecraft LDR** co-op timing mini-game, **KRL Commuter Line** packed-car balance (`desek-desekan`), and **3rd Anniversary LDR Video Call** signal-timing mini-game.

### 3.5 Save/Load & Jelajah Bebas
- Auto-saves on every stage completion and Album unlock.
- Completing Stage 28 unlocks **Jelajah Bebas** (Chapter Select) on the Title Screen.
