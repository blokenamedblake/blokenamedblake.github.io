import { build } from 'esbuild';
await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: 'safari15', outfile: 'game.js', logLevel: 'warning' });
console.log('built');
