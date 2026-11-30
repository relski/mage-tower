import { slotsInEffectOrder } from "../../core/loadout";
import type { Game } from "../../state/game";
import { escapeHtml } from "../html";
import { elementIcon } from "../icons";
import { typeBadge } from "./card-type";

// The popup shown after the element is chosen: what the run starts with, in the order the cards
// trigger (the element first, then the loadout from slot 1). The item and the modifier are random,
// and some of them change the rules (Glass Cannon makes the channel backfire sooner), so the
// player is told before the first draw. Re-roll starts a new seed with the same element, for a
// player who does not like what the seed gave; the seed is shown so the run can be repeated.
export function startingLoadoutPopup(game: Game): string {
  const element = game.element;

  if (element === null) {
    return "";
  }

  const cards = slotsInEffectOrder(game.loadout, element)
    .map(({ card, slot }) => {
      if (card === null) {
        return "";
      }

      // the element comes first; the empty and locked slots are left out
      if (slot === null) {
        return `
          <div class="pending-card" data-element="${escapeHtml(card.id)}">
            <span class="slot-name">${elementIcon(card.id)}${escapeHtml(card.name)} · your element</span>
            <span class="slot-text">${escapeHtml(card.description ?? "")}</span>
          </div>`;
      }

      if (slot >= game.unlockedSlots) {
        return "";
      }

      return `
          <div class="pending-card">
            <span class="slot-name">[${slot + 1}] ${escapeHtml(card.name)}${typeBadge(card.type)}</span>
            <span class="slot-text">${escapeHtml(card.description ?? "")}</span>
          </div>`;
    })
    .join("");

  return `
    <div class="modal-backdrop">
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="start-title">
        <h2 id="start-title">Your starting loadout</h2>
        <p class="muted">Your element triggers first, then the loadout cards from top to bottom.</p>
        ${cards}
        <p class="muted">Seed ${game.startSeed}</p>
        <div class="modal-actions">
          <button class="action-primary" data-action="start-run">Start</button>
          <button class="action-secondary" data-action="reroll">Re-roll</button>
        </div>
      </div>
    </div>`;
}
