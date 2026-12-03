import { ELEMENTS } from "../../data/cards/elements";
import type { Game } from "../../state/game";
import { escapeHtml } from "../html";
import { elementIcon } from "../icons";
import type { UiState } from "../ui-state";
import { screenShell } from "./screen-shell";

// The first screen of a run: the four elements in one row, each a big icon over its name.
// Tapping one selects it and shows what it does under the row (the descriptions are too long to
// fit beside the icons), and the Choose button pinned at the bottom starts the run with it.
// The first element is selected until the player taps another.
export function pickScreen(game: Game, ui: UiState): string {
  const selected = ELEMENTS.find((card) => card.id === ui.pickElement) ?? ELEMENTS[0];

  const top = `
      <div class="title-block">
        <h1>MAGE TOWER</h1>
        <div class="game-info">
          <p>Draw numbered mana cards to build power, each draw increases the multiplier by 0.5.</p>
          <br>
          <p>Beware of Unstable cards, backfire happens when the limit is reached (default max of 2). Release whenever you choose, then arrange your loadout cards to maximize each cast.</p>
          <br>
          <p>Your element stays fixed for the entire run.</p>
        </div>
      </div>`;

  const row = ELEMENTS.map(
    (card) => `
        <button class="element-pick" data-action="select-element" data-id="${escapeHtml(card.id)}"
          data-element="${escapeHtml(card.id)}" aria-pressed="${card.id === selected?.id}">
          ${elementIcon(card.id)}
          <span>${escapeHtml(card.name)}</span>
        </button>`,
  ).join("");

  if (selected === undefined) {
    return screenShell({ top, body: `<div class="element-grid">${row}</div>`, scrollKey: "pick" });
  }

  const detail = `
      <section class="panel element-detail" data-element="${escapeHtml(selected.id)}">
        <p class="element-detail-name">${escapeHtml(selected.name)}</p>
        <p>${escapeHtml(selected.description ?? "")}</p>
      </section>`;

  return screenShell({
    top,
    body: `<div class="element-grid">${row}</div>${detail}`,
    scrollKey: "pick",
    actions: `
      <p class="muted seed-info">Seed ${game.startSeed}</p>
      <div class="actions">
        <button class="action-primary" data-action="pick" data-id="${escapeHtml(selected.id)}">Choose ${escapeHtml(selected.name)}</button>
      </div>`,
  });
}
