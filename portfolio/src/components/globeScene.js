import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Fog,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from "three";

const CAMERA_FOV = 75;
const CAMERA_NEAR = 0.1;
const CAMERA_FAR = 1000;
const CAMERA_INITIAL_Z = 5;
const HALF_TURN_DEG = 180;
const DEG_TO_RAD = Math.PI / HALF_TURN_DEG;
const HALF = 2;
// Breathing room around the spinning duck (and its CSS glow), as a factor on
// the minimum camera distance.
const FIT_MARGIN = 1.08;
const FOG_FAR_RADII = 1.25;

// Fallbacks for the page's --accent / --bg custom properties.
const FALLBACK_ACCENT = "#f8cdc6";
const FALLBACK_BG = "#101112";
// Lines behind the duck fade into the background, like a vector display.
const FOG_NEAR_OFFSET = -2;
const MAX_PIXEL_RATIO = 2;
const HEADER_BYTES = 8;
const XYZ = 3;
const Z = 2; // offset of z within an xyz triple
const HEADER_FIELDS = 2;
const ALIGN = 4;
const UINT16_MAX = 65535;

// Dragging spins the duck around its vertical axis only. A full drag across
// the canvas turns it about once; let go and it keeps the flick's speed,
// easing back to its normal spin.
const FULL_TURN = Math.PI * HALF;
const MAX_SPIN = 0.35; // radians per frame, so a hard flick stays readable
const SPIN_FRICTION = 0.95; // share of the extra speed kept each frame

/**
 * Next spin speed after a frame without dragging: the extra speed from a
 * flick decays exponentially towards `base`.
 * @param {number} velocity current speed (radians per frame)
 * @param {number} base normal speed
 * @returns {number}
 */
export function easeSpin(velocity, base) {
  return base + (velocity - base) * SPIN_FRICTION;
}

/**
 * Rotation for a horizontal drag of `dx` pixels on a canvas `width` wide.
 * @returns {number} radians
 */
export function dragAngle(dx, width) {
  return (dx / Math.max(width, 1)) * FULL_TURN;
}

/** Spin speed of a flick, capped at MAX_SPIN either way. */
export function flickSpeed(angle) {
  return Math.max(-MAX_SPIN, Math.min(MAX_SPIN, angle));
}

// Pre-baked, pre-scaled mesh produced by scripts/make-duck.js.
// (`?.` and the fallback let scripts/make-card.js load this module unbundled.)
const MODEL_URL = `${import.meta.env?.BASE_URL ?? "/"}3D/duck.bin`;

// 80s "outrun" floor: a perspective grid under the duck that scrolls towards
// the viewer and fades into the fog. Sizes are in units of the spin radius.
const GRID_GAP = 0.06; // between the duck's bottom and the floor
const GRID_HALF_WIDTH = 3;
const GRID_DEPTH = 4; // how far behind the duck the floor reaches
// How far in front of it. Under one spin radius, so the floor always ends in
// front of the camera (fitCamera keeps it further away than that): lines
// crossing the camera plane get dropped by some software renderers.
const GRID_NEAR = 0.95;
const GRID_CELLS = 16; // across the floor's width
const GRID_OPACITY = 0.45;
const GRID_SPEED = 0.012; // cells per frame

/** Three-quarter view, beak towards the viewer's right. */
const INITIAL_ROTATION = -0.6;

/**
 * Line segments of a flat grid on y = 0, `halfWidth` either side of x = 0
 * and from z = -depth to z = near, with square cells of size `cell`.
 * @returns {Float32Array} xyz pairs, ready for a LineSegments geometry
 */
export function gridLines(halfWidth, depth, near, cell) {
  const points = [];
  for (let x = -halfWidth; x <= halfWidth + cell / HALF; x += cell) {
    points.push(x, 0, -depth, x, 0, near);
  }
  for (let z = -depth; z <= near + cell / HALF; z += cell) {
    points.push(-halfWidth, 0, z, halfWidth, 0, z);
  }
  return new Float32Array(points);
}

/**
 * Decodes the binary mesh format written by scripts/mesh-bin.js.
 * @param {ArrayBuffer} buffer
 * @returns {BufferGeometry}
 */
