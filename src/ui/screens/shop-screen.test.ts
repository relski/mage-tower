import { describe, expect, it } from "vitest";
import { makeState } from "../../core/test-helpers";
import { applyPick, createGame } from "../../state/game";
import type { Game } from "../../state/game";
import type { UiState } from "../ui-state";
import { shopScreen } from "./shop-screen";

const ui: UiState = {
  backfirePreview: null,
  cast: null,
  menuOpen: false,
  activeTab: "enemy",
  shopTab: "buy",
  confirmReward: null,
  pickElement: null,
  startingLoadoutOpen: false,
};

function shopGame(stageIndex: number): Game {
  return {
    ...applyPick(createGame(1), "fire"),
    phase: "shop",
    stage: makeState({ status: "cleared" }),
    stageIndex,
  };
}

describe("shop tower progression", () => {
  // the stages of the round, then the next round
  it.each([
    [0, ["is-complete", "is-next", "is-upcoming", "is-upcoming"]],
    [1, ["is-complete", "is-complete", "is-next", "is-upcoming"]],
    [2, ["is-complete", "is-complete", "is-complete", "is-next"]],
  ])("shows progress after stage %i", (stageIndex, states) => {
    const html = shopScreen(shopGame(stageIndex), ui);
    const steps = [...html.matchAll(/class="tower-step ([^"]+)"/g)];

    expect(steps.map((step) => step[1])).toEqual(states);
    expect(html.indexOf('class="tower-progress"')).toBeLessThan(
      html.indexOf('data-action="next"'),
    );
    expect(html.match(/aria-current="step"/g)).toHaveLength(1);
  });

  it("has a title and the round number", () => {
    const html = shopScreen(shopGame(0), ui);

    expect(html).toContain("Tower progression");
    expect(html).toContain("Round 1");
  });

  it("labels the stages, the boss and the next round", () => {
    const html = shopScreen(shopGame(0), ui);

    for (const label of ["Enemy 1", "Enemy 2", "Boss", "Next Round"]) {
      expect(html).toContain(`<span class="tower-label">${label}</span>`);
    }
  });

  it.each([
    [0, 0],
    [1, 1 / 3],
    [2, 2 / 3],
  ])("fills the bar up to the last cleared stage after stage %i", (stageIndex, fill) => {
    const html = shopScreen(shopGame(stageIndex), ui);
    const match = html.match(/--steps: (\d+); --fill: ([\d.]+)/);

    expect(match).not.toBe(null);
    expect(Number(match![1])).toBe(4);
    expect(Number(match![2])).toBeCloseTo(fill, 3);
  });

  it("locks the next round until the boss is beaten, then opens it", () => {
    const beforeBoss = shopScreen(shopGame(1), ui);
    const afterBoss = shopScreen(shopGame(2), ui);

    const nextRoundNode = (html: string): string =>
      html.slice(html.lastIndexOf('<span class="tower-node"'), html.indexOf('class="tower-label">Next Round'));

    // the locked padlock is grey, the open one gold
    expect(nextRoundNode(beforeBoss)).toContain("#8C8C8C");
    expect(nextRoundNode(beforeBoss)).not.toContain("#C9962B");
    expect(nextRoundNode(afterBoss)).toContain("#C9962B");
  });

  it("shows the crown for the boss until it is beaten", () => {
    const beforeBoss = shopScreen(shopGame(1), ui);
    const afterBoss = shopScreen(shopGame(2), ui);

    expect(beforeBoss).toContain("#A5522B");
    expect(afterBoss).not.toContain("#A5522B");
  });
});
