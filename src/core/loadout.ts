import type { Card, Loadout } from "./types";
import { pickRandom } from "./rng";

export const SLOT_COUNT = 5;

// The element stays outside the loadout and takes no slot: its effect triggers first, before
// every loadout card, and the loadout cards then trigger from slot 1 to slot 5.
export function cardsInEffectOrder(loadout: Loadout, element: Card | null): (Card | null)[] {
  return [element, ...loadout];
}

// the same order, but each entry also says which loadout slot its card is in (null for the element)
export type SlotEntry = { card: Card | null, slot: number | null };

export function slotsInEffectOrder(loadout: Loadout, element: Card | null): SlotEntry[] {
  return [{ card: element, slot: null }, ...loadout.map((card, slot) => ({ card, slot }))];
}

// the starting loadout: a random item and modifier, followed by three empty slots
export function createStartingLoadout(
  modifiers: readonly Card[],
  items: readonly Card[],
  seed: number,
): { loadout: Loadout; seed: number } {
  const modifier = pickRandom(modifiers, seed);
  const item = pickRandom(items, modifier.seed);

  return {
    loadout: [item.value, modifier.value, null, null, null],
    seed: item.seed,
  };
}

// swaps two slots and returns a new loadout (empty slots can be swapped too)
export function swapSlots(loadout: Loadout, a: number, b: number): Loadout {
  const valid = (index: number): boolean =>
    Number.isInteger(index) && index >= 0 && index < loadout.length;

  if (!valid(a) || !valid(b)) {
    throw new Error(`Cannot swap slots ${a} and ${b}`);
  }

  const next = [...loadout];
  [next[a], next[b]] = [loadout[b] as Card | null, loadout[a] as Card | null];

  return next;
}
