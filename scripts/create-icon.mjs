import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const source = resolve(process.cwd(), 'public/vesper-planet-purple.png');
const outputDirectory = resolve(process.cwd(), 'build');
const output = resolve(outputDirectory, 'icon.ico');
const png = await readFile(source);

// Windows accepts a PNG payload inside an ICO container. Keeping this small
// generator makes the product icon reproducible from the versioned PNG asset.
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // icon type
header.writeUInt16LE(1, 4); // image count
header.writeUInt8(0, 6); // 256px width
header.writeUInt8(0, 7); // 256px height
header.writeUInt8(0, 8); // palette colors
header.writeUInt8(0, 9); // reserved
header.writeUInt16LE(1, 10); // color planes
header.writeUInt16LE(32, 12); // bits per pixel
header.writeUInt32LE(png.length, 14);
header.writeUInt32LE(22, 18);

await mkdir(outputDirectory, { recursive: true });
await writeFile(output, Buffer.concat([header, png]));
console.log('Generated build/icon.ico from the Vesper planet logo.');
