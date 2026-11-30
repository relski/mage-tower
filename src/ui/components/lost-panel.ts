import type { StageState } from "../../core/types";
import { STAGES_PER_ROUND } from "../../data/stages/rounds";
import type { Game } from "../../state/game";
import { escapeHtml } from "../html";

// shown on the stage screen once the run is lost: where it ended, and the gold that was left
export function lostPanel(game: Game, stage: StageState): string {
  return `
    <section class="panel lost-panel">
      <h2>Run over</h2>
      <p>You fell to ${escapeHtml(stage.name)} in Round ${game.roundNumber}, stage ${game.stageIndex + 1}/${STAGES_PER_ROUND}.</p>
      <p class="muted">Gold left: ${game.gold}</p>
    </section>`;
}
