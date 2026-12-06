// src/test/components/testGlobeScene.test.js
/* eslint-disable no-magic-numbers -- literal geometry fixtures */
import { describe, it, expect } from "vitest";
import { spinEnvelope } from "../../components/globeScene.js";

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
