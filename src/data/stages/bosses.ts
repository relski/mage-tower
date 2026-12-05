import type { StageConfig, StageRule } from "../../core/types";

// The rules a boss can get. When a boss stage starts, one rule is rolled from this list with the
// seeded RNG, whichever boss it is, so the same boss can come with different rules.
// Numbers are placeholders to tune with playtests and the balance simulation.
export const BOSS_RULES = [
  { kind: "multiplierCap", max: 2 },
  // { kind: "unstableLimitDelta", value: -1 },
  { kind: "halfValueAbove", threshold: 5 },
  // { kind: "silenceElement" },
  { kind: "armor", value: 20 },
  { kind: "extraUnstable", cards: 3 },
  { kind: "regeneration", heal: 30 },
  { kind: "halfFirstCast" },
  { kind: "backfireCost", casts: 2 },
  { kind: "sealedSlot", slot: 0 },
] as const satisfies readonly StageRule[];

// The bosses have the same numbers for now: what sets the fights apart is the rolled rule, and
// the numbers should be tuned per boss after the balance simulation. The rule is left null here
// because it is rolled when the stage starts (see startStage in state/game.ts).
function boss(name: string): StageConfig {
  return {
    name,
    hp: { minValue: 400, maxValue: 500 },
    hpGrowthPerRound: { minValue: 50, maxValue: 75 },
    casts: 5,
    rule: null,
  };
}

export const towerWarden = boss("Tower Warden");
export const hollowArchmage = boss("Hollow Archmage");
export const brassSentinel = boss("Brass Sentinel");
export const hexweaver = boss("Hexweaver");
export const briarTroll = boss("Briar Troll");
export const slumberingTitan = boss("Slumbering Titan");
export const iceGolem = boss("Ice Golem");
export const sigilKeeper = boss("Sigil Keeper");
