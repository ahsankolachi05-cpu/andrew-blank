import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, basename } from 'node:path';
const src = 'public/images-b64';
const dst = 'images';
mkdirSync(dst, { recursive: true });
for (const f of readdirSync(src)) {
  if (!f.endsWith('.b64')) continue;
  const name = basename(f, '.b64');
  writeFileSync(join(dst, name), Buffer.from(readFileSync(join(src, f), 'utf8').trim(), 'base64'));
  console.log('decoded', name);
}
