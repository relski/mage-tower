import { describe, expect, it } from "vitest";
import { applyPick, applyReroll, createGame } from "../../state/game";
import { escapeHtml } from "../html";
import { startingLoadoutPopup } from "./start-popup";

describe("startingLoadoutPopup", () => {
  it("is empty before an element is chosen", () => {
    expect(startingLoadoutPopup(createGame(1))).toBe("");
  });

  it("lists the unlocked loadout cards and the element in the order they trigger", () => {
    const game = applyPick(createGame(123), "earth");
    const html = startingLoadoutPopup(game);

    // the element first, then slot 1, then slot 2
    const elementAt = html.indexOf('data-element="earth"');

    expect(elementAt).toBeGreaterThan(-1);
    expect(elementAt).toBeLessThan(html.indexOf("[1] "));
    expect(html.indexOf("[1] ")).toBeLessThan(html.indexOf("[2] "));
  });

  it("does not label the element as 'your element'", () => {
    const html = startingLoadoutPopup(applyPick(createGame(123), "fire"));

    expect(html).not.toContain("your element");
  });

  it("shows the name and the description of every card, so a risky card is not a surprise", () => {
    const game = applyPick(createGame(123), "fire");
    const html = startingLoadoutPopup(game);
    const cards = [game.element, ...game.loadout.slice(0, game.unlockedSlots)];

    for (const card of cards) {
      expect(card).not.toBe(null);
      expect(html).toContain(escapeHtml(card!.name));
      expect(html).toContain(escapeHtml(card!.description ?? ""));
    }
  });

  it("leaves out the empty and locked slots", () => {
    const html = startingLoadoutPopup(applyPick(createGame(123), "ice"));

    expect(html).not.toContain("[3] ");
    expect(html).not.toContain("(empty)");
  });

  it("has a Start button to close it", () => {
    const html = startingLoadoutPopup(applyPick(createGame(123), "lightning"));

    expect(html).toContain('data-action="start-run"');
    expect(html).toContain('role="dialog"');
  });

  it("shows the seed just above the Start and Re-roll buttons", () => {
    const game = applyPick(createGame(987654), "fire");
    const html = startingLoadoutPopup(game);

    expect(html).toContain("Seed 987654");
    expect(html.indexOf("Seed 987654")).toBeLessThan(html.indexOf('data-action="start-run"'));
    expect(html.indexOf("Seed 987654")).toBeGreaterThan(html.indexOf("[2] "));
  });

  it("has a Re-roll button beside Start, in the same row of buttons", () => {
    const html = startingLoadoutPopup(applyPick(createGame(123), "earth"));
    const buttons = html.slice(html.indexOf('class="modal-actions"'));

    expect(buttons).toContain('data-action="start-run"');
    expect(buttons).toContain('data-action="reroll"');
    expect(html.match(/data-action="reroll"/g)).toHaveLength(1);
  });

  it("shows the new seed after a re-roll", () => {
    const first = applyPick(createGame(111), "ice");
    const second = applyReroll(first, 222);

    expect(startingLoadoutPopup(first)).toContain("Seed 111");
    expect(startingLoadoutPopup(second)).toContain("Seed 222");
    expect(startingLoadoutPopup(second)).toContain(escapeHtml(second.element?.name ?? ""));
  });
});
