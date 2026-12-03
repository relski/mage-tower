import { describe, expect, it } from "vitest";
import {
  addNumberCard,
  createShopOffers,
  describeOffer,
  placeCard,
  removeLowestNumberCard,
  stageClearGold,
} from "./run";
import { num, unstable } from "./test-helpers";
import type { Loadout } from "./types";
import { SLOT_COUNT } from "./loadout";
import { fire } from "../data/cards/elements";
import { ITEMS, crackedStaff } from "../data/cards/items";
import { MODIFIERS, pierce } from "../data/cards/modifiers";
import { createStartingDeck } from "../data/channel-deck";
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

const loadout: Loadout = [crackedStaff, pierce, null, null, null];
const deck = createStartingDeck();

describe("stageClearGold", () => {
  it("pays a flat amount plus a bonus for each cast left over", () => {
    expect(stageClearGold(0)).toBe(STAGE_CLEAR_GOLD);
    expect(stageClearGold(2)).toBe(STAGE_CLEAR_GOLD + 2 * UNUSED_CAST_GOLD);
  });

  it("ignores a negative number of casts", () => {
    expect(stageClearGold(-3)).toBe(STAGE_CLEAR_GOLD);
  });
});

describe("channel deck changes", () => {
  it("addNumberCard adds a number card and leaves the old deck alone", () => {
    const before = [...deck];
    const next = addNumberCard(deck, 9);

    expect(next).toHaveLength(21);
    expect(next.at(-1)).toEqual(num(9));
    expect(deck).toEqual(before);
  });

  it("removeLowestNumberCard removes one copy of the lowest number", () => {
    const next = removeLowestNumberCard([num(3), num(1), unstable, num(1), num(2)]);

    expect(next).toEqual([num(3), unstable, num(1), num(2)]);
  });

  it("removeLowestNumberCard throws when the deck has no number card", () => {
    expect(() => removeLowestNumberCard([unstable])).toThrow();
  });
});

