import { describe, expect, it } from "vitest";
import { ELEMENTS } from "../../data/cards/elements";
import { createGame } from "../../state/game";
import { escapeHtml } from "../html";
import type { UiState } from "../ui-state";
import { pickScreen } from "./pick-screen";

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

describe("pickScreen", () => {
  it("shows every element as a button with an icon, in one row", () => {
    const html = pickScreen(createGame(1), ui);
    const ids = [...html.matchAll(/data-action="select-element" data-id="([^"]+)"/g)].map(
      (match) => match[1],
    );

    expect(ids).toEqual(ELEMENTS.map((card) => card.id));
    expect(html).toContain('class="element-grid"');
    expect(html.match(/class="icon"/g)).toHaveLength(ELEMENTS.length);
  });

  it("selects the first element until another is tapped, and describes it", () => {
    const first = ELEMENTS[0]!;
    const html = pickScreen(createGame(1), ui);

    expect(html.match(/aria-pressed="true"/g)).toHaveLength(1);
    expect(html).toContain(`data-element="${first.id}" aria-pressed="true"`);
    expect(html).toContain(escapeHtml(first.description ?? ""));
    expect(html).toContain(`data-action="pick" data-id="${first.id}">Choose ${first.name}`);
  });

  it("selects the element that was tapped and shows its description and Choose button", () => {
    const ice = ELEMENTS.find((card) => card.id === "ice")!;
    const html = pickScreen(createGame(1), { ...ui, pickElement: "ice" });

    expect(html.match(/aria-pressed="true"/g)).toHaveLength(1);
    expect(html).toContain('data-element="ice" aria-pressed="true"');
    expect(html).toContain(escapeHtml(ice.description ?? ""));
    expect(html).toContain('data-action="pick" data-id="ice">Choose Ice');
  });

  it("falls back to the first element for an id it does not know", () => {
    const html = pickScreen(createGame(1), { ...ui, pickElement: "plasma" });

    expect(html).toContain(`data-element="${ELEMENTS[0]!.id}" aria-pressed="true"`);
  });

  it("starts the run only from the Choose button, not from the element row", () => {
    const html = pickScreen(createGame(1), ui);

    expect(html.match(/data-action="pick"/g)).toHaveLength(1);
  });
});
