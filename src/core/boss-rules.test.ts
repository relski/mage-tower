import { describe, expect, it } from "vitest";
import { slotsInEffectOrder } from "./loadout";
import { releaseCast } from "./round";
import { resolveCast } from "./scoring";
import { makeState, num, unstable } from "./test-helpers";
import type { Loadout, StageRule, StageState } from "./types";
import { fire } from "../data/cards/elements";
import { crackedStaff } from "../data/cards/items";
import { pierce } from "../data/cards/modifiers";

// the reference cast from scoring.test.ts: draw 5, Unstable, 3 scores 84 with this loadout
// (power 8 × 2 = 16, Fire +20, Cracked Staff +20, Pierce ×1.5 = 84)
const loadout: Loadout = [crackedStaff, pierce, null, null, null];
const channel = [num(5), unstable, num(3)];

const stateWith = (rule: StageRule | null, overrides: Partial<StageState> = {}): StageState =>
  makeState({ channel, rule, ...overrides });

const cast = (rule: StageRule | null, overrides: Partial<StageState> = {}) =>
  resolveCast(loadout, stateWith(rule, overrides), fire);

describe("slotsInEffectOrder", () => {
  it("keeps the effect order (the element first) and says which slot each card is in", () => {
    const entries = slotsInEffectOrder(loadout, fire);

    expect(entries.map((entry) => entry.slot)).toEqual([null, 0, 1, 2, 3, 4]);
    expect(entries[0]?.card).toBe(fire);
    expect(entries[1]?.card).toBe(crackedStaff);
    expect(entries[2]?.card).toBe(pierce);
  });
});

describe("resolveCast: boss rules", () => {
  it("scores the reference cast as 91 without a rule", () => {
    expect(cast(null).score).toBe(91);
  });

  it("silenceElement: the element does not trigger and gains no stack", () => {
    const result = cast({ kind: "silenceElement" });

    // 16, Fire is silenced, Staff +20 = 36, Pierce ×1.5 = 54
    expect(result.score).toBe(54);
    expect(result.trace.map((step) => step.total)).toEqual([16, 16, 36, 54]);
    expect(result.trace[1]).toEqual({ source: fire.name, description: "is silenced", total: 16 });
    expect(result.nextState.stacks).toEqual({});
  });

  it("sealedSlot: the card in that slot does nothing, wherever it is", () => {
    const first = cast({ kind: "sealedSlot", slot: 0 });
    const second = cast({ kind: "sealedSlot", slot: 1 });

    // Staff sealed: 16, Fire +25 = 41, Staff is sealed, Pierce ×1.5 = 61
    expect(first.score).toBe(61);
    expect(first.trace.map((step) => step.total)).toEqual([16, 41, 41, 41, 61]);
    expect(first.trace[3]).toEqual({
      source: crackedStaff.name,
      description: "is sealed",
      total: 41,
    });
    // Pierce sealed: 16, Fire +25, Staff +20 = 61
    expect(second.score).toBe(61);
  });

  it("sealedSlot: sealing an empty slot changes nothing", () => {
    expect(cast({ kind: "sealedSlot", slot: 4 }).score).toBe(91);
  });

  it("armor: takes damage off the cast after every card, and shows it in the trace", () => {
    const result = cast({ kind: "armor", value: 20 });

    expect(result.score).toBe(71);
    expect(result.trace.at(-1)).toEqual({
      source: "Boss rule",
      description: "armor takes 20",
      total: 71,
    });
  });

  it("armor: never takes a cast below 0 and shows what it really took", () => {
    const result = cast({ kind: "armor", value: 1000 });

    expect(result.score).toBe(0);
    expect(result.trace.at(-1)?.description).toBe("armor takes 91");
  });

  it("armor: does not touch a backfire, which already scores 0", () => {
    const result = cast({ kind: "armor", value: 20 }, { channel: [unstable, unstable] });

    expect(result.backfired).toBe(true);
    expect(result.score).toBe(0);
    expect(result.trace).toHaveLength(1);
  });

  it("halfFirstCast: halves only the first cast, rounding down", () => {
    const first = cast({ kind: "halfFirstCast" });

    expect(first.score).toBe(45);
    expect(first.trace.at(-1)).toEqual({
      source: "Boss rule",
      description: "first cast is halved",
      total: 45,
    });
    expect(cast({ kind: "halfFirstCast" }, { castNumber: 2 }).score).toBe(
      cast(null, { castNumber: 2 }).score,
    );
  });

  it("rules for the channel and the stage bookkeeping leave the score alone", () => {
    const rules: StageRule[] = [
      { kind: "extraUnstable", cards: 3 },
      { kind: "regeneration", heal: 30 },
      { kind: "backfireCost", casts: 2 },
    ];

    for (const rule of rules) {
      expect(cast(rule).score).toBe(91);
    }
  });
});

describe("releaseCast: boss rules", () => {
  const release = (rule: StageRule | null, overrides: Partial<StageState> = {}) =>
    releaseCast(stateWith(rule, { targetHp: 500, ...overrides }), loadout, fire);

  it("regeneration: heals after a cast that does not end the stage", () => {
    const result = release({ kind: "regeneration", heal: 30 });

    expect(result.score).toBe(91);
    expect(result.nextState.totalDamage).toBe(61);
    expect(result.nextState.status).toBe("ready");
    expect(result.trace.at(-1)).toEqual({
      source: "Boss rule",
      description: "heals 30 HP",
      total: 91,
    });
  });

  it("regeneration: never takes the total damage below 0", () => {
    expect(release({ kind: "regeneration", heal: 1000 }).nextState.totalDamage).toBe(0);
  });

  it("regeneration: does not heal a cast that clears the stage", () => {
    const result = release({ kind: "regeneration", heal: 30 }, { targetHp: 91 });

    expect(result.nextState.status).toBe("cleared");
    expect(result.nextState.totalDamage).toBe(91);
    expect(result.trace.some((step) => step.description.includes("heals"))).toBe(false);
  });

  it("backfireCost: a backfire uses up the set number of casts", () => {
    const result = release(
      { kind: "backfireCost", casts: 2 },
      { channel: [unstable, unstable], castsRemaining: 4 },
    );

    expect(result.backfired).toBe(true);
    expect(result.nextState.castsRemaining).toBe(2);
    expect(result.nextState.castNumber).toBe(2);
    expect(result.nextState.status).toBe("ready");
    expect(result.trace.at(-1)?.description).toBe("the backfire costs 2 casts");
  });

  it("backfireCost: can fail the stage, and the casts never go below 0", () => {
    const result = release(
      { kind: "backfireCost", casts: 2 },
      { channel: [unstable, unstable], castsRemaining: 1 },
    );

    expect(result.nextState.castsRemaining).toBe(0);
    expect(result.nextState.status).toBe("failed");
  });

  it("backfireCost: a cast that does not backfire still costs one cast", () => {
    const result = release({ kind: "backfireCost", casts: 2 }, { castsRemaining: 4 });

    expect(result.backfired).toBe(false);
    expect(result.nextState.castsRemaining).toBe(3);
  });
});