describe("createShopOffers", () => {
  it("offers a modifier, an item, two deck changes and the next slot", () => {
    const { offers } = createShopOffers(
      loadout,
      STARTING_UNLOCKED_SLOTS,
      deck,
      MODIFIERS,
      ITEMS,
      123,
    );

    expect(offers).toHaveLength(5);
    expect(offers[0]?.kind).toBe("card");
    expect(offers[0]?.price).toBe(CARD_PRICE);
    expect(offers[1]?.kind).toBe("card");
    expect(offers[1]?.price).toBe(CARD_PRICE);
    expect(offers[2]?.kind).toBe("addNumber");
    expect(offers[2]?.price).toBe(ADD_NUMBER_PRICE);
    expect(offers[3]).toEqual({ kind: "removeLowestNumber", price: REMOVE_LOWEST_PRICE });
    expect(offers[4]).toEqual({
      kind: "unlockSlot",
      slot: STARTING_UNLOCKED_SLOTS,
      price: SLOT_UNLOCK_PRICES[0],
    });
  });

  it("only adds number cards from the configured values", () => {
    const { offers } = createShopOffers(loadout, 3, deck, MODIFIERS, ITEMS, 123);
    const add = offers.find((offer) => offer.kind === "addNumber");

    if (add?.kind !== "addNumber") {
      throw new Error("The shop did not offer a number card");
    }

    expect([...NUMBER_CARD_VALUES]).toContain(add.value);
  });

  it("prices each later slot unlock separately", () => {
    const second = createShopOffers(loadout, STARTING_UNLOCKED_SLOTS + 1, deck, MODIFIERS, ITEMS, 123);
    const third = createShopOffers(loadout, STARTING_UNLOCKED_SLOTS + 2, deck, MODIFIERS, ITEMS, 123);

    expect(second.offers.at(-1)).toEqual({ kind: "unlockSlot", slot: 3, price: SLOT_UNLOCK_PRICES[1] });
    expect(third.offers.at(-1)).toEqual({ kind: "unlockSlot", slot: 4, price: SLOT_UNLOCK_PRICES[2] });
  });

  it("has one unlock price for every slot that starts locked", () => {
    expect(SLOT_UNLOCK_PRICES).toHaveLength(SLOT_COUNT - STARTING_UNLOCKED_SLOTS);
  });

  it("offers no slot unlock once every slot is unlocked", () => {
    const { offers } = createShopOffers(loadout, 5, deck, MODIFIERS, ITEMS, 123);

    expect(offers.some((offer) => offer.kind === "unlockSlot")).toBe(false);
  });

  it("offers no lowest-number removal when the deck has no number", () => {
    const { offers } = createShopOffers(loadout, 3, [unstable], MODIFIERS, ITEMS, 123);

    expect(offers.some((offer) => offer.kind === "removeLowestNumber")).toBe(false);
  });

  it("does not offer cards the loadout already holds", () => {
    for (let seed = 1; seed <= 100; seed++) {
      const { offers } = createShopOffers(loadout, 3, deck, MODIFIERS, ITEMS, seed);

      expect(offers[0]?.kind === "card" && offers[0].card.id).not.toBe("pierce");
      expect(offers[1]?.kind === "card" && offers[1].card.id).not.toBe("cracked_staff");
    }
  });

  it("falls back to the whole pool when every card is already held", () => {
    const { offers } = createShopOffers(loadout, 3, deck, [pierce], [crackedStaff], 5);

    expect(offers[0]?.kind === "card" && offers[0].card.id).toBe("pierce");
    expect(offers[1]?.kind === "card" && offers[1].card.id).toBe("cracked_staff");
  });

  it("is repeatable for the same seed and returns the next seed", () => {
    const a = createShopOffers(loadout, 3, deck, MODIFIERS, ITEMS, 9);
    const b = createShopOffers(loadout, 3, deck, MODIFIERS, ITEMS, 9);

    expect(a).toEqual(b);
    expect(a.seed).not.toBe(9);
  });
});

describe("placeCard", () => {
  it("puts a card into an empty unlocked slot", () => {
    const result = placeCard(loadout, MODIFIERS[1]!, 3, 4);

    expect(result.loadout[3]).toBe(MODIFIERS[1]);
    expect(result.replaced).toBe(null);
  });

  it("replaces the card in a slot and reports it", () => {
    const result = placeCard(loadout, MODIFIERS[1]!, 1, 3);

    expect(result.loadout[1]).toBe(MODIFIERS[1]);
    expect(result.replaced).toBe(pierce);
  });

  it("does not change the original loadout", () => {
    const before = [...loadout];

    placeCard(loadout, MODIFIERS[1]!, 0, 3);

    expect(loadout).toEqual(before);
  });

  it("throws for a locked or invalid slot", () => {
    expect(() => placeCard(loadout, pierce, 3, 3)).toThrow();
    expect(() => placeCard(loadout, pierce, -1, 3)).toThrow();
    expect(() => placeCard(loadout, pierce, 0.5, 3)).toThrow();
  });

  it("does not allow elements to be placed in the loadout", () => {
    expect(() => placeCard(loadout, fire, 0, 3)).toThrow();
  });
});

describe("describeOffer", () => {
  it("describes every kind", () => {
    expect(describeOffer({ kind: "card", card: pierce, price: 20 })).toBe(
      "Pierce: ×1.5 on every cast",
    );
    expect(describeOffer({ kind: "addNumber", value: 8, price: 20 })).toBe(
      "Add a 8 card to your channel deck",
    );
    expect(describeOffer({ kind: "removeLowestNumber", price: 15 })).toBe(
      "Remove your lowest number card from your channel deck",
    );
    expect(describeOffer({ kind: "unlockSlot", slot: 3, price: 25 })).toBe(
      "Unlock loadout slot 4",
    );
  });
});
