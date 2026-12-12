// Generate the Saudi-voice narration with ElevenLabs.
//
//   node scripts/narrate.mjs voices                  → list Arabic voices with a Saudi/Gulf accent (shared library)
//   node scripts/narrate.mjs sample <voiceId>...     → one short sample per voice (issue 02's opening) in public/media/samples/
//   VOICE=<voiceId> node scripts/narrate.mjs all     → public/media/NN.mp3 for every issue + src/content/narration-audio.ts
//   VOICE=<voiceId> node scripts/narrate.mjs 03,05   → only those issues (timings for the others are kept)
//
// The API key is never read here: the session's network proxy adds it to requests to api.elevenlabs.io.
// Each beat is generated separately (with its neighbours as context for natural intonation) and joined
// with a short pause, so beat start times are exact — the player and the video renderer sync to them.
import { buildSync } from 'esbuild';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const API = 'https://api.elevenlabs.io';
const MODEL = process.env.MODEL || 'eleven_multilingual_v2';
const GAP = 0.45; // seconds of silence between beats
const headers = { 'xi-api-key': process.env.XI_API_KEY || 'proxy-injected', 'content-type': 'application/json' };

const tmp = mkdtempSync(join(tmpdir(), 'narr-'));
const bundle = join(tmp, 'bundle.cjs');
buildSync({
  stdin: { contents: "export { NARRATION } from './src/content/narration'; export { NARRATION_AUDIO } from './src/content/narration-audio';", resolveDir: process.cwd(), loader: 'ts' },
  bundle: true, format: 'cjs', platform: 'node', outfile: bundle, logLevel: 'warning',
});
const { NARRATION, NARRATION_AUDIO } = createRequire(import.meta.url)(bundle);

async function api(path, init = {}) {
  const res = await fetch(API + path, { ...init, headers: { ...headers, ...(init.headers || {}) } });
  if (!res.ok) throw new Error(`${res.status} ${path}: ${(await res.text()).slice(0, 300)}`);
  return res;
}

async function speak(voice, text, prev, next, file) {
  const res = await api(`/v1/text-to-speech/${voice}?output_format=mp3_44100_128`, {
    method: 'POST',
    body: JSON.stringify({
      text,
      model_id: MODEL,
      previous_text: prev,
      next_text: next,
      voice_settings: { stability: 0.5, similarity_boost: 0.8, style: 0.15, use_speaker_boost: true, speed: 0.95 },
    }),
  });
  writeFileSync(file, Buffer.from(await res.arrayBuffer()));
}

const duration = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim());

const [cmd = 'help', ...rest] = process.argv.slice(2);

if (cmd === 'voices') {
  const found = new Map();
  for (const q of ['accent=saudi', 'accent=gulf', 'search=saudi', 'search=khaleeji']) {
    try {
      const res = await api(`/v1/shared-voices?page_size=30&language=ar&${q}`);
      for (const v of (await res.json()).voices || []) found.set(v.voice_id, v);
    } catch (e) {
      console.error(String(e));
    }
  }
  for (const v of found.values()) console.log([v.voice_id, v.public_owner_id, v.name, v.gender, v.age, v.accent, v.use_case, (v.description || '').slice(0, 80)].join(' | '));
  process.exit(0);
}

if (cmd === 'sample') {
  const dir = 'public/media/samples';
  mkdirSync(dir, { recursive: true });
  const beat = NARRATION['02'][0];
  for (const id of rest) {
    const f = join(dir, `${id}.mp3`);
    await speak(id, beat.say, undefined, NARRATION['02'][1].say, f);
    console.log(`${f} (${duration(f).toFixed(1)}s)`);
  }
  process.exit(0);
}

if (cmd === 'help' || !process.env.VOICE) {
  console.log('usage: node scripts/narrate.mjs voices | sample <voiceId>... | (VOICE=<id>) all|01,02');
  process.exit(cmd === 'help' ? 0 : 1);
}

const voice = process.env.VOICE;
const issues = cmd === 'all' ? Object.keys(NARRATION) : cmd.split(',');
mkdirSync('public/media', { recursive: true });
const silence = join(tmp, 'gap.mp3');
execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', `anullsrc=r=44100:cl=mono`, '-t', String(GAP), '-c:a', 'libmp3lame', '-b:a', '128k', silence]);

const audio = { ...NARRATION_AUDIO };
for (const n of issues) {
  const beats = NARRATION[n];
  const parts = [];
  const starts = [];
  let t = 0;
  for (let k = 0; k < beats.length; k++) {
    const f = join(tmp, `${n}-${k}.mp3`);
    await speak(voice, beats[k].say, beats[k - 1]?.say, beats[k + 1]?.say, f);
    starts.push(Math.round(t * 1000) / 1000);
    t += duration(f);
    parts.push(f);
    if (k < beats.length - 1) {
      parts.push(silence);
      t += GAP;
    }
    process.stdout.write(`\r#${n}: beat ${k + 1}/${beats.length}`);
  }
  const list = join(tmp, `${n}.txt`);
  writeFileSync(list, parts.map((p) => `file '${p}'`).join('\n'));
  const out = `public/media/${n}.mp3`;
  // Re-encode once so the joined file has clean frame boundaries and loudness-normalised speech.
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '44100', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '96k', out]);
  const dur = duration(out);
  audio[n] = { file: `media/${n}.mp3`, dur: Math.round(dur * 1000) / 1000, starts };
  console.log(`\r#${n}: ${out} ${dur.toFixed(1)}s, beats at ${starts.map((s) => s.toFixed(1)).join(' ')}`);
}

const ts = `/**
 * GENERATED by scripts/narrate.mjs — do not edit by hand.
 * For each issue: the narration file (served next to index.html), its length and when each beat starts (seconds).
 * Issues missing here play silently on an estimated timeline, with captions.
 */
export interface NarrationAudio {
  file: string;
  dur: number;
  starts: number[];
}

export const NARRATION_AUDIO: Record<string, NarrationAudio> = ${JSON.stringify(audio, null, 2)};
`;
writeFileSync('src/content/narration-audio.ts', ts);
console.log('wrote src/content/narration-audio.ts');
if (!existsSync('public/media')) process.exit(1);
