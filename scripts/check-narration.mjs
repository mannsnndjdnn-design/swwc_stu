// Every figure in the narration captions must appear, character for character, in that issue's data.
// Usage: node scripts/check-narration.mjs   (exits 1 on any unknown figure or missing beat)
import { buildSync } from 'esbuild';
import { createRequire } from 'node:module';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const out = join(mkdtempSync(join(tmpdir(), 'narr-')), 'bundle.cjs');
buildSync({
  stdin: { contents: "export { ISSUES } from './src/content/issues'; export { NARRATION, BEAT_ORDER } from './src/content/narration';", resolveDir: process.cwd(), loader: 'ts' },
  bundle: true, format: 'cjs', platform: 'node', outfile: out, logLevel: 'warning',
});
const { ISSUES, NARRATION, BEAT_ORDER } = createRequire(import.meta.url)(out);

let bad = 0;
for (const issue of ISSUES) {
  const beats = NARRATION[issue.n];
  if (!beats) { console.error(`#${issue.n}: no narration`); bad++; continue; }
  const ids = beats.map((b) => b.id).join(',');
  if (ids !== BEAT_ORDER.join(',')) { console.error(`#${issue.n}: beats ${ids}`); bad++; }
  const data = JSON.stringify(issue);
  for (const b of beats) {
    for (const lang of ['ar', 'en']) {
      for (const m of b[lang].matchAll(/\d+(?:[.,]\d+)*/g)) {
        if (!data.includes(m[0])) { console.error(`#${issue.n} ${b.id} ${lang}: "${m[0]}" is not in the issue data`); bad++; }
      }
    }
    if (/\d/.test(b.say)) { console.error(`#${issue.n} ${b.id}: spoken text should spell figures out`); bad++; }
  }
}
console.log(bad ? `narration check: ${bad} problem(s)` : 'narration check: every figure matches the published data');
process.exit(bad ? 1 : 0);
