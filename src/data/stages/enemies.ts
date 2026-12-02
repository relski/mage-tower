import type { StageConfig } from "../../core/types";

// The normal enemies (mobs). rounds.ts puts them in one pool: any of them can be the first or
// the second mob of a round. All numbers are placeholders to tune with playtests and the
// balance simulation.

export const goblinScout: StageConfig = {
  name: "Goblin Scout",
  hp: { minValue: 230, maxValue: 270 },
  hpGrowthPerRound: { minValue: 20, maxValue: 30 },
  casts: 4,
  rule: null,
};

// a short fight: one cast fewer, so a backfire hurts more and burst builds shine
export const towerBat: StageConfig = {
  name: "Tower Bat",
  hp: { minValue: 170, maxValue: 200 },
  hpGrowthPerRound: { minValue: 15, maxValue: 25 },
  casts: 4,
  rule: null,
};

// a long fight: two more casts for more HP, which rewards builds that grow over time
export const bogSlime: StageConfig = {
  name: "Bog Slime",
  hp: { minValue: 340, maxValue: 380 },
  hpGrowthPerRound: { minValue: 30, maxValue: 40 },
  casts: 6,
  rule: null,
};

export const stoneGolem: StageConfig = {
  name: "Stone Golem",
  hp: { minValue: 280, maxValue: 320 },
  hpGrowthPerRound: { minValue: 30, maxValue: 40 },
  casts: 5,
  rule: null,
};

// a mild version of the boss's multiplier cap: deep draws help less
export const shieldKnight: StageConfig = {
  name: "Shield Knight",
  hp: { minValue: 280, maxValue: 320 },
  hpGrowthPerRound: { minValue: 30, maxValue: 40 },
  casts: 5,
  rule: { kind: "multiplierCap", max: 2.5 },
};

// a mild version of the boss's half-value rule: only the biggest number cards are cut
export const crystalGargoyle: StageConfig = {
  name: "Crystal Gargoyle",
  hp: { minValue: 260, maxValue: 300 },
  hpGrowthPerRound: { minValue: 20, maxValue: 30 },
  casts: 5,
  rule: { kind: "halfValueAbove", threshold: 5 },
};

// a plain fight, a little tougher than the Goblin Scout
export const skeletonGuard: StageConfig = {
  name: "Skeleton Guard",
  hp: { minValue: 250, maxValue: 290 },
  hpGrowthPerRound: { minValue: 25, maxValue: 35 },
  casts: 4,
  rule: null,
};

// a weak fight, a breather between harder mobs
export const caveSpider: StageConfig = {
  name: "Cave Spider",
  hp: { minValue: 200, maxValue: 240 },
  hpGrowthPerRound: { minValue: 20, maxValue: 30 },
  casts: 4,
  rule: null,
};

// a short, sharp fight like the Tower Bat, with a little more HP
export const cinderImp: StageConfig = {
  name: "Cinder Imp",
  hp: { minValue: 190, maxValue: 220 },
  hpGrowthPerRound: { minValue: 15, maxValue: 25 },
  casts: 4,
  rule: null,
};

// a longer fight: five casts for more HP
export const ghoulCrawler: StageConfig = {
  name: "Ghoul Crawler",
  hp: { minValue: 290, maxValue: 330 },
  hpGrowthPerRound: { minValue: 30, maxValue: 40 },
  casts: 5,
  rule: null,
};

// a tank: a lot of HP for four casts
export const rustedKnight: StageConfig = {
  name: "Rusted Knight",
  hp: { minValue: 320, maxValue: 360 },
  hpGrowthPerRound: { minValue: 35, maxValue: 45 },
  casts: 5,
  rule: null,
};

// a mild half-value rule that already cuts the 7s of the starting deck, in a five-cast fight
export const shadowWisp: StageConfig = {
  name: "Shadow Wisp",
  hp: { minValue: 260, maxValue: 300 },
  hpGrowthPerRound: { minValue: 30, maxValue: 40 },
  casts: 5,
  rule: { kind: "halfValueAbove", threshold: 6 },
};
