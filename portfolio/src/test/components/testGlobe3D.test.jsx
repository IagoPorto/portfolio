// src/test/components/testGlobe3D.test.jsx
import { render, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, vi, expect, beforeEach } from "vitest";
import Globe3D from "../../components/Globe3D";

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
    );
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
