// Converts a Wavefront OBJ into the compact binary mesh read by
// src/components/globeScene.js. All objects are merged into one indexed mesh,
// scaled and centred, so the browser does no parsing work at runtime.
//
// Usage: node scripts/obj-to-bin.js <input.obj> <output.bin> [scale]
//
// Output format: see scripts/mesh-bin.js.
import { readFileSync } from "node:fs";
import { writeMeshBin } from "./mesh-bin.js";

const FIRST_ARG = 2;

const [input, output, scaleArg = "0.022"] = process.argv.slice(FIRST_ARG);
if (!input || !output) {
  throw new Error(
    "Usage: node scripts/obj-to-bin.js <in.obj> <out.bin> [scale]",
  );
}
const scale = Number(scaleArg);
const XYZ = 3;
const HALF = 2;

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

const min = [Infinity, Infinity, Infinity];
const max = [-Infinity, -Infinity, -Infinity];
for (let i = 0; i < positions.length; i += 1) {
  min[i % XYZ] = Math.min(min[i % XYZ], positions[i]);
  max[i % XYZ] = Math.max(max[i % XYZ], positions[i]);
}
const center = min.map((m, i) => (m + max[i]) / HALF);

writeMeshBin(
  output,
  positions.map((p, i) => (p - center[i % XYZ]) * scale),
  normals,
  indices,
);
