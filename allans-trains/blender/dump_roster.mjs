// Writes blender/roster.json (engine ids, types, sizes, colours) for build_roster.py.
// Run: node blender/dump_roster.mjs
import { ENGINES } from '../src/roster.js';
import fs from 'fs';
const out = ENGINES.map((e) => ({ id: e.id, number: e.number, type: e.type, wheels: e.wheels, railway: e.railway, dims: e.dims, colours: e.colours }));
fs.writeFileSync(new URL('./roster.json', import.meta.url), JSON.stringify(out, null, 1));
console.log('wrote', out.length, 'engines');
