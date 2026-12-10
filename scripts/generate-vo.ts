/**
 * Offline ElevenLabs Voiceover Generator (Single Voice: Adzril as Narrator)
 * Usage:
 *   ELEVENLABS_API_KEY=xxx ELEVENLABS_VOICE_ID=yyy npx tsx scripts/generate-vo.ts
 */
import fs from "node:fs";
import path from "node:path";

const API_KEY = process.env.ELEVENLABS_API_KEY;
const VOICE_ID = process.env.ELEVENLABS_VOICE_ID;
if (!API_KEY || !VOICE_ID) {
  console.error("Set ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID first.");
  process.exit(1);
}

const dialogues = JSON.parse(fs.readFileSync("public/data/dialogues.json", "utf-8"));
const album = JSON.parse(fs.readFileSync("public/data/album_kenangan.json", "utf-8"));
const outDir = path.resolve("public/audio/vo");
fs.mkdirSync(outDir, { recursive: true });

const jobs: Array<{ id: string; text: string }> = [];
for (const st of dialogues.stages) {
  for (const ln of st.lines) {
    if (ln.speaker === "narrator" && ln.vo) {
      jobs.push({ id: ln.id, text: ln.voText || ln.text });
    }
  }
}
for (const mem of album.memories) {
  jobs.push({ id: mem.id, text: mem.voText });
}

async function run() {
  for (const job of jobs) {
    const outFile = path.join(outDir, `${job.id}.mp3`);
    if (fs.existsSync(outFile)) {
      console.log(`[SKIP] ${job.id}.mp3 already exists`);
      continue;
    }
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
      method: "POST",
      headers: {
        "xi-api-key": API_KEY,
        "Content-Type": "application/json",
        Accept: "audio/mpeg",
      },
      body: JSON.stringify({
        text: job.text,
        model_id: "eleven_multilingual_v2",
        voice_settings: { stability: 0.55, similarity_boost: 0.8, style: 0.25 },
      }),
    });
    if (!res.ok) throw new Error(`ElevenLabs error on ${job.id}: ${res.status} ${await res.text()}`);
    fs.writeFileSync(outFile, Buffer.from(await res.arrayBuffer()));
    console.log(`[OK] ${job.id}.mp3`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
