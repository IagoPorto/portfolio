// Generates the rubber duck shown in the sidebar (public/3D/duck.bin).
//
// Same idea as the original cube: a shape drawn only with thin line loops,
// here as an 80s vector-display wireframe. The duck is a signed distance
// field, sliced by horizontal planes (rings) and by vertical planes around its
// axis (meridians); every contour becomes a thin closed tube.
//
// Usage: node scripts/make-duck.js [output.bin]
/* eslint-disable no-magic-numbers -- shape parameters are the content here */
import { CatmullRomCurve3, SphereGeometry, TubeGeometry, Vector3 } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { writeMeshBin } from "./mesh-bin.js";

const output = process.argv[2] ?? "public/3D/duck.bin";

// ---- Shape (model units, y up, beak towards +x) ---------------------------

const BOTTOM = -0.5; // flat bottom, the duck floats
const TOP = 1.66;
const GRID = 0.025;
const BOUNDS = { x: [-1.7, 1.8], y: [BOTTOM - 0.1, TOP + 0.1], z: [-1.1, 1.1] };

// Wireframe: horizontal rings (latitudes) plus vertical planes rotating
// around the body's axis (meridians), like an 80s vector-display model.
const RINGS = 22;
const MERIDIANS = 12;
const MERIDIAN_AXIS_X = 0.15;
const MERIDIAN_REACH = 1.9;

/** World size: matches the old cube, about 13 units across. */
const SCALE = 4.4;
const TUBE_RADIUS = 0.04; // world units
const TUBE_SIDES = 4;
const EYE_RADIUS = 0.075;

const length3 = (x, y, z) => Math.hypot(x, y, z);

function ellipsoid(p, c, r) {
  const x = (p[0] - c[0]) / r[0];
  const y = (p[1] - c[1]) / r[1];
  const z = (p[2] - c[2]) / r[2];
  return (length3(x, y, z) - 1) * Math.min(...r);
}

function smoothMin(a, b, k) {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - (h * h * k) / 4;
}

function duck(p) {
  const body = ellipsoid(p, [0, 0, 0], [1.25, 0.72, 0.92]);
  const tail = ellipsoid(p, [-1.08, 0.42, 0], [0.42, 0.34, 0.3]);
  const head = ellipsoid(p, [0.72, 1.1, 0], [0.56, 0.56, 0.54]);
  const beak = ellipsoid(p, [1.32, 0.98, 0], [0.38, 0.1, 0.3]);
  let d = smoothMin(body, tail, 0.35);
  d = smoothMin(d, head, 0.3);
  d = smoothMin(d, beak, 0.08);
  return Math.max(d, BOTTOM - p[1]);
}

/** Walks marching-squares links into closed loops of points. */
function walkLoops(links, points) {
  const loops = [];
  const seen = new Set();
  for (const start of links.keys()) {
    if (seen.has(start)) continue;
    const loop = [];
    let prev = null;
    let current = start;
    while (current && !seen.has(current)) {
      seen.add(current);
      loop.push(points.get(current));
      const next = links.get(current).find((n) => n !== prev && !seen.has(n));
      prev = current;
      current = next;
    }
    if (loop.length > 8) loops.push(loop);
  }
  return loops;
}

// ---- Marching squares: contours of the duck on one plane ----------------

/**
 * @param {(u: number, v: number) => number[]} toPoint plane coords -> xyz
 * @param {number[]} uRange
 * @param {number[]} vRange
 * @returns {number[][][]} closed loops of xyz points
 */
