import { describe, expect, it } from "vitest";
import { num, unstable } from "../../core/test-helpers";
import type { ChannelCard } from "../../core/types";
import { applyPick, createGame } from "../../state/game";
import { channelPanel } from "./channel-panel";

function panelWithCasts(casts: number): string {
  const game = applyPick(createGame(123), "fire");
  const stage = { ...game.stage!, castsRemaining: casts };

  return channelPanel(game, stage, null);
}

describe("channelPanel casts left", () => {
  it("shows one magic circle for every cast left", () => {
    expect(panelWithCasts(4).match(/class="cast-pip"/g)).toHaveLength(4);
    expect(panelWithCasts(6).match(/class="cast-pip"/g)).toHaveLength(6);
  });

  it("takes one circle away for every cast released", () => {
    const before = panelWithCasts(4).match(/class="cast-pip"/g)?.length ?? 0;
    const after = panelWithCasts(3).match(/class="cast-pip"/g)?.length ?? 0;

    expect(before - after).toBe(1);
  });

  it("shows no circles when no cast is left", () => {
    expect(panelWithCasts(0).match(/class="cast-pip"/g)).toBeNull();
  });

  it("tells a screen reader the count, and hides the decorative icons", () => {
    expect(panelWithCasts(4)).toContain('aria-label="4 casts left"');
    expect(panelWithCasts(1)).toContain('aria-label="1 cast left"');
    expect(panelWithCasts(4)).toContain('role="img"');
  });

  it("starts the stage with as many circles as the enemy has casts", () => {
    const game = applyPick(createGame(123), "ice");
    const html = channelPanel(game, game.stage!, null);

    expect(html.match(/class="cast-pip"/g)).toHaveLength(game.stage!.castsRemaining);
  });
});

describe("channelPanel multiplier", () => {
  const panelWithChannel = (channel: ChannelCard[]): string => {
    const game = applyPick(createGame(123), "fire");

    return channelPanel(game, { ...game.stage!, channel }, null);
  };

  it("marks the multiplier value so the app can pop it when it changes", () => {
    // two cards: ×1.5
    expect(panelWithChannel([num(5), num(3)])).toMatch(/class="stat-value" data-multiplier>1\.5</);
  });

  it("shows a different value for a longer channel", () => {
    expect(panelWithChannel([num(5), num(3), num(2)])).toMatch(/data-multiplier>2</);
  });

  it("shows no multiplier while the channel is empty", () => {
    expect(panelWithChannel([])).not.toContain("data-multiplier");
  });

  it("counts an Unstable card in the channel for the multiplier", () => {
    expect(panelWithChannel([num(5), unstable])).toMatch(/data-multiplier>1\.5</);
  });
});
