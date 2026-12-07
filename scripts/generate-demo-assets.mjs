// Original procedural artwork. No external images or network dependencies.
import { mkdir, writeFile } from 'node:fs/promises';
import { deflateSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
const out = fileURLToPath(new URL('../public/presets/', import.meta.url));
await mkdir(out, { recursive: true });
const size = 640;
const rgba = Buffer.alloc(size * size * 4);
for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
  const dx = x - size / 2, dy = y - size / 2;
  const r = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
  const petal = 207 + 43 * Math.cos(7 * a + r / 180) + 13 * Math.sin(14 * a);
  if (r > petal) continue;
  const fold = (Math.sin(7 * a + r / 36) + 1) / 2;
  const vein = Math.pow((Math.cos(35 * a + r / 18) + 1) / 2, 14) * 0.12;
  const center = Math.exp(-r * r / 4500);
  const light = 0.46 + fold * 0.28 + (r / petal) * 0.22 + vein;
  const i = (y * size + x) * 4;
  rgba[i] = Math.min(255, 138 + light * 110 + center * 18);
  rgba[i + 1] = Math.min(255, 25 + light * 135 + center * 40);
  rgba[i + 2] = Math.min(255, 67 + light * 122 - center * 12);
  rgba[i + 3] = Math.min(255, Math.max(0, (petal - r) * 180));
}
function crc32(bytes) { let c = 0xffffffff; for (const b of bytes) { c ^= b; for (let k=0;k<8;k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; } return (c ^ 0xffffffff) >>> 0; }
function chunk(type, data) { const name=Buffer.from(type);const result=Buffer.alloc(12+data.length);result.writeUInt32BE(data.length);name.copy(result,4);data.copy(result,8);result.writeUInt32BE(crc32(Buffer.concat([name,data])),8+data.length);return result; }
const ihdr = Buffer.alloc(13);ihdr.writeUInt32BE(size);ihdr.writeUInt32BE(size,4);ihdr[8]=8;ihdr[9]=6;
const scanlines = Buffer.alloc((size*4+1)*size);for(let y=0;y<size;y++) rgba.copy(scanlines,y*(size*4+1)+1,y*size*4,(y+1)*size*4);
await writeFile(`${out}/bloom.png`,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',deflateSync(scanlines)),chunk('IEND',Buffer.alloc(0))]));
console.log('Generated original transparent bloom.png (640 × 640).');
