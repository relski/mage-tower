import { describe, expect, it } from "vitest";
import { BOSS_POOL, MOB_POOL } from "../data/stages/rounds";
import { enemyArt } from "./enemy-art";

describe("enemyArt", () => {
  it.each([...MOB_POOL, ...BOSS_POOL].map(({ name }) => name))(
    "renders the imported image for %s",
    (name) => {
      expect(enemyArt(name)).toMatch(/^<img src="[^"]+" alt="" \/>$/);
    },
  );

  it("uses the generic SVG for an unknown enemy", () => {
    expect(enemyArt("Unknown Enemy")).toContain("<svg ");
    expect(enemyArt("Unknown Enemy")).toContain("</svg>");
  });
});
