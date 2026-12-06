import {
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  DirectionalLight,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from "three";

const CAMERA_FOV = 75;
const CAMERA_NEAR = 0.1;
const CAMERA_FAR = 1000;
const CAMERA_INITIAL_Z = 5;
const CAMERA_DISTANCE_FACTOR = 7;

const LIGHT_COLOR = 0xf8cdc6;
const LIGHT_INTENSITY = 1;
const MODEL_COLOR = 0x9ec1cc;
const MODEL_METALNESS = 0.9;
const MODEL_ROUGHNESS = 0.1;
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
  renderer.setClearColor(LIGHT_COLOR, 0);
  renderer.domElement.setAttribute("aria-hidden", "true");
  container.appendChild(renderer.domElement);

  scene.add(new AmbientLight(LIGHT_COLOR, LIGHT_INTENSITY));
  const directional = new DirectionalLight(LIGHT_COLOR, LIGHT_INTENSITY);
  directional.position.set(1, 1, 1);
  scene.add(directional);

  const material = new MeshStandardMaterial({
    color: MODEL_COLOR,
    metalness: MODEL_METALNESS,
    roughness: MODEL_ROUGHNESS,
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
    camera.updateProjectionMatrix();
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
