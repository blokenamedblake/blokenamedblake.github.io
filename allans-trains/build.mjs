// node build.mjs   builds game.js, puts the version stamp in index.html and writes sw.js (the offline copy)
import { build } from 'esbuild';
import fs from 'fs';
import { createHash } from 'crypto';
await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: 'safari15', outfile: 'game.js', logLevel: 'warning' });

const V = fs.readFileSync('src/main.js', 'utf8').match(/VERSION = '([\d.]+)'/)[1];
const page = fs.readFileSync('index.html', 'utf8').replace(/((?:manifest\.webmanifest|style\.css|game\.js)\?v=)[\d.]+/g, `$1${V}`);
fs.writeFileSync('index.html', page);

// every file the game can ask for, by the exact address it uses
const stamp = (file, re) => fs.readFileSync(file, 'utf8').match(re)[1];
const mv = stamp('src/hifi.js', /file \+ '(\?v=[\d.]+)'/), pv = stamp('src/ui.js', /\.jpg(\?v=[\d.]+)`/), tv = stamp('style.css', /title-1076\.jpg(\?v=[\d.]+)/);
const ls = (d, ext, q = '') => fs.readdirSync(d).filter((f) => f.endsWith(ext)).map((f) => `${d}/${f}${q}`);
const icons = JSON.parse(fs.readFileSync('manifest.webmanifest', 'utf8')).icons.map((i) => i.src);
const files = [...new Set(['./', ...[...page.matchAll(/(?:href|src)="([^"#:]+)"/g)].map((m) => m[1]), 'title-1076.jpg' + tv, ...icons, ...ls('pics', '.jpg', pv), ...ls('models', '.glb', mv), 'sounds/manifest.json', ...ls('sounds', '.m4a')])];
const h = createHash('sha256');
for (const f of files) h.update(f).update(fs.readFileSync(f === './' ? 'index.html' : f.split('?')[0]));
const sw = fs.readFileSync('sw.src.js', 'utf8').replace('__VERSION__', `${V}-${h.digest('hex').slice(0, 10)}`).replace('__FILES__', JSON.stringify(files, null, 1));
fs.writeFileSync('sw.js', sw);
console.log('built v' + V, files.length, 'files kept for offline');
