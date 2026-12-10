# MVP Specification & Engineering Roadmap

Build strictly in **two phases**. Verify Phase 1 completely in a browser before building Phase 2.

## Phase 1: Vertical Slice MVP (~15–20 Min Playable)
- **Engine Boot:** Vite + TypeScript + Phaser 3 (`480x270`, `pixelArt: true`), keyboard + mobile touch D-pad.
- **Title Screen:** Mahogany & Gold cozy pixel screen with `Mulai Baru`, `Lanjutkan`, `Album Kenangan`.
- **Stage 01 (Prolog — Tiket Pulang):** Adzril's narrator intro VO + `lu_gue` banter (`sal` & `jim`).
- **Stage 03 & 04 (FP UB Malang + Bus 27Trans):** Walkable FP UB / Malang map (`01_malang_tugu.jpg`, `02_ub_gedung_rektorat.jpg`) with red Aerox 155cc + 27Trans bus travel cutscene.
- **Stage 05 (Soekapi Ciapus & Malam 7–8 Jan 2023):** Official date at Soekapi Ciapus (`10_soekapi_ciapus.jpg`) + midnight WA Botani teasing chat flipping `relationshipMode` from `lu_gue` -> `aku_kamu` with `round_heart_burst_001`.
- **Stage 09a (Boss Sempro FP UB):** Working turn-based JRPG battle with Attack, Skill (*Hati hati yaa sayang* heal, *Mantra Goodnight* ult), Item (*Seblak*), and `Super Pixel Effects`.
- **Album Kenangan & Audio:** Polaroid viewer (3 unlocked entries) + pre-generated Narrator MP3 playback (graceful text-blip fallback if MP3s are not yet generated).
- **Auto-Save:** `localStorage` persistence across browser refresh.

## Phase 2: Full 28-Stage Expansion
1. Complete **Babak 1 & 2 (Stages 02, 06–08, 09b–12):** *Salma Gaming* (Fruit Ninja & Zilong), white Honda BR-V highway road trip Bogor -> Malang, Sigura-gura cafes, Batu misty Aerox 155cc runner (`03_batu_alun_alun.jpg`), Boss Semhas & Kompre, Pane e Pane + perfume gift, Yudisium FP UB (Sep 2023), and Malang -> Bogor toll road drive home.
2. Build **Babak 3 (Stages 13–19):** Next-week Puncak / Cisarua tea plantation (`04_cisarua_puncak_kebun_teh.jpg`), Kebun Raya Bogor & Adzril's house in Ciomas (`05_kebun_raya_bogor.jpg`), 1st Anniversary WA & VC (7 Jan 2024), Late Anniversary Dinner at The Glass House (`06_the_glass_house_bogor.jpg`), Feb–May 2024 work grind, **Wisuda UB Malang (June 8–9, 2024)**, and Jul–Dec 2024 Museum Cikini & work resilience.
3. Build **Babak 4 (Stages 20–24):** 2nd Anniversary Bogor stroll & florist flowers (7 Jan 2025, laid-off era), re-celebration at **Galeri ROH** (`11_galeri_roh_jakarta.jpg`), Muara Enim LDR start & **Kopi Salacca Cigombong** (`12_kopi_salacca_cigombong.jpg`), mid-2025 **Roblox & Minecraft** LDR nights, and packed KRL (`desek-desekan`) to **Stasiun Tanjung Barat** (`08_krl_commuter_line.jpg`, `09_stasiun_tanjung_barat.jpg`).
4. Build **Babak 5 (Stages 25–28):** 3rd Anniversary LDR VC + Prabowo `+10 days` date math joke (7 Jan 2027 -> 17 Jan 2027), swimming at a Bogor waterfall (`07_curug_bogor_waterfall.jpg`), Prewedding (Pink & Denim + Nintendo 3DS + film look), and **Braja Mustika Finale** (Rotunda Foyer, Dinding Kenangan, Pelaminan, Credits, *Jelajah Bebas*).
