// Writes the compact binary mesh format read by src/components/globeScene.js.
//
// Layout (little-endian):
//   Uint32 vertexCount, Uint32 indexCount
//   Float32[vertexCount * 3] positions
//   Int8[vertexCount * 3]    normals (normalized), padded to 4 bytes
//   Uint16|Uint32[indexCount] indices (Uint32 when vertexCount > 65535)
import { writeFileSync } from "node:fs";

const XYZ = 3;
const INT8_MAX = 127;
const UINT16_MAX = 65535;
const HEADER_BYTES = 8;
const HEADER_FIELDS = 2;
const ALIGN = 4;

/**
 * @param {string} path
 * @param {ArrayLike<number>} positions xyz triples, already scaled and centred
 * @param {ArrayLike<number>} normals unit xyz triples
 * @param {ArrayLike<number>} indices triangle list
 */
export function writeMeshBin(path, positions, normals, indices) {
  const vertexCount = positions.length / XYZ;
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
  new Float32Array(buffer, offset, vertexCount * XYZ).set(positions);
  offset += vertexCount * XYZ * Float32Array.BYTES_PER_ELEMENT;
  new Int8Array(buffer, offset, vertexCount * XYZ).set(
    Array.from(normals, (n) => Math.round(n * INT8_MAX)),
  );
  offset += normalBytes;
  new IndexArray(buffer, offset, indices.length).set(indices);

  writeFileSync(path, Buffer.from(buffer));
  process.stdout.write(
    `${path}: ${vertexCount} vertices, ${indices.length / XYZ} triangles, ${buffer.byteLength} bytes\n`,
  );
}
