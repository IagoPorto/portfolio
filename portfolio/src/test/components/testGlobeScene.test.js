// src/test/components/testGlobeScene.test.js
/* eslint-disable no-magic-numbers -- literal geometry fixtures */
import { describe, it, expect } from "vitest";
import {
  dragAngle,
  easeSpin,
  flickSpeed,
  gridLines,
  spinEnvelope,
} from "../../components/globeScene.js";

describe("spinEnvelope", () => {
  it("measures the furthest distance from the spin axis", () => {
    const positions = new Float32Array([3, 0, 4, -1, 2, 0]);
    expect(spinEnvelope(positions, 1).radius).toBeCloseTo(5);
  });

  it("keeps tall points in view when they swing towards the camera", () => {
    // r = 1, |y| = 2, tan(half fov) = 0.5 -> camera at least 1 + 2 / 0.5 away
    const positions = new Float32Array([1, -2, 0]);
    expect(spinEnvelope(positions, 0.5).verticalDistance).toBeCloseTo(5);
  });
});

describe("spin by dragging", () => {
  it("turns about once for a drag across the whole canvas", () => {
    expect(dragAngle(100, 1000)).toBeCloseTo((Math.PI * 2) / 10);
    expect(dragAngle(-100, 1000)).toBeCloseTo(-(Math.PI * 2) / 10);
  });

  it("follows a fast drag but caps the flick it leaves", () => {
    expect(dragAngle(300, 300)).toBeCloseTo(Math.PI * 2);
    expect(flickSpeed(Math.PI * 2)).toBe(0.35);
    expect(flickSpeed(-Math.PI * 2)).toBe(-0.35);
    expect(flickSpeed(0.1)).toBe(0.1);
  });

  it("eases a flick back to the normal spin", () => {
    let velocity = 0.3;
    for (let i = 0; i < 200; i += 1) velocity = easeSpin(velocity, 0.005);
    expect(velocity).toBeCloseTo(0.005, 4);
    expect(easeSpin(0.005, 0.005)).toBe(0.005);
  });
});

describe("gridLines", () => {
  it("draws both sets of floor lines, ending on the edges", () => {
    // 2 cells across (x = -1, 0, 1) and 3 deep (z = -2 … 1): 3 + 4 lines.
    const points = gridLines(1, 2, 1, 1);
    expect(points.length).toBe((3 + 4) * 6);
    expect(points.slice(0, 6)).toEqual(new Float32Array([-1, 0, -2, -1, 0, 1]));
  });
});