export function decodeMesh(buffer) {
  const [vertexCount, indexCount] = new Uint32Array(buffer, 0, HEADER_FIELDS);
  let offset = HEADER_BYTES;
  const positions = new Float32Array(buffer, offset, vertexCount * XYZ);
  offset += positions.byteLength;
  const normals = new Int8Array(buffer, offset, vertexCount * XYZ);
  offset += Math.ceil(normals.byteLength / ALIGN) * ALIGN;
  const IndexArray = vertexCount > UINT16_MAX ? Uint32Array : Uint16Array;
  const indices = new IndexArray(buffer, offset, indexCount);

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, XYZ));
  geometry.setAttribute("normal", new BufferAttribute(normals, XYZ, true));
  geometry.setIndex(new BufferAttribute(indices, 1));
  return geometry;
}

/**
 * Measures how much room the mesh needs while it spins around the y axis.
 * @param {ArrayLike<number>} positions xyz triples
 * @param {number} tanHalfFov tan of half the camera's vertical field of view
 * @returns {{ radius: number, verticalDistance: number, bottom: number }}
 *   `radius`: furthest any vertex gets from the axis; `verticalDistance`:
 *   closest the camera can be without any vertex leaving the top or bottom
 *   edge at any angle; `bottom`: lowest y.
 */
export function spinEnvelope(positions, tanHalfFov) {
  let radius = 0;
  let verticalDistance = 0;
  let bottom = Infinity;
  for (let i = 0; i < positions.length; i += XYZ) {
    const r = Math.hypot(positions[i], positions[i + Z]);
    radius = Math.max(radius, r);
    bottom = Math.min(bottom, positions[i + 1]);
    // Worst case: the vertex swings round to face the camera (depth = r).
    verticalDistance = Math.max(
      verticalDistance,
      r + Math.abs(positions[i + 1]) / tanHalfFov,
    );
  }
  return { radius, verticalDistance, bottom };
}

/**
 * Builds the three.js scene inside `container` and starts rendering.
 * Rendering pauses while the container is off-screen or the tab is hidden.
 * @param {HTMLElement} container
 * @param {{ current: number }} speedRef rotation speed (radians per frame)
 * @param {object} [options]
 * @param {(radians: number) => void} [options.onRotate] called after each
 *   frame with the duck's rotation, for the HUD readout
 * @param {number} [options.rotation] starting rotation (radians)
 * @returns {() => void} cleanup
 */
