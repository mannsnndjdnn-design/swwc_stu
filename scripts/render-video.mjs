// Render an issue's narrated explainer to MP4, frame by frame (deterministic: every frame is the stage at an exact time).
//
//   npm run build && npx vite preview --port 4173 &
//   node scripts/render-video.mjs 02 tall ar            → media/02-tall-ar.mp4
//   node scripts/render-video.mjs all tall,wide ar,en   → every issue, both formats and languages
//
// Needs Playwright's Chromium and ffmpeg. Audio comes from public/media/NN.mp3 when it exists.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';

// Playwright is pre-installed globally here (NODE_PATH=$(npm root -g)); CommonJS resolution honours NODE_PATH.
const { chromium } = createRequire(import.meta.url)('playwright');

const [which = '02', formats = 'tall', langs = 'ar', base = 'http://127.0.0.1:4173/'] = process.argv.slice(2);
const FPS = Number(process.env.FPS || 24);
const SIZE = { wide: [1920, 1080], tall: [1080, 1350] };
const issues = which === 'all' ? ['01', '02', '03', '04', '05', '06', '07'] : which.split(',');
mkdirSync('public/media', { recursive: true });

const browser = await chromium.launch();
for (const n of issues) {
  for (const format of formats.split(',')) {
    for (const lang of langs.split(',')) {
      const [w, h] = SIZE[format];
      const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
      await page.addInitScript((l) => localStorage.setItem('bs.lang', l), lang);
      await page.goto(`${base}#/render/${n}/${format}`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForFunction(() => typeof window.__xpSeek === 'function');
      const dur = await page.evaluate(() => window.__xpDur);
      const audio = `public/media/${n}.mp3`;
      const out = `public/media/${n}-${format}-${lang}.mp4`;
      const args = ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-'];
      if (existsSync(audio)) args.push('-i', audio, '-c:a', 'aac', '-b:a', '128k', '-shortest');
      args.push('-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'medium', '-crf', '22', '-movflags', '+faststart', out);
      const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] });
      const frames = Math.ceil(dur * FPS);
      for (let f = 0; f <= frames; f++) {
        await page.evaluate((t) => window.__xpSeek(t), f / FPS);
        const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
        if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
        if (f % (FPS * 10) === 0) process.stdout.write(`\r#${n} ${format} ${lang}: ${Math.round((100 * f) / frames)}%   `);
      }
      ff.stdin.end();
      await new Promise((res, rej) => ff.on('close', (c) => (c === 0 ? res() : rej(new Error(`ffmpeg exited ${c}`)))));
      console.log(`\r#${n} ${format} ${lang}: ${out} (${dur.toFixed(1)}s)          `);
      await page.close();
    }
  }
}
await browser.close();
