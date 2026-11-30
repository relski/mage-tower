import type { StageConfig } from "../../core/types";
import {
  briarTroll,
  brassSentinel,
  iceGolem,
  hexweaver,
  hollowArchmage,
  sigilKeeper,
  slumberingTitan,
  towerWarden,
} from "./bosses";
import {
  bogSlime,
  caveSpider,
  cinderImp,
  crystalGargoyle,
  ghoulCrawler,
  goblinScout,
  rustedKnight,
  shadowWisp,
  shieldKnight,
  skeletonGuard,
  stoneGolem,
  towerBat,
} from "./enemies";

// How a round is built: MOBS_PER_ROUND stages that each get a random mob, then a boss.
// Every mob can appear in any mob stage, and any boss can be the boss of any round. The game
// picks with the seeded RNG each time a stage starts (a mob is never the one just fought), so
// the rounds of a run differ and the same seed repeats the same run. The boss also gets a random
// rule (see BOSS_RULES in bosses.ts). Enemy names must be unique: the art and the tests look an
// enemy up by name.
export const MOB_POOL: readonly StageConfig[] = [
  goblinScout,
  towerBat,
  bogSlime,
  stoneGolem,
  shieldKnight,
  crystalGargoyle,
  skeletonGuard,
  caveSpider,
  cinderImp,
  ghoulCrawler,
  rustedKnight,
  shadowWisp,
];

export const BOSS_POOL: readonly StageConfig[] = [
  towerWarden,
  hollowArchmage,
  brassSentinel,
  hexweaver,
  briarTroll,
  slumberingTitan,
  iceGolem,
  sigilKeeper,
];

export const MOBS_PER_ROUND = 2;

// the stages of a round, in order: the mobs, then the boss (the last stage)
export const STAGES_PER_ROUND = MOBS_PER_ROUND + 1;
export const BOSS_STAGE_INDEX = MOBS_PER_ROUND;
