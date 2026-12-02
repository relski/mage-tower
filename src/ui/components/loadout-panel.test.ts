import { describe, expect, it } from "vitest";
import { applyPick, createGame } from "../../state/game";
import { escapeHtml } from "../html";
import { loadoutPanel } from "./loadout-panel";

describe("loadoutPanel element card", () => {
  it("shows no element card before an element is chosen", () => {
    expect(loadoutPanel(createGame(1))).not.toContain("element-card");
  });

  it("shows the element's name and description", () => {
    const game = applyPick(createGame(123), "ice");
    const html = loadoutPanel(game);

    expect(game.element).not.toBe(null);
    expect(html).toContain('class="element-card" data-element="ice"');
    expect(html).toContain(escapeHtml(game.element!.name));
    expect(html).toContain(escapeHtml(game.element!.description ?? ""));
  });

  it("puts the element above every slot", () => {
    const html = loadoutPanel(applyPick(createGame(123), "fire"));
    const elementAt = html.indexOf('class="element-card"');

    expect(elementAt).toBeGreaterThan(-1);
    expect(elementAt).toBeLessThan(html.indexOf("[1] "));
    expect(elementAt).toBeLessThan(html.indexOf('data-action="slot"'));
  });

  it("is not a slot: it cannot be tapped and has no slot number", () => {
    const html = loadoutPanel(applyPick(createGame(123), "earth"));
    const start = html.indexOf('class="element-card"');
    const card = html.slice(start, html.indexOf("</div>", start));

    expect(card).not.toContain("<button");
    expect(card).not.toContain("data-action");
    expect(card).not.toMatch(/\[\d\]/);
  });

  it("does not take a slot's place: the unlocked slots are still listed", () => {
    const game = applyPick(createGame(123), "lightning");
    const html = loadoutPanel(game);

    expect(html.match(/data-action="slot"/g)).toHaveLength(game.unlockedSlots);
  });
});
