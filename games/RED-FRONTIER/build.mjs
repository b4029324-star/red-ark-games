import * as esbuild from 'esbuild';
import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync } from 'fs';

const watch = process.argv.includes('--watch');
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });

const options = {
  entryPoints: ['src/main.js'],
  bundle: true,
  format: 'iife',
  target: 'es2020',
  outfile: 'dist/game.js',
  minify: !watch,
  sourcemap: false,
  legalComments: 'none',
};

function copyStatic() {
  cpSync('src/index.html', 'dist/index.html');
  cpSync('src/style.css', 'dist/style.css');
  const kb = (readFileSync('dist/game.js').length / 1024).toFixed(0);
  console.log('built dist/game.js (' + kb + ' kB)');
}

if (watch) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  cpSync('src/index.html', 'dist/index.html');
  cpSync('src/style.css', 'dist/style.css');
  console.log('watching...');
} else {
  await esbuild.build(options);
  writeFileSync('dist/.build-stamp', String(Date.now()));
  copyStatic();
}
