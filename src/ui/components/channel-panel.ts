import { channelMultiplier, channelPower, unstableCount } from "../../core/channel";
import type { ChannelCard, StageState } from "../../core/types";
import { MAX_CHANNEL_SIZE } from "../../data/tuning";
import { rulesFor } from "../../state/game";
import type { Game } from "../../state/game";
import { icon } from "../icons";

// one of the fixed card slots: an empty outline, or the drawn card. Number cards are colored
// boxes with their value; an Unstable card is a neutral box with a warning icon.
function slotBox(card: ChannelCard | undefined): string {
  if (card === undefined) {
    return `<div class="channel-slot empty" aria-hidden="true"></div>`;
  }

  const content =
    card.kind === "unstable"
      ? `${icon("unstable")}<span class="sr-only">Unstable</span>`
      : String(card.value);

  return `<div class="channel-slot ${card.kind}" role="listitem">${content}</div>`;
}

// The casts left in the stage as a row of magic circles, one per cast. A cast that is released
// takes one away. The row says its count to screen readers (the icons are decorative).
function castMeter(castsRemaining: number): string {
  const pips = Array.from({ length: Math.max(0, castsRemaining) }, () => `<span class="cast-pip">${icon("cast")}</span>`).join("");
  const label = `${castsRemaining} ${castsRemaining === 1 ? "cast" : "casts"} left`;

  return `<span class="cast-meter"><span aria-hidden="true">Casts</span><span class="cast-pips" role="img" aria-label="${label}">${pips}</span></span>`;
}

// The channel panel. Top line: the draw pile (with how many Unstable cards are still in it) and
// the discard pile on the left, the casts left (one magic circle each) on the right. Then the
// five fixed card slots, and a line with the power, the multiplier and the Unstable count
// against the limit. While a failed cast is on screen it shows that channel, in a red panel.
// The multiplier value carries data-multiplier, so the app can see when it changes and pop it.
export function channelPanel(
  game: Game,
  stage: StageState,
  backfirePreview: readonly ChannelCard[] | null,
): string {
  const channel = backfirePreview ?? stage.channel;
  const rules = rulesFor(game);
  const unstableLeft = unstableCount(stage.drawPile);

  const slots = Array.from({ length: MAX_CHANNEL_SIZE }, (_, index) => slotBox(channel[index])).join("");

  const stats =
    channel.length === 0
      ? `<p class="channel-stats muted">Draw cards to channel a spellcast.</p>`
      : `<p class="channel-stats">
          <span>Power: ${channelPower(channel, rules)}</span>
          <span>Multiplier: <span class="stat-value" data-multiplier>${channelMultiplier(channel.length, rules)}</span></span>
          <span>Unstable: ${unstableCount(channel)}/${rules.unstableLimit}</span>
        </p>`;

  return `
    <section class="panel channel-panel${backfirePreview !== null ? " backfire" : ""}">
      <div class="channel-head">
        <span>Mana cards ${stage.drawPile.length - unstableLeft} (${icon("unstable")}<span class="sr-only">Unstable cards left </span>${unstableLeft})</span>
        ${castMeter(stage.castsRemaining)}
      </div>
      <div class="channel-slots" style="--slots: ${MAX_CHANNEL_SIZE}" role="list" aria-label="Drawn channel cards">${slots}</div>
      ${stats}
    </section>`;
}
