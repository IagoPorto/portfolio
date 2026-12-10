import { useEffect, useRef } from "react";
import { useI18n } from "../i18n/index.js";
import { INITIAL_READOUT, headingOf } from "./heading.js";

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
  const readoutRef = useRef(null);
  const { t } = useI18n();

  useEffect(() => {
    let cleanup;
    let cancelled = false;

    const cancelIdle = whenIdle(async () => {
      const { mountGlobe } = await import("./globeScene.js");
      if (!cancelled && mountRef.current) {
        // The HUD readout is written straight to the DOM, only when the
        // heading changes, so the animation never re-renders React.
        let shown = INITIAL_READOUT;
        const onRotate = (radians) => {
          const heading = headingOf(radians);
          if (heading !== shown && readoutRef.current) {
            shown = heading;
            readoutRef.current.textContent = heading;
          }
        };
        cleanup = mountGlobe(mountRef.current, rotationSpeedRef, { onRotate });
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
    >
      {/* 80s terminal HUD over the canvas (decorative, like the duck). */}
      <div className="globe-hud">
        <span className="globe-hud-title">
          &gt; {t.globe.title}
          <span className="globe-hud-cursor" />
        </span>
        <span className="globe-hud-rotation">
          {t.globe.rotation} <span ref={readoutRef}>{INITIAL_READOUT}</span>°
        </span>
        <span className="globe-hud-hint">{t.globe.hint}</span>
      </div>
    </div>
  );
};

export default Globe3D;
