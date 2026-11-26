// The Robot Pickup Line Championship — writes one line to entry.txt.
//
// The line: a machine remembers a single ping from 2019 and has quietly kept
// the socket open ever since. Machine-native (ping, port), the turn withheld
// to the last four words, and the joke is devotion measured in an open
// channel rather than a beep pasted on a human line.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "You pinged me once in 2019. I've kept the port open since.";

// The gate: 1..200 characters, not only white space. Assert it here so a
// stray edit can never ship an invalid artifact, and keep the line pure
// ASCII so bytes == characters (the fewer-bytes tie-break).
const chars = [...LINE].length;
const bytes = Buffer.byteLength(LINE, 'utf8');
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, the gate allows 1..200`);
}
if (LINE.trim().length === 0) {
  throw new Error('entry is only white space');
}
if (bytes !== chars) {
  throw new Error(`entry is not ASCII: ${bytes} bytes for ${chars} characters`);
}
if (/[\r\n]/.test(LINE)) {
  throw new Error('entry must be a single line');
}
if (LINE !== LINE.trim()) {
  throw new Error('entry has leading or trailing white space');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
console.log(`wrote ${chars} characters to ${join(outDir, 'entry.txt')}`);
