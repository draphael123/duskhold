/**
 * Exports sprites/atlas.png + sprites/atlas.json from the baked in-game atlas.
 * Run from repo root: node tools/export-atlas.mjs
 */
import { createCanvas, Image } from 'canvas';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import vm from 'vm';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*)<\/script>/)[1];

// Minimal browser stubs for sprite baking only
const canvasProto = createCanvas(1, 1).constructor.prototype;
global.document = {
  createElement(tag) {
    if (tag === 'canvas') return createCanvas(1, 1);
    return {};
  },
  getElementById() { return cv; },
};
global.innerWidth = 1280;
global.innerHeight = 720;
global.window = {
  innerWidth: 1280,
  innerHeight: 720,
  AudioContext: class { constructor() {} },
  webkitAudioContext: class { constructor() {} },
};
global.Image = Image;
global.addEventListener = () => {};
global.performance = { now: () => 0 };
global.requestAnimationFrame = () => {};
global.localStorage = {
  _d: {},
  getItem(k) { return this._d[k] ?? null; },
  setItem(k, v) { this._d[k] = v; },
  removeItem(k) { delete this._d[k]; },
};

const cv = createCanvas(1280, 720);
cv.addEventListener = () => {};
global.cv = cv;
global.cx = cv.getContext('2d');

const ctx = vm.createContext(global);
vm.runInContext(script, ctx);

const atlas = vm.runInContext('SPRITE_ATLAS', ctx);
if (!atlas?.canvas) {
  console.error('SPRITE_ATLAS not built');
  process.exit(1);
}

const outDir = path.join(root, 'sprites');
fs.mkdirSync(outDir, { recursive: true });
const pngPath = path.join(outDir, 'atlas.png');
const jsonPath = path.join(outDir, 'atlas.json');

const buf = atlas.canvas.toBuffer('image/png');
fs.writeFileSync(pngPath, buf);
fs.writeFileSync(jsonPath, JSON.stringify(atlas.manifest, null, 2));
console.log(`Wrote ${pngPath} (${buf.length} bytes)`);
console.log(`Wrote ${jsonPath} (${Object.keys(atlas.manifest).length} frames)`);