function sliceContours(toPoint, [x0, x1], [z0, z1]) {
  const nx = Math.ceil((x1 - x0) / GRID);
  const nz = Math.ceil((z1 - z0) / GRID);
  const value = [];
  for (let i = 0; i <= nx; i += 1) {
    value.push([]);
    for (let j = 0; j <= nz; j += 1) {
      value[i].push(duck(toPoint(x0 + i * GRID, z0 + j * GRID)));
    }
  }

  // Zero crossing on a grid edge, keyed so neighbouring cells share it.
  const points = new Map();
  const edgePoint = (i, j, horizontal) => {
    const key = `${horizontal ? "h" : "v"}${i},${j}`;
    if (!points.has(key)) {
      const [i2, j2] = horizontal ? [i + 1, j] : [i, j + 1];
      const a = value[i][j];
      const t = a / (a - value[i2][j2]);
      points.set(
        key,
        toPoint(x0 + (i + (i2 - i) * t) * GRID, z0 + (j + (j2 - j) * t) * GRID),
      );
    }
    return key;
  };

  const links = new Map();
  const link = (a, b) => {
    links.set(a, [...(links.get(a) ?? []), b]);
    links.set(b, [...(links.get(b) ?? []), a]);
  };

  for (let i = 0; i < nx; i += 1) {
    for (let j = 0; j < nz; j += 1) {
      const inside = [
        value[i][j] < 0,
        value[i + 1][j] < 0,
        value[i + 1][j + 1] < 0,
        value[i][j + 1] < 0,
      ];
      const edges = [
        [inside[0], inside[1], () => edgePoint(i, j, true)],
        [inside[1], inside[2], () => edgePoint(i + 1, j, false)],
        [inside[3], inside[2], () => edgePoint(i, j + 1, true)],
        [inside[0], inside[3], () => edgePoint(i, j, false)],
      ]
        .filter(([a, b]) => a !== b)
        .map(([, , key]) => key());
      for (let e = 0; e + 1 < edges.length; e += 2)
        link(edges[e], edges[e + 1]);
    }
  }

  return walkLoops(links, points);
}

// ---- Build geometry -------------------------------------------------------

const center = [0.05, (BOTTOM + TOP) / 2, 0];
const toWorld = ([x, y, z]) =>
  new Vector3(
    (x - center[0]) * SCALE,
    (y - center[1]) * SCALE,
    (z - center[2]) * SCALE,
  );

const loops = [];
for (let s = 0; s < RINGS; s += 1) {
  // Offset by half a step so no ring sits exactly on the flat bottom.
  const y = BOTTOM + ((s + 0.5) * (TOP - BOTTOM)) / RINGS;
  loops.push(...sliceContours((u, v) => [u, y, v], BOUNDS.x, BOUNDS.z));
}
for (let m = 0; m < MERIDIANS; m += 1) {
  const angle = (m * Math.PI) / MERIDIANS;
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  loops.push(
    ...sliceContours(
      (u, v) => [MERIDIAN_AXIS_X + u * cos, v, u * sin],
      [-MERIDIAN_REACH, MERIDIAN_REACH],
      BOUNDS.y,
    ),
  );
}

const geometries = [];
for (const loop of loops) {
  const step = Math.max(1, Math.floor(loop.length / 90));
  const curve = new CatmullRomCurve3(
    loop.filter((_, i) => i % step === 0).map(toWorld),
    true,
    "centripetal",
  );
  const segments = Math.max(20, Math.round(curve.getLength() * 3));
  geometries.push(
    new TubeGeometry(curve, segments, TUBE_RADIUS, TUBE_SIDES, true),
  );
}

// Two small solid eyes, so it reads as a duck from every side.
for (const side of [-1, 1]) {
  const eye = new SphereGeometry(EYE_RADIUS * SCALE, 12, 8);
  const p = toWorld([1.08, 1.3, 0.34 * side]);
  eye.translate(p.x, p.y, p.z);
  geometries.push(eye);
}

const merged = mergeGeometries(
  geometries.map((g) => {
    g.deleteAttribute("uv");
    return g;
  }),
);

writeMeshBin(
  output,
  merged.getAttribute("position").array,
  merged.getAttribute("normal").array,
  merged.getIndex().array,
);
