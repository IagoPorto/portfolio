/* eslint-disable no-magic-numbers -- literal angles */
// src/test/components/testGlobe3D.test.jsx
import { render, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, vi, expect, beforeEach } from "vitest";
import Globe3D from "../../components/Globe3D";
import { headingOf } from "../../components/heading.js";

const cleanup = vi.fn();
const mountGlobe = vi.fn(() => cleanup);

vi.mock("../../components/globeScene.js", () => ({ mountGlobe }));

describe("Globe3D", () => {
  beforeEach(() => {
    mountGlobe.mockClear();
    cleanup.mockClear();
  });

  it("renders a decorative container", () => {
    const { getByTestId } = render(<Globe3D />);
    const div = getByTestId("globe");
    expect(div).toHaveClass("globe");
    expect(div).toHaveAttribute("aria-hidden", "true");
  });

  it("lazily mounts the 3D scene once the page is idle", async () => {
    const { getByTestId } = render(<Globe3D />);
    await waitFor(() => expect(mountGlobe).toHaveBeenCalledTimes(1));
    expect(mountGlobe).toHaveBeenCalledWith(
      getByTestId("globe"),
      expect.objectContaining({ current: expect.any(Number) }),
      expect.objectContaining({ onRotate: expect.any(Function) }),
    );
  });

  it("shows a terminal HUD and updates its heading as the duck turns", async () => {
    const { getByTestId, getByText } = render(<Globe3D />);
    expect(getByText(/rubber_duck\.exe/)).toBeInTheDocument();
    expect(getByText("drag to spin")).toBeInTheDocument();
    expect(getByTestId("globe")).toHaveTextContent("rot 000°");

    await waitFor(() => expect(mountGlobe).toHaveBeenCalled());
    const { onRotate } = mountGlobe.mock.calls[0][2];
    onRotate(Math.PI / 2);
    expect(getByTestId("globe")).toHaveTextContent("rot 090°");
  });

  it("formats any rotation as a heading from 000 to 359", () => {
    expect(headingOf(0)).toBe("000");
    expect(headingOf(-Math.PI / 2)).toBe("270");
    expect(headingOf(Math.PI * 4 + 0.01)).toBe("001");
  });

  it("speeds up rotation on hover and restores it on leave", async () => {
    const { getByTestId } = render(<Globe3D />);
    await waitFor(() => expect(mountGlobe).toHaveBeenCalled());
    const speedRef = mountGlobe.mock.calls[0][1];
    const initial = speedRef.current;

    fireEvent.mouseEnter(getByTestId("globe"));
    expect(speedRef.current).toBeGreaterThan(initial);

    fireEvent.mouseLeave(getByTestId("globe"));
    expect(speedRef.current).toBe(initial);
  });

  it("disposes the scene on unmount", async () => {
    const { unmount } = render(<Globe3D />);
    await waitFor(() => expect(mountGlobe).toHaveBeenCalled());
    unmount();
    expect(cleanup).toHaveBeenCalledTimes(1);
  });
});
