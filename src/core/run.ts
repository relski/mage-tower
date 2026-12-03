import type { Card, ChannelCard, Loadout } from "./types";
import { SLOT_COUNT } from "./loadout";
import { pickRandom } from "./rng";
import {
  ADD_NUMBER_PRICE,
  CARD_PRICE,
  NUMBER_CARD_VALUES,
  REMOVE_LOWEST_PRICE,
  SLOT_UNLOCK_PRICES,
  STAGE_CLEAR_GOLD,
  STARTING_UNLOCKED_SLOTS,
  UNUSED_CAST_GOLD,
} from "../data/tuning";

// what the player can buy in the shop
export type ShopOffer =
  | { kind: "card", card: Card, price: number }
  | { kind: "addNumber", value: number, price: number }
  | { kind: "removeLowestNumber", price: number }
  | { kind: "unlockSlot", slot: number, price: number };

// gold for clearing a stage: a flat amount plus a bonus for every cast left over
export function stageClearGold(castsRemaining: number): number {
  return STAGE_CLEAR_GOLD + UNUSED_CAST_GOLD * Math.max(0, castsRemaining);
}

export function describeOffer(offer: ShopOffer): string {
  switch (offer.kind) {
    case "card":
      return `${offer.card.name}: ${offer.card.description ?? offer.card.type}`;
    case "addNumber":
      return `Add a ${offer.value} card to your channel deck`;
    case "removeLowestNumber":
      return "Remove your lowest number card from your channel deck";
    case "unlockSlot":
      return `Unlock loadout slot ${offer.slot + 1}`;
  }
}

// channel deck changes: each returns a new deck and leaves the old one alone

export function addNumberCard(deck: readonly ChannelCard[], value: number): ChannelCard[] {
  return [...deck, { kind: "number", value }];
}

export function removeLowestNumberCard(deck: readonly ChannelCard[]): ChannelCard[] {
  let lowestIndex = -1;
  let lowestValue = Infinity;

  deck.forEach((card, index) => {
    if (card.kind === "number" && card.value < lowestValue) {
      lowestValue = card.value;
      lowestIndex = index;
    }
  });

  if (lowestIndex === -1) {
    throw new Error("The deck has no number card to remove");
  }

  return deck.filter((_, i) => i !== lowestIndex);
}

// prefers cards the loadout does not already hold; falls back to the whole pool
function freshCards(pool: readonly Card[], loadout: Loadout): readonly Card[] {
  const owned = new Set(
    loadout.filter((card): card is Card => card !== null).map((card) => card.id),
  );
  const fresh = pool.filter((card) => !owned.has(card.id));

  return fresh.length > 0 ? fresh : pool;
}

function hasNumber(deck: readonly ChannelCard[]): boolean {
  return deck.some((card) => card.kind === "number");
}

// Shop offers: a modifier, an item, a number card for the deck, removing the lowest number
// (while the deck has one), and the next slot unlock (while there are locked slots left).
export function createShopOffers(
  loadout: Loadout,
  unlockedSlots: number,
  deck: readonly ChannelCard[],
  modifiers: readonly Card[],
  items: readonly Card[],
  seed: number,
): { offers: ShopOffer[]; seed: number } {
  const modifier = pickRandom(freshCards(modifiers, loadout), seed);
  const item = pickRandom(freshCards(items, loadout), modifier.seed);
  const number = pickRandom(NUMBER_CARD_VALUES, item.seed);

  const offers: ShopOffer[] = [
    { kind: "card", card: modifier.value, price: CARD_PRICE },
    { kind: "card", card: item.value, price: CARD_PRICE },
    { kind: "addNumber", value: number.value, price: ADD_NUMBER_PRICE },
  ];

  if (hasNumber(deck)) {
    offers.push({ kind: "removeLowestNumber", price: REMOVE_LOWEST_PRICE });
  }

  const slotPrice = SLOT_UNLOCK_PRICES[unlockedSlots - STARTING_UNLOCKED_SLOTS];

  if (unlockedSlots < SLOT_COUNT && slotPrice !== undefined) {
    offers.push({ kind: "unlockSlot", slot: unlockedSlots, price: slotPrice });
  }

  return { offers, seed: number.seed };
}

// puts a card into an unlocked slot, replacing whatever was there
export function placeCard(
  loadout: Loadout,
  card: Card,
  slot: number,
  unlockedSlots: number,
): { loadout: Loadout; replaced: Card | null } {
  if (card.type === "element") {
    throw new Error("Elements cannot be placed in the loadout");
  }

  if (!Number.isInteger(slot) || slot < 0 || slot >= unlockedSlots) {
    throw new Error(`Slot ${slot} is not an unlocked slot`);
  }

  const next = [...loadout];
  const replaced = next[slot] ?? null;
  next[slot] = card;

  return { loadout: next, replaced };
}
