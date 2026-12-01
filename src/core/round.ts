import type {
  CastResult,
  Card,
  ChannelCard,
  ChannelRules,
  Loadout,
  StageSetup,
  StageState,
  StageStatus,
} from "./types";
import { drawCard, isBackfired } from "./channel";
import { shuffle } from "./rng";
import { resolveCast } from "./scoring";
import { DEFAULT_CHANNEL_RULES, MAX_CHANNEL_SIZE } from "../data/tuning";

export type DrawResult = {
  card: ChannelCard;
  backfired: boolean;
  nextState: StageState;
};

// builds a fresh stage: the deck is shuffled with the seed and the stage starts "ready"
export function createStage(
  config: StageSetup,
  deck: readonly ChannelCard[],
  seed: number,
): StageState {
  const shuffled = shuffle(deck, seed);

  return {
    name: config.name,
    rule: config.rule,
    targetHp: config.hp,
    castsRemaining: config.casts,
    castNumber: 1,
    totalDamage: 0,
    drawPile: shuffled.cards,
    discardPile: [],
    channel: [],
    stacks: {},
    status: "ready",
    seed: shuffled.seed,
  };
}

function isOver(state: StageState): boolean {
  return state.status === "cleared" || state.status === "failed";
}

// can the player draw another card right now?
// the caller supplies rules built from the element, loadout and stage rule
export function canDraw(
  state: StageState,
  rules: ChannelRules = DEFAULT_CHANNEL_RULES,
): boolean {
  return (
    !isOver(state) &&
    state.channel.length < MAX_CHANNEL_SIZE &&
    !isBackfired(state.channel, rules) &&
    state.drawPile.length > 0
  );
}

// can the player release the channel right now?
export function canRelease(state: StageState): boolean {
  return !isOver(state) && state.channel.length > 0;
}

// the channel releases by itself when it is full or has backfired
export function shouldAutoRelease(
  state: StageState,
  rules: ChannelRules = DEFAULT_CHANNEL_RULES,
): boolean {
  return (
    canRelease(state) &&
    (state.channel.length >= MAX_CHANNEL_SIZE || isBackfired(state.channel, rules))
  );
}

// draws one card into the channel and marks the stage as "casting"
export function drawIntoChannel(
  state: StageState,
  rules: ChannelRules = DEFAULT_CHANNEL_RULES,
): DrawResult {
  if (isOver(state)) {
    throw new Error("Cannot draw: the stage is over");
  }

  const result = drawCard(state, rules);

  return {
    ...result,
    nextState: { ...result.nextState, status: "casting" },
  };
}

// releases the channel: scores the cast, then does the stage bookkeeping.
// This is the only place that changes castNumber and castsRemaining, and the only place
// that reshuffles the discard pile into the draw pile.
export function releaseCast(
  state: StageState,
  loadout: Loadout,
  element: Card | null = null,
): CastResult {
  if (isOver(state)) {
    throw new Error("Cannot release: the stage is over");
  }

  if (state.channel.length === 0) {
    throw new Error("Cannot release: the channel is empty");
  }

  const result = resolveCast(loadout, state, element);
  const rule = state.rule;
  let trace = result.trace;

  let totalDamage = state.totalDamage + result.score;
  let castsRemaining = state.castsRemaining - 1;

  // boss rule: a backfire uses up more than one cast
  if (result.backfired && rule?.kind === "backfireCost" && rule.casts > 1) {
    castsRemaining = Math.max(0, state.castsRemaining - rule.casts);
    trace = [
      ...trace,
      { source: "Boss rule", description: `the backfire costs ${rule.casts} casts`, total: 0 },
    ];
  }

  let status: StageStatus = "ready";

  if (totalDamage >= state.targetHp) {
    status = "cleared";
  } else if (castsRemaining <= 0) {
    status = "failed";
  }

  // boss rule: the boss heals after a cast that did not end the stage
  if (status === "ready" && rule?.kind === "regeneration" && rule.heal > 0) {
    totalDamage = Math.max(0, totalDamage - rule.heal);
    trace = [
      ...trace,
      { source: "Boss rule", description: `heals ${rule.heal} HP`, total: result.score },
    ];
  }

  let drawPile = state.drawPile;
  let discardPile = [...state.discardPile, ...state.channel];
  let seed = result.nextState.seed;

  // a stage that goes on never starts a cast with nothing to draw: when the draw pile is
  // empty, the discard pile (including the cards just released) is shuffled back into it
  if (status === "ready" && drawPile.length < 5 && discardPile.length > 0) {
    const reshuffled = shuffle([...drawPile, ...discardPile], seed);

    drawPile = reshuffled.cards;
    discardPile = [];
    seed = reshuffled.seed;
  }

  return {
    ...result,
    trace,
    nextState: {
      ...result.nextState,
      totalDamage,
      castsRemaining,
      castNumber: state.castNumber + 1,
      drawPile,
      discardPile,
      channel: [],
      status,
      seed,
    },
  };
}
