import { describe, it, expect } from "vitest";
import { analyticsTag } from "../../../scripts/analytics.js";

const TOKEN = "0123456789abcdef0123456789abcdef";

describe("analyticsTag", () => {
  it("returns nothing without a token, so forks and local builds skip it", () => {
    expect(analyticsTag(undefined)).toBe("");
    expect(analyticsTag("")).toBe("");
  });

  it("builds the Cloudflare beacon script for a valid token", () => {
    const tag = analyticsTag(TOKEN);
    expect(tag).toContain(
      'src="https://static.cloudflareinsights.com/beacon.min.js"',
    );
    expect(tag).toContain(`data-cf-beacon='{"token": "${TOKEN}"}'`);
    expect(tag).toContain('type="module"');
  });

  it("rejects anything that is not a 32-character hex token", () => {
    expect(() => analyticsTag("not-a-token")).toThrow(/CF_BEACON_TOKEN/);
    expect(() => analyticsTag(`${TOKEN}'><script>`)).toThrow();
  });
});
