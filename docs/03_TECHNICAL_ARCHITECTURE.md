# Technical Architecture (Vite + TypeScript + Phaser 3)

## 1. Repository Layout
```text
dari-malang-ke-17-januari/
├── public/
│   ├── assets/
│   │   ├── tilesets/       # Selected sheets from The Fan-tasy Tileset, Cute_Fantasy_Free, Farm RPG
│   │   ├── characters/     # Pixel Crawler Body_A (Adzril & Salma recolors), NPCs, Mobs
│   │   ├── ui/             # UIBundleFree (UiCozyFree, PastelUIFree, freefantasy, MediavelFree)
│   │   ├── vfx/            # ~25 selected sheets from pvfx-foundry & Super Pixel Effects
│   │   └── photos/         # Optional stylized real photos for Album Kenangan
│   ├── audio/
│   │   ├── bgm/            # Biome loops
│   │   ├── sfx/            # Retro text blips, footsteps, UI clicks
│   │   └── vo/             # Pre-generated ElevenLabs MP3s (Adzril narrator voice ONLY)
│   └── data/
│       ├── dialogues.json
│       ├── album_kenangan.json
│       ├── items_and_skills.json
│       ├── scenes_config.json
│       └── stage_designs.json
├── scripts/
│   └── generate-vo.ts      # Offline ElevenLabs CLI (single voice_id = Adzril)
└── src/
    ├── main.ts
    ├── state/GameState.ts
    ├── systems/{DialogueManager,AudioManager,VfxManager,MobileControls}.ts
    └── scenes/{Boot,Title,World,DialogueOverlay,Battle,RunnerMiniGame,RhythmMiniGame,ErrandMiniGame,Album,Credits}Scene.ts
```

## 2. Audio & Narrator VO Rules
- **Single Voice Only:** Only `speaker === "narrator"` lines (and Album voice notes) trigger ElevenLabs MP3 playback (`public/audio/vo/<id>.mp3`).
- **BGM Ducking:** Drop BGM gain from `1.0` -> `0.3` over `200ms` when a narrator VO clip starts; restore to `1.0` when the clip completes or the player skips.
- **Non-Narrator Lines:** Play short cozy retro pitch-varied text blips (slightly warmer/higher pitch for Salma, mid-low for Adzril dialogue).
