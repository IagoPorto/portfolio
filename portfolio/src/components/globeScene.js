import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Fog,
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
const CAMERA_DISTANCE_FACTOR = 5;
// Desktop sidebar: zoom the lens (not the camera position, which would
// exaggerate perspective) so the duck reads bigger.
const DESKTOP_ZOOM = 1.3;
const DESKTOP_QUERY = "(min-width: 769px)"; // same breakpoint as App.css
// Widest the duck gets while spinning (world units), plus breathing room, so
// the zoom never crops it in a narrow container.
const MODEL_SPAN = 15;
const FIT_MARGIN = 1.15;
const HALF_TURN_DEG = 180;
const DEG_TO_RAD = Math.PI / HALF_TURN_DEG;
const HALF = 2;

// Fallbacks for the page's --accent / --bg custom properties.
const FALLBACK_ACCENT = "#f8cdc6";
const FALLBACK_BG = "#101112";
// Lines behind the duck fade into the background, like a vector display.
const FOG_NEAR_OFFSET = -2;
const FOG_FAR_OFFSET = 9;
const MAX_PIXEL_RATIO = 2;
const HEADER_BYTES = 8;
const XYZ = 3;
const HEADER_FIELDS = 2;
const ALIGN = 4;
const UINT16_MAX = 65535;

// Pre-baked, pre-scaled mesh produced by scripts/make-duck.js.
const MODEL_URL = `${import.meta.env.BASE_URL}3D/duck.bin`;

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
 * Builds the three.js scene inside `container` and starts rendering.
 * Rendering pauses while the container is off-screen or the tab is hidden.
 * @param {HTMLElement} container
 * @param {{ current: number }} speedRef rotation speed (radians per frame)
 * @returns {() => void} cleanup
 */
export function mountGlobe(container, speedRef) {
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
  let frame = 0;
  let onScreen = true;
  let disposed = false;

  const render = () => renderer.render(scene, camera);

  const loop = () => {
    frame = 0;
    model.rotation.y += speedRef.current;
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
      model = new Mesh(geometry, material);
      scene.add(model);
      // Compile shaders off the main thread where supported.
      await renderer.compileAsync?.(scene, camera);
      if (disposed) return;
      render();
      schedule();
    })
    .catch((error) => {
      if (error.name !== "AbortError") console.warn("Globe3D:", error);
    });

  const resize = () => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.position.z = Math.max(
      CAMERA_INITIAL_Z,
      CAMERA_DISTANCE_FACTOR * (CAMERA_FAR / width),
    );
    const visibleWidth =
      HALF *
      camera.position.z *
      Math.tan((CAMERA_FOV * DEG_TO_RAD) / HALF) *
      camera.aspect;
    camera.zoom = window.matchMedia?.(DESKTOP_QUERY)?.matches
      ? Math.max(
          1,
          Math.min(DESKTOP_ZOOM, visibleWidth / (MODEL_SPAN * FIT_MARGIN)),
        )
      : 1;
    camera.updateProjectionMatrix();
    fog.near = camera.position.z + FOG_NEAR_OFFSET;
    fog.far = camera.position.z + FOG_FAR_OFFSET;
    renderer.setSize(width, height);
    render();
  };

  const visibilityObserver =
    typeof IntersectionObserver === "undefined"
      ? null
      : new IntersectionObserver(([entry]) => {
          onScreen = entry.isIntersecting;
          if (onScreen) schedule();
          else stop();
        });
  visibilityObserver?.observe(container);

  const onVisibilityChange = () => (document.hidden ? stop() : schedule());

  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", onVisibilityChange);
  resize();

  return () => {
    disposed = true;
    abort.abort();
    stop();
    visibilityObserver?.disconnect();
    window.removeEventListener("resize", resize);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    material.dispose();
    geometry?.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
