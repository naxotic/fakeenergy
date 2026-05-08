import { readFileSync } from "fs";
import { join } from "path";
import { describe, it, expect } from "vitest";

describe("#12 — tariff card prices invisible (low-contrast inline color)", () => {
  const cardSrc = readFileSync(
    join(process.cwd(), "src/components/EnergyCard.tsx"),
    "utf-8",
  );

  it("should NOT hardcode a near-white inline color on the price element", () => {
    expect(cardSrc).not.toMatch(/className="price"[^>]*style=\{\{[^}]*color:\s*"#fafafa"/);
  });

  it("should NOT use any near-white inline color (#f0–#ff range) on price", () => {
    expect(cardSrc).not.toMatch(/className="price"[^>]*style=\{\{[^}]*color:\s*"#[fF][a-fA-F0-9]{5}"/);
  });
});
