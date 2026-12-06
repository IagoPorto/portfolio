// Converts a Wavefront OBJ into the compact binary mesh read by
// src/components/globeScene.js. All objects are merged into one indexed mesh,
// scaled and centred, so the browser does no parsing work at runtime.
//
// Usage: node scripts/obj-to-bin.js <input.obj> <output.bin> [scale]
//
// Layout (little-endian):
//   Uint32 vertexCount, Uint32 indexCount
//   Float32[vertexCount * XYZ] positions
//   Int8[vertexCount * XYZ]    normals (normalized), padded to 4 bytes
//   Uint16|Uint32[indexCount] indices (Uint32 when vertexCount > 65535)
import { readFileSync, writeFileSync } from "node:fs";

const FIRST_ARG = 2;

const [input, output, scaleArg = "0.022"] = process.argv.slice(FIRST_ARG);
if (!input || !output) {
  throw new Error(
    "Usage: node scripts/obj-to-bin.js <in.obj> <out.bin> [scale]",
  );
}
const scale = Number(scaleArg);
const INT8_MAX = 127;
const UINT16_MAX = 65535;
const HEADER_BYTES = 8;
const XYZ = 3;
const HALF = 2;
const HEADER_FIELDS = 2;
const ALIGN = 4;

const v = [];
const vn = [];
const positions = [];
const normals = [];
const indices = [];
const lookup = new Map();

const vertexFor = (token) => {
  const [vi, , ni] = token.split("/");
  const key = `${vi}/${ni ?? ""}`;
  if (!lookup.has(key)) {
    lookup.set(key, positions.length / XYZ);
    positions.push(...v[Number(vi) - 1]);
    normals.push(...(ni ? vn[Number(ni) - 1] : [0, 0, 0]));
  }
  return lookup.get(key);
};

for (const line of readFileSync(input, "utf8").split("\n")) {
  const [type, ...rest] = line.trim().split(/\s+/);
  if (type === "v") v.push(rest.slice(0, XYZ).map(Number));
  else if (type === "vn") vn.push(rest.slice(0, XYZ).map(Number));
  else if (type === "f") {
    const ids = rest.map(vertexFor);
    for (let i = 1; i < ids.length - 1; i += 1) {
      indices.push(ids[0], ids[i], ids[i + 1]);
    }
  }
}

const vertexCount = positions.length / XYZ;
const min = [Infinity, Infinity, Infinity];
const max = [-Infinity, -Infinity, -Infinity];
for (let i = 0; i < positions.length; i += 1) {
  min[i % XYZ] = Math.min(min[i % XYZ], positions[i]);
  max[i % XYZ] = Math.max(max[i % XYZ], positions[i]);
}
const center = min.map((m, i) => (m + max[i]) / HALF);

const normalBytes = Math.ceil((vertexCount * XYZ) / ALIGN) * ALIGN;
const IndexArray = vertexCount > UINT16_MAX ? Uint32Array : Uint16Array;
const buffer = new ArrayBuffer(
  HEADER_BYTES +
    vertexCount * XYZ * Float32Array.BYTES_PER_ELEMENT +
    normalBytes +
    indices.length * IndexArray.BYTES_PER_ELEMENT,
);

let offset = 0;
new Uint32Array(buffer, offset, HEADER_FIELDS).set([
  vertexCount,
  indices.length,
]);
offset += HEADER_BYTES;
new Float32Array(buffer, offset, vertexCount * XYZ).set(
  positions.map((p, i) => (p - center[i % XYZ]) * scale),
);
offset += vertexCount * XYZ * Float32Array.BYTES_PER_ELEMENT;
new Int8Array(buffer, offset, vertexCount * XYZ).set(
  normals.map((n) => Math.round(n * INT8_MAX)),
);
offset += normalBytes;
new IndexArray(buffer, offset, indices.length).set(indices);

writeFileSync(output, Buffer.from(buffer));
process.stdout.write(
  `${output}: ${vertexCount} vertices, ${indices.length / XYZ} triangles, ${buffer.byteLength} bytes\n`,
);
