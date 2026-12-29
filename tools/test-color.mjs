import assert from 'node:assert/strict';
import { toLab, de00 } from '../src/color.js';
const black = toLab([0, 0, 0]);
const white = toLab([255, 255, 255]);
assert.equal(de00(black, black), 0);
assert.ok(Math.abs(de00(black, white) - 100) < 0.001);
// Sharma, Wu & Dalal, CIEDE2000 supplementary test data, pair 1.
const a = [50, 2.6772, -79.7751],
  b = [50, 0, -82.7485];
assert.ok(Math.abs(de00(a, b) - 2.0425) < 0.0001);
assert.ok(Math.abs(de00(a, b) - de00(b, a)) < 1e-10);
console.log('OK: color conversion, identity, symmetry and CIEDE2000 reference pair');