export function mountGlobe(
  container,
  speedRef,
  { onRotate, rotation = INITIAL_ROTATION } = {},
) {
  const reducedMotion = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)",
  )?.matches;

  const scene = new Scene();
  const camera = new PerspectiveCamera(CAMERA_FOV, 1, CAMERA_NEAR, CAMERA_FAR);
  camera.position.set(0, 0, CAMERA_INITIAL_Z);

  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO),
  );
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.setAttribute("aria-hidden", "true");
  container.appendChild(renderer.domElement);

  const cssVar = (name, fallback) =>
    getComputedStyle(document.documentElement).getPropertyValue(name).trim() ||
    fallback;
  const fog = new Fog(new Color(cssVar("--bg", FALLBACK_BG)), 0, 1);
  scene.fog = fog;

  // Unlit, flat neon lines in the page's accent pink.
  const material = new MeshBasicMaterial({
    color: new Color(cssVar("--accent", FALLBACK_ACCENT)),
  });

  let model = null;
  let envelope = null;
  let frame = 0;
  let onScreen = true;
  let disposed = false;
  // Drag state: the pointer being followed, its last x, the rotation dragged
  // since the last frame, and the current spin speed (flick included).
  let dragPointer = null;
  let lastX = 0;
  let dragged = 0;
  let velocity = speedRef.current;

  const gridMaterial = new LineBasicMaterial({
    color: new Color(cssVar("--accent", FALLBACK_ACCENT)),
    transparent: true,
    opacity: GRID_OPACITY,
  });
  let grid = null;
  let gridCell = 1;

  const render = () => {
    renderer.render(scene, camera);
    if (model) onRotate?.(model.rotation.y);
  };

  const loop = () => {
    frame = 0;
    if (dragPointer !== null) {
      // Follow the finger; its speed over the last frame becomes the flick.
      model.rotation.y += dragged;
      velocity = flickSpeed(dragged);
      dragged = 0;
    } else {
      velocity = easeSpin(velocity, speedRef.current);
      model.rotation.y += velocity;
    }
    if (grid)
      grid.position.z = (grid.position.z + gridCell * GRID_SPEED) % gridCell;
    render();
    schedule();
  };

  function schedule() {
    const idle = !model || !onScreen || document.hidden || reducedMotion;
    if (disposed || frame || idle) return;
    frame = requestAnimationFrame(loop);
  }

  const stop = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  };

  let geometry = null;
  const abort = new AbortController();
  fetch(MODEL_URL, { signal: abort.signal })
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.arrayBuffer();
    })
    .then(async (buffer) => {
      geometry = decodeMesh(buffer);
      envelope = spinEnvelope(
        geometry.getAttribute("position").array,
        Math.tan((CAMERA_FOV * DEG_TO_RAD) / HALF),
      );
      resize();
      model = new Mesh(geometry, material);
      model.rotation.y = rotation;
      scene.add(model);
      grid = createGrid(envelope);
      scene.add(grid);
      // Compile shaders off the main thread where supported.
      await renderer.compileAsync?.(scene, camera);
      if (disposed) return;
      render();
      schedule();
    })
    .catch((error) => {
      if (error.name !== "AbortError") console.warn("Globe3D:", error);
    });

  function createGrid({ radius, bottom }) {
    gridCell = (radius * GRID_HALF_WIDTH * HALF) / GRID_CELLS;
    const lines = new BufferGeometry();
    lines.setAttribute(
      "position",
      new BufferAttribute(
        gridLines(
          radius * GRID_HALF_WIDTH,
          radius * GRID_DEPTH,
          radius * GRID_NEAR,
          gridCell,
        ),
        XYZ,
      ),
    );
    const floor = new LineSegments(lines, gridMaterial);
    floor.position.y = bottom - radius * GRID_GAP;
    return floor;
  }

  // Place the camera as close as possible while the whole duck stays inside
  // the canvas at every rotation angle, so it never gets clipped.
  function fitCamera() {
    if (!envelope) return;
    const halfV = (CAMERA_FOV * DEG_TO_RAD) / HALF;
    const halfH = Math.atan(Math.tan(halfV) * camera.aspect);
    // A circle of `radius` stays in view horizontally from distance r/sin.
    const horizontal = envelope.radius / Math.sin(halfH);
    const distance =
      Math.max(horizontal, envelope.verticalDistance) * FIT_MARGIN;
    camera.position.z = distance;
    fog.near = distance + FOG_NEAR_OFFSET;
    fog.far = distance + envelope.radius * FOG_FAR_RADII;
  }

  function resize() {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    fitCamera();
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    render();
  }

  const visibilityObserver =
    typeof IntersectionObserver === "undefined"
      ? null
      : new IntersectionObserver(([entry]) => {
          onScreen = entry.isIntersecting;
          if (onScreen) schedule();
          else stop();
        });
  visibilityObserver?.observe(container);

  const onPointerDown = (event) => {
    if (!model || dragPointer !== null || event.button > 0) return;
    dragPointer = event.pointerId;
    lastX = event.clientX;
    dragged = 0;
    container.classList.add("is-dragging");
    // Keep getting moves when the pointer leaves the canvas mid-drag.
    try {
      container.setPointerCapture(event.pointerId);
    } catch {
      // Pointer already gone (or synthetic): dragging still works inside.
    }
  };

  const onPointerMove = (event) => {
    if (event.pointerId !== dragPointer) return;
    const angle = dragAngle(event.clientX - lastX, container.clientWidth);
    lastX = event.clientX;
    if (reducedMotion) {
      // No animation loop: turn exactly as far as the pointer moves.
      model.rotation.y += angle;
      render();
    } else {
      dragged += angle;
    }
  };

  const onPointerUp = (event) => {
    if (event.pointerId !== dragPointer) return;
    dragPointer = null;
    container.classList.remove("is-dragging");
    if (container.hasPointerCapture?.(event.pointerId)) {
      container.releasePointerCapture(event.pointerId);
    }
  };

  container.addEventListener("pointerdown", onPointerDown);
  container.addEventListener("pointermove", onPointerMove);
  container.addEventListener("pointerup", onPointerUp);
  container.addEventListener("pointercancel", onPointerUp);

  const onVisibilityChange = () => (document.hidden ? stop() : schedule());

  // The container's size follows the sidebar layout, not just the window.
  const resizeObserver =
    typeof ResizeObserver === "undefined" ? null : new ResizeObserver(resize);
  if (resizeObserver) resizeObserver.observe(container);
  else window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", onVisibilityChange);
  resize();

  return () => {
    disposed = true;
    abort.abort();
    stop();
    visibilityObserver?.disconnect();
    resizeObserver?.disconnect();
    window.removeEventListener("resize", resize);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    container.removeEventListener("pointerdown", onPointerDown);
    container.removeEventListener("pointermove", onPointerMove);
    container.removeEventListener("pointerup", onPointerUp);
    container.removeEventListener("pointercancel", onPointerUp);
    material.dispose();
    gridMaterial.dispose();
    geometry?.dispose();
    grid?.geometry.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
