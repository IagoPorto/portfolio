import { useEffect, useRef } from "react";

const DEFAULT_ROTATION_SPEED = 0.005;
const HOVER_ROTATION_SPEED = 0.04;
const IDLE_TIMEOUT_MS = 2000;

/**
 * Runs `callback` once the page has loaded and the main thread is idle, so
 * the 3D scene never competes with first paint or interactivity.
 * @returns {() => void} cancel
 */
function whenIdle(callback) {
  let idleId;
  let timeoutId;
  const run = () => {
    if (window.requestIdleCallback) {
      idleId = window.requestIdleCallback(callback, {
        timeout: IDLE_TIMEOUT_MS,
      });
    } else {
      timeoutId = setTimeout(callback, 0);
    }
  };

  if (document.readyState === "complete") run();
  else window.addEventListener("load", run, { once: true });

  return () => {
    window.removeEventListener("load", run);
    if (idleId) window.cancelIdleCallback?.(idleId);
    if (timeoutId) clearTimeout(timeoutId);
  };
}

const Globe3D = () => {
  const mountRef = useRef(null);
  const rotationSpeedRef = useRef(DEFAULT_ROTATION_SPEED);

  useEffect(() => {
    let cleanup;
    let cancelled = false;

    const cancelIdle = whenIdle(async () => {
      const { mountGlobe } = await import("./globeScene.js");
      if (!cancelled && mountRef.current) {
        cleanup = mountGlobe(mountRef.current, rotationSpeedRef);
      }
    });

    return () => {
      cancelled = true;
      cancelIdle();
      cleanup?.();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="globe"
      data-testid="globe"
      aria-hidden="true"
      onMouseEnter={() => {
        rotationSpeedRef.current = HOVER_ROTATION_SPEED;
      }}
      onMouseLeave={() => {
        rotationSpeedRef.current = DEFAULT_ROTATION_SPEED;
      }}
    />
  );
};

export default Globe3D;
