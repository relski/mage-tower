# Mage Tower: Prototype Project Document

Working title. Browser game, TypeScript, mobile-first. Draft v0.10, December 2, 2026.

Version history:

- v0.1 used fully automatic casts.
- v0.2 replaced that with the channel-deck loop, because automatic casts made the first round a guaranteed win.
- v0.3 brings the document in line with the code after Phases 1 to 3: elements, 16 modifiers and 10 items, three stages with a boss rule, rewards, a shop, gold and slot unlocks.
- v0.4 records changes made after the initial commit:
  - Boss rules are selected randomly per boss stage. Enemy and boss HP use seeded ranges, gain seeded growth in later rounds, and the three-stage round repeats until defeat; a shop opens after each boss.
  - The chosen element is immutable and outside the loadout. Runs start with one random item and modifier plus three empty slots, and any loadout card can be sold in a shop for 5 gold.
  - Drawn channel cards are shown as colored boxes, Unstable cards use a neutral color, and a failed cast stays visible with a red panel for one second before clearing. The enemy-HP meter starts full and drains as damage is dealt.
  - Element defaults and score tests were updated to current balance values (Fire +5 per burn stack, Lightning +17 damage, Earth +24 damage).
- v0.5 follows a code review:
  - When a cast leaves the draw pile empty and the stage goes on, the discard pile is shuffled back into the draw pile. Before, a small deck could leave the player unable to draw or release.
  - The boss now pays stage-clear gold like every other stage (it still gives no reward pick).
  - The game state remembers the channel of a backfired draw, so the UI shows the failed cast without recomputing the rules. The red panel stays for two seconds.
  - After the boss, the shop shows a summary of the finished round instead of the defeated enemy.
  - Adds saving: a run in progress is saved to localStorage after every action and resumed when the page loads. An "Abandon run" button starts a new run.
- v0.6 fixes the portrait layout of the stage screen for Phase 4 (see Prototype scope): a one-row player panel, one tab section (combat log, enemy view, loadout) that returns to the enemy view after every action, the channel panel, and the Draw and Release buttons.
- v0.7 adds the cast animation (see Prototype scope): releasing a cast plays its trace on the enemy view, then drains the enemy's HP.
- v0.8 gives the pick, reward, shop and lost screens the same look and one-screen layout as the stage screen (see Prototype scope).
- v0.9 is the styling pass: shared card styling, a Modifier or Item badge on loadout cards, hover and keyboard focus states, and the type scale and motion as design tokens. It also changes the loadout and the reward flow:
  - The loadout tab no longer shows the element row. The element is shown only in the player panel (its description is on the pick screen).
  - Taking a modifier or item reward asks first, with a Yes or No popup. Deck changes are still taken with one tap.
  - A confirmed card reward goes into the first empty unlocked slot. It waits for the player to choose a slot only when every unlocked slot is full.
  - Adds sound effects, generated in the browser (no sound files yet): drawing, an Unstable draw, a backfire, each step of the cast animation (rising in pitch), the hit, clearing a stage, losing, and buying, selling and placing cards. A Sound on/off switch in the menu is remembered between visits.
  - Mobs are randomized per round: every mob stage of a round picks a random enemy from one shared pool (never the one just fought), and the last stage is the boss. New enemies (twelve mobs in the pool now): Tower Bat, Bog Slime, Shield Knight, Crystal Gargoyle, Skeleton Guard, Cave Spider, Cinder Imp, Ghoul Crawler, Rusted Knight and Shadow Wisp. Their numbers are placeholders.
  - The boss is randomized too. Each round's boss is picked from a pool of eight (Tower Warden, Hollow Archmage, Brass Sentinel, Hexweaver, Briar Troll, Slumbering Titan, Ice Golem, Sigil Keeper), and its rule is rolled separately from ten boss rules: the three old ones plus Silenced element, Armor, Extra Unstable cards, Regeneration, Half first cast, Costly backfire and Sealed slot. All bosses share the same placeholder numbers.
  - The shop shows a round progress row (Enemy 1, Enemy 2, Boss) above the Next stage button. The Goblin Scout, Stone Golem and Tower Warden have real art; the other enemies use a generic face until theirs is added.
  - The pick screen shows the four elements in one row with bigger icons. Tapping one shows its description under the row, and a Choose button starts the run. A popup then shows the starting loadout (the element, the random item and the random modifier), so the player sees cards like Glass Cannon before the first draw. The popup also shows the seed and has a Re-roll button beside Start, which starts a new seed with the same element (so a new loadout and first enemy).
  - The free third slot is gone: the loadout starts with two unlocked slots (the random item and modifier), and slots 3, 4 and 5 are unlocked in the shop for 25, 40 and 55 gold. Both starting slots are full, so every card reward replaces a card until slot 3 is bought.
  - The element no longer sits between slots 1 and 2. It triggers first, before all the loadout cards, which then trigger from slot 1 to slot 5. Cast 1 and cast 2 still score 84 and 52, and the order test (Pierce in slot 1, Cracked Staff in slot 2) now scores 74. (These three numbers were later replaced; see v0.10.)
- v0.10 is a balance pass, and brings the document in line with the code:
  - Element numbers changed: Ice now freezes every 2nd cast for ×3 (was every 3rd) and keeps its +15 damage, Lightning gives +24 damage (was +17) and its ×2 chance is 30% (was 25%), Earth gives +25 damage (was +24), and Fire's burn bonus is +8 per stack (was +5). Lightning's Unstable bonus stays +15.
  - Crystal Gargoyle is now a longer fight: 260–300 HP, 20–30 HP added per round and 5 casts (was 280–320, 30–40 and 4 casts). Its half-value-above-5 rule is unchanged.
  - The reference casts are now 91, 67 and 81 (see Reference casts). Earlier versions listed 84, 52 and 74, which no longer matched Fire's numbers.
  - The draw pile is reshuffled whenever a cast leaves fewer than 5 cards in it (the most a channel can draw), not only when it is empty. Earlier versions said "empty".
  - All twenty enemies (twelve mobs and eight bosses) have art, so the generic face is only a fallback for an unknown name.
  - Bosses get 5 casts instead of 4 (HP unchanged), and the Shadow Wisp gets 5 casts instead of 4 (HP unchanged).
  - The Loadout tab shows the chosen element again, on top: a tinted card with its icon, name and description, above the slots. It is not a slot (no number, not tappable), and it also appears in the loadout on the reward and shop screens. The starting loadout popup no longer labels it "your element"; it is the first card in the list, in the element's color.
  - The casts left show as a row of magic circles in the channel panel, one per cast, and a released cast takes one away (they were a number). A screen reader is told the count.
  - The multiplier value in the channel panel pops (grows to about 1.6 times its size and shrinks back, in about a third of a second) each time it changes, which is every drawn card except one that a multiplier cap leaves unchanged. It does not pop again when the screen is only redrawn, and it is off for players who prefer reduced motion.
  - The shop's round progress row became a "Tower progression" panel with a title, four steps (Enemy 1, Enemy 2, Boss, Next Round) as icons (check, crown, lock or open lock) and a horizontal bar that fills as stages are cleared.
  - The Risks section uses a balance simulator run made after all of these changes (`npm run balance`, 60 seeds, 1,200 games with the mediocre bot).

## 1. Pitch

You are a mage who wakes outside a tower with no memory. The only thing you carry is a worn deck of cards, and when you hold them, spells come naturally. You walk inside and climb. Each round is harder than the last, and each death sends you back outside with fragments of memory that unlock new cards and starting options.

It is a roguelike in the spirit of Slay the Spire and Balatro: your magic is assembled from cards, and every run you rebuild into something new.

## 2. Prototype goals

The prototype exists to answer one question: **is deciding when to stop channeling, and arranging a loadout of cards to amplify the result, fun?**

Success criteria:

- A player can clear a round (three stages) in under 5 minutes.
- Every cast involves a real decision (draw another card or release), and a bad draw can fail even the easy stage, though rarely.
- Changing card order or swapping a loadout card visibly changes the score, and the player can see why.
- Each of the four elements plays noticeably differently.
- The game is comfortable to play with one thumb on a phone.

## 3. Core mechanics

### Terms

- **Loadout cards:** modifier and item cards. They sit in five slots (two unlocked at the start) and amplify every cast. The chosen element is separate and fixed for the run.
- **Channel deck:** number cards and Unstable cards. You draw from it each cast. It sets the raw power and the risk.
- **Cast:** one channel (draw cards, then release) followed by loadout scoring.
- **Power:** the sum of the number cards drawn in a cast.
- **Damage:** the running total that starts as power × multiplier, is built on by loadout cards, and is subtracted from enemy HP.
- **Stage:** one enemy with HP. Cleared by dealing enough total damage within the cast limit.
- **Round:** two mob stages and then a boss stage. A run is a series of rounds.
- **Gold, reward, shop:** what a cleared stage gives and where it is spent (see Rewards and shop).

### Run start

1. Pick one base element; it stays outside the loadout and cannot be removed or reordered.
2. Receive one random modifier and one random item. A popup then shows the element and the two cards, so the player knows what the run starts with (for example, Glass Cannon makes the channel backfire sooner). If the player does not like the start, Re-roll in the popup starts a new seed with the same element.
3. Receive the starting channel deck (20 cards, see below).

### Loadout

Five slots. Slots 1 and 2 start unlocked: slot 1 holds the random item and slot 2 the random modifier. Slots 3, 4 and 5 start **locked** and are unlocked in the shop, one at a time. The chosen element is not a slot card; its effect always runs first, before slot 1. Potions are a later addition.

Loadout cards trigger **left to right**, so slot order is a core decision. Two slots can be swapped by clicking them, but only while the channel is empty, so the rules cannot change in the middle of a cast. The element always triggers first, so swapping slots never moves it.

### Rounds and stages

A round has two mob stages and then the boss. Each mob stage picks a random mob from one shared pool (with the run's seed), never the mob that was just fought, so every round is different and any mob can come first or second. The boss stage always has a boss, picked at random from the boss pool, with its own random rule. After the boss, the next round begins, and every enemy's HP is increased by a seeded random amount for each round passed:

| Enemy | Starting HP | HP added per later round | Casts | Rule |
| --- | --- | --- | --- | --- |
| Goblin Scout | 230–270 | 20–30 | 4 | none |
| Tower Bat (short fight) | 170–200 | 15–25 | 3 | none |
| Bog Slime (long fight) | 340–380 | 30–40 | 6 | none |
| Stone Golem | 280–320 | 30–40 | 4 | none |
| Shield Knight | 280–320 | 30–40 | 4 | multiplier cap ×2.5 |
| Crystal Gargoyle | 260–300 | 20–30 | 5 | half value above 5 |
| Skeleton Guard | 250–290 | 25–35 | 4 | none |
| Cave Spider (weak fight) | 200–240 | 20–30 | 4 | none |
| Cinder Imp (short fight) | 190–220 | 15–25 | 3 | none |
| Ghoul Crawler (long fight) | 290–330 | 30–40 | 5 | none |
| Rusted Knight (tank) | 320–360 | 35–45 | 4 | none |
| Shadow Wisp | 260–300 | 30–40 | 5 | half value above 6 |
| Any boss (8 of them, see Boss rules) | 450–550 | 50–75 | 5 | one seeded random boss rule |

HP is rolled when each stage starts. Each later round adds a new seeded random increase from that enemy's growth range. Dealing damage equal to the enemy's HP before running out of casts clears the stage; running out of casts ends the run. Clearing the boss opens a shop; leaving it starts the next round at stage 1. HP ranges and growth values are placeholders to tune with playtests.

### Channel deck and casting

**Starting channel deck (20 cards):** 14 number cards (two each of 1 to 7) and 6 Unstable cards. Unstable cards add no power. The deck belongs to the run: rewards and the shop change it, and every stage starts from the run's deck, shuffled.

**Each cast:**

1. **Channel.** Draw one card at a time from the draw pile. Number cards add their value to the cast's **power**. Unstable cards add nothing.
2. **Multiplier.** It depends on how many cards you have drawn this cast:

   | Cards drawn | 1 | 2 | 3 | 4 | 5 |
   | --- | --- | --- | --- | --- | --- |
   | Multiplier | ×1 | ×1.5 | ×2 | ×2.5 | ×3 |

3. **Release** whenever you like. The channel closes and releases automatically at 5 cards.
4. **Backfire.** When the number of Unstable cards in the channel reaches the **Unstable limit** (2 by default, so the second one), the cast scores 0 and uses up the cast.
5. Drawn cards go to the discard pile after the cast.

Details:

- The draw pile **persists across casts within a stage**. Unstable cards drawn safely move to the discard pile, so later casts are safer. Remembering what is left matters.
- An Unstable card counts as a drawn card for the multiplier. The first one is a free multiplier step with no power. The second is the danger.
- A backfire costs only the cast. There is no other penalty for now.
- If the draw pile runs out in the middle of a cast, the player cannot draw and has to release. When a cast ends with fewer than 5 cards in the draw pile (the most a channel can draw) and the stage still going, the discard pile (including the cards just released) is shuffled together with the remaining draw pile into a new draw pile, so a cast never starts without enough cards to draw. Cards drawn safely, including Unstable ones, therefore come back before the deck is fully used up.

Illustrative backfire odds for a fresh 20-card deck with 6 Unstable (calculated by hand, and they change as the deck changes):

| Cards drawn | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- |
| Chance of having backfired | ~8% | ~20% | ~34% | ~48% |

With these numbers the sweet spot for a plain deck is around 3 to 4 cards. The Unstable count is the main tuning knob: with 4 Unstable cards instead of 6, drawing more was always the better choice.

### Channel rules

Three rules shape the channel during a stage. They start at their defaults and are changed by the fixed element, loadout cards and the stage's own rule:

| Rule | Default | Changed by |
| --- | --- | --- |
| Unstable limit | 2 | Earth and Ward (+1), Glass Cannon (−1), a boss rule (±N). Never below 1 |
| Multiplier cap | none | a boss rule selected when the boss stage starts |
| Half value above | none | a boss rule (number cards above the threshold count as half, rounded down) |

### Scoring a cast

1. **Starting total** = channel power × channel multiplier, rounded down.
2. **The fixed element and the loadout cards** trigger on the running total in this order: the element first, then loadout slots 1 through 5. An effect has a trigger and an action:
   - Triggers: always, first cast, every Nth cast, chance (rolls the seeded RNG), and when the channel has an Unstable card.
   - Actions: add damage, multiply the total, add a stack, add damage per stack, and add Unstable tolerance (a channel rule, applied while channeling rather than while scoring).
3. A multiply step applies to the running total at that moment, which is why card order matters.
4. The final total is the cast's damage. Damage adds up across casts within a stage.

Scores are whole numbers: the total is rounded down after every multiplication. A trace records every step so the UI can show and animate exactly what happened.

### Elements

| Element | Identity | Numbers |
| --- | --- | --- |
| Fire | **Burn:** each cast adds a burn stack, and later casts gain bonus damage per stack | +25 damage, +8 per stack |
| Ice | **Rhythm:** every 2nd cast is frozen and scores a large multiplier | +15 damage, 2nd cast ×3 |
| Lightning | **Surge:** a chance to trigger a bonus, plus a bonus when the channel has an Unstable card | +24 damage, 30% chance of ×2, +15 damage with an Unstable card |
| Earth | **Reserves:** the channel tolerates one more Unstable card, so backfire happens on the 3rd instead of the 2nd | +25 damage, tolerance +1 |

All numbers are placeholders and live in data files.

### Modifiers (16)

| Modifier | Effect |
| --- | --- |
| Pierce | ×1.5 on every cast |
| Twin | ×2 on every 2nd cast |
| Opener | ×2.5 on the first cast of a stage |
| Hex | ×1.75 when the channel has an Unstable card |
| Thrice | ×2.5 on every 3rd cast |
| Finisher | ×2.5 on every 4th cast |
| Gambler | 40% chance of ×2 |
| Longshot | 25% chance of ×3 |
| Fortune | 50% chance of ×1.75 |
| Backdraft | +10 damage, then ×1.5 when the channel has an Unstable card |
| Ward | the channel backfires on one more Unstable card |
| Glass Cannon | ×2.5 on every cast, but the channel backfires on one fewer Unstable card |
| Kindle | +8 damage per burn stack, then gain a burn stack |
| Wildfire | +4 damage per burn stack, then gain 2 burn stacks |
| Steady | ×1.3 on every cast |
| Quicken | +40 damage on every 2nd cast |

### Items (10)

| Item | Effect |
| --- | --- |
| Cracked Staff | +20 damage on the first cast of a stage |
| Iron Ring | +12 damage on every cast |
| Lucky Coin | 30% chance of +50 damage |
| Static Rod | +25 damage when the channel has an Unstable card |
| Ember Charm | +6 damage per burn stack, then gain a burn stack |
| Lead Weight | +25 damage on every 2nd cast |
| Rabbit’s Foot | 25% chance of +75 damage |
| Fuse Wire | +60 damage on every 4th cast |
| Hourglass | +5 damage on every cast, and +25 more on the first |
| Gambler’s Die | 50% chance of +30 damage |

### Boss rules

When the boss stage starts, the seeded RNG picks a boss from the boss pool and, separately, one rule from the boss rule pool, so any boss can come with any rule. The rule is fixed for that stage and repeats when replaying the same seed, and it shows in the Enemy tab. For now the eight bosses (Tower Warden, Hollow Archmage, Brass Sentinel, Hexweaver, Briar Troll, Slumbering Titan, Ice Golem and Sigil Keeper) share the same numbers: 450–550 HP and 5 casts. The rule pool has ten rules:

- **Multiplier cap:** the channel multiplier cannot go above ×2.
- **Unstable limit change:** the channel backfires one Unstable card sooner.
- **Half value above:** number cards above 5 count as half value, rounded down.
- **Silenced element:** your element's effects do not trigger (Earth's Unstable tolerance still works).
- **Armor:** every cast loses 20 damage, never below 0.
- **Extra Unstable cards:** 3 Unstable cards are added to the stage's draw pile. The run's deck is not changed.
- **Regeneration:** the boss heals 30 HP after every cast that does not end the stage.
- **Half first cast:** the first cast deals half damage.
- **Costly backfire:** a backfire uses up 2 casts instead of 1.
- **Sealed slot:** the card in slot 1 does nothing, so put a weak card there before the fight.

### Rewards and shop

**Gold.** Clearing a stage pays 10 gold plus 5 for every cast left over, the boss included.

**Reward pick.** After a stage that is not the boss, the player picks 1 of 3 options, or skips for 10 gold:

- a random modifier and a random item (preferring cards not already in the loadout), or
- one change to the channel deck: add a number card (6 to 9), remove the lowest number card, or remove an Unstable card.

Taking a modifier or item reward asks first, with a Yes or No popup. A confirmed card goes into the first empty unlocked slot. Only when every unlocked slot is full is it held until the player clicks a slot, and it replaces whatever is in that slot; the player can cancel and pick something else. The two starting slots are both full, so until the player unlocks slot 3, every card reward has to replace a card.

**Shop.** After a normal-stage reward pick, and again after defeating the boss before the next round, the shop offers:

| Offer | Price |
| --- | --- |
| A random modifier | 20 |
| A random item | 20 |
| Remove an Unstable card from the channel deck (only if the deck has one) | 15 |
| Unlock slot 3, then slot 4, then slot 5 | 25, then 40, then 55 |

Any modifier or item in an unlocked loadout slot can be sold in the shop for 5 gold; the element is never sellable. A bought card is paid for when it is placed in a slot. Leaving the shop starts the next stage, or starts stage 1 of the next round after the boss. The boss does not give a reward pick.

**Growth paths.** There are three ways to get stronger: the loadout (new cards, slot order and unlocked slots), the channel deck (numbers added or removed, fewer Unstable cards), and gold spent in the shop.

### Reference casts (test cases)

Effect order: fixed Fire (+25 damage, +8 per burn stack, then gain a burn stack), then Cracked Staff (+20 damage on the first cast of a stage) in slot 1, then Pierce (×1.5) in slot 2.

- **Cast 1:** draw 5, Unstable, 3, then release. Power is 8, three cards gives ×2, so 16. Fire +25 = 41, Staff +20 = 61, Pierce ×1.5 = **91**.
- **Cast 2** (1 burn stack): draw 4, 4, then release. Power is 8, two cards gives ×1.5, so 12. Fire +25 = 37, then +8 for the burn stack = 45. Staff is inactive. Pierce ×1.5 rounds down to **67**.
- **Order test:** put Pierce in slot 1 and Cracked Staff in slot 2. The fixed Fire still triggers first: 16 + 25 = 41, Pierce ×1.5 = 61, Staff +20 = **81**.
- **Backfire test:** draw Unstable, then Unstable. The cast scores **0**.

These replace the v0.1 reference round, and they depend on Fire, Pierce and Cracked Staff keeping their current numbers.

## 4. Prototype scope

**In scope**

- 4 base elements, 16 modifiers, 10 items
- Starting loadout: choose 1 fixed element outside the loadout; receive 1 random modifier and 1 random item in slots 1 and 2, with slots 3 to 5 locked, and a popup that shows the loadout after the pick
- Starting channel deck of 20 cards (14 numbers, 6 Unstable)
- Repeating rounds of 2 random mobs and then a random boss with one random special rule; enemy HP grows each round
- Channel casting: draw, release, backfire, multiplier steps
- Gold, reward picks after normal stages, a shop after each reward and boss, and slot unlocks
- Sell any modifier or item in an unlocked loadout slot for 5 gold in the shop
- Reorder loadout cards by clicking two slots
- Autosave of the run in progress to localStorage, resumed when the page loads; an Abandon run button to start over
- Sound effects for the main actions, with a mute switch
- Text UI first, then a real mobile UI with cast animation (number popups and a running total)

**Out of scope for now**

- Potions, meta-progression, and memory fragments
- Tower story content, music and recorded sound files (the current sound effects are generated)
- Suits, special effects, or upgrades on channel cards
- Enemy element affinities
- Save system beyond the current run

**Stage screen layout (Phase 4)**

The stage screen is built for a portrait phone and must fit on one screen without scrolling the page. From top to bottom:

- **Player panel (one row):** the chosen element (icon and name) and gold (coin icon and number), with a menu button at the end (the run's seed, Sound on/off and Abandon run).
- **Tab section:** three tabs with icons over one content area that takes the remaining height:
  - *Combat log:* the newest 30 lines of the log, newest at the bottom.
  - *Enemy view:* the enemy image, its name, the round and stage, the HP meter with numbers, and the stage's rule when it has one.
  - *Loadout:* the element on top (a card with its icon, name and description, not a slot and not tappable), then the unlocked slots in effect order, then the locked slots as one row. Tapping two slots swaps them. Every loadout card shows a small Modifier or Item badge (also on the reward and shop options).
- **Channel panel:** the draw pile and discard pile counts (with the Unstable cards left in the pile) at the top, the casts left as a row of magic circles (one per cast, and every released cast takes one away), the five card slots with the drawn cards, and the power and Unstable count.
- **Draw and Release buttons** at the bottom.

The Enemy tab is the default. After every action (a draw or a release) and when a stage starts, the view returns to the Enemy tab, so the enemy's HP is the first thing visible. Swapping loadout slots does not reset the tab, since a swap takes two taps there. The selected tab is not saved.

**Cast animation**

When a cast is released, the Enemy tab plays it. The enemy picture shows the running damage total as a big number that pops at each step of the cast (the channel's power, then every card that changed the total, with a line saying what changed it). Then the enemy shakes and its HP meter drains by the damage dealt. The whole animation takes about three seconds. The screen stays on the stage until it ends, even when the cast clears the stage or ends the run, so the player sees the hit land before the reward, shop or lost screen appears. Draw, Release and the loadout slots are off while it plays, and a tap anywhere skips it. A backfire has no animation (the red channel panel shows instead), and for players who prefer reduced motion the animation is off completely. Each step of the cast has a sound that rises in pitch, and the hit, a cleared stage and a lost run have their own. The combat log always has every step as text.

**Other screens**

The pick, reward, shop and lost screens use the same one-screen layout, with no page scrolling, and the same cards and colors:

- **Pick:** the four elements in one row, each a big icon over its name in the element's color. Tapping one selects it and shows its description under the row, and a Choose button pinned at the bottom starts the run. A popup then shows the starting loadout (the element, then the item and the modifier in the order they trigger), the run's seed, and two buttons: Start, and Re-roll, which starts a new seed with the same element.
- **Reward:** the player panel (so gold is in view), the reward options, and the loadout. Skip for gold is pinned at the bottom. Choosing a modifier or item opens a Yes or No popup showing the card, and Yes puts it in the first empty unlocked slot. Only when every unlocked slot is full is the card held, with only the loadout left and the held card shown above the slots, so the player picks the slot to replace.
- **Shop:** the player panel and three tabs (Buy, Sell, Loadout), with Next stage (or Begin Round) pinned at the bottom. A "Tower progression" panel (the round number, then Enemy 1, Enemy 2, Boss and Next Round as icons on a horizontal bar, each marked done, next or upcoming) sits above that button. A cleared step shows a check, the boss a crown, and the next round a lock that opens when the boss is beaten, and a green bar fills up to the last cleared step. Buying a card opens the Loadout tab to place it, and the shop goes back to Buy afterwards.
- **Lost:** the stage screen with a panel saying where the run ended, and New game in place of Draw and Release.

## 5. Technical approach

- **Language:** TypeScript.
- **Platform:** browser, mobile-first (portrait layout, large tap targets).
- **Structure:** a pure-logic game core with no UI dependencies (cards, channel, loadout, scoring, stage state, rewards, shop), and a separate UI layer. The core can then be unit-tested without rendering.
- **First UI:** a plain text UI in the page for fast feedback. Real UI and animation come after the loop feels good.
- **Rendering:** DOM and CSS, since the game is mostly cards, text, and number animation.
- **Tooling:** Vite for the dev server and build, Vitest for tests, a balance simulator (`npm run balance`), and GitHub Pages for hosting (a GitHub Actions workflow tests, builds and deploys on every push to `main`).
- **Data-driven content:** cards defined as data (TypeScript objects) with effect hooks, so adding a card does not mean rewriting the engine.
- **More detail:** see [architecture.md](./architecture.md) for the folder structure and code conventions.

## 6. Data model

- **Card:** id, name, type (element, modifier, item), an optional one-line description for the UI, and effects. The chosen element is stored separately from loadout cards.
- **Effect:** a trigger and an action (see Scoring a cast).
- **Loadout:** an ordered list of 5 slots, each empty or holding a modifier or item. Only the first `unlockedSlots` slots can be used.
- **ChannelCard:** either a number card (with a value) or an Unstable card.
- **StageConfig:** name, starting HP range, per-round HP growth range, casts and an optional stage rule. **StageRule:** one of the ten boss rules (see Boss rules).
- **ChannelRules:** the effective Unstable limit, multiplier cap and half-value threshold for a stage (defaults, plus the element and loadout, plus the stage rule).
- **Stage state:** name, rule, target HP, casts remaining, cast number, total damage, draw pile, discard pile, current channel, burn stacks, status, and the RNG seed.
- **RewardOption and ShopOffer:** see Rewards and shop.
- **Game:** the phase, the run's seed, round number, stage index, fixed element, loadout, unlocked slots, channel deck, gold, the current stage state, reward options, shop offers, a card waiting for a slot, the selected slot, and the log.

## 7. Milestones

1. **Channel and scoring engine:** draw pile, multiplier, backfire, loadout scoring, and the reference casts passing as tests. *Done.*
2. **Stage loop:** HP, cast limits, win and lose states, as a text UI. *Done.*
3. **Elements and stages:** Fire, Ice, Lightning and Earth, the three-stage round, and a boss rule. *Done.*
4. **Run flow:** rewards, deck changes, shop, and slot unlocks. *Done.*
5. **Real UI:** mobile layout (the stage screen layout is fixed in Prototype scope), cast animation, and reordering.
6. **Playtest and tune:** Unstable count, multiplier steps, HP, prices, and pacing.

## 8. Risks

- **Tuning the gamble:** with too few Unstable cards or generous multipliers, drawing more is always right. With too many, it is never right. Simulations of the starting deck show the best stopping point is around 3 to 4 cards.
- **Luck against skill:** a bad draw can fail a stage. Deck-building and tolerance effects need to give the player real control over the odds, or it will feel unfair.
- **Loadout order may feel minor** next to the channel decision. Playtests should check that rearranging still matters.
- **Balance:** multiplicative stacking can run away quickly, so stage HP must be tuned alongside card power. A simulation of every element, modifier and item combination (best fixed stopping strategy) gave average clear rates of about 78%, 60% and 46% for the three stages. That figure comes from an earlier simulation and has not been repeated since v0.10; the simulator figures in the bullets below are from the v0.10 run.
- **Earth against the boss:** Earth was expected to be weakest against the ×2 multiplier cap, because its power comes from drawing deep. In the v0.10 simulator run the multiplier cap caused only 5% of boss deaths, tied for the lowest of the ten rules, and Earth was among the strongest elements (5.51 stages cleared on average over all play styles, level with Fire at 5.49, and 9.20 with the smart style), so the bot does not show the worry. A person who draws deeper than the bot may still feel it, so it should be playtested.
- **Element first:** the element now triggers before the loadout cards. Fire's, Lightning's and Earth's flat damage is multiplied by the loadout's multipliers (stronger than before), while Ice's ×3 on every second cast multiplies only the channel and Ice's own +15, since the loadout's flat bonuses come after it (weaker than before). The v0.10 run of the balance simulator (`npm run balance`, 1,200 games) shows the elements close together over all play styles: Earth 5.51 stages cleared on average, Fire 5.49, Ice 5.20 and Lightning 4.59. With the smart style Fire leads (10.50), ahead of Earth (9.20), Lightning (7.85) and Ice (7.73). The last balance changes helped: Ice's change to +15 damage and ×3 on every 2nd cast lifted it from 3.61 to 5.20 over all styles, Fire's +8 burn bonus from 4.32 to 5.49, and Lightning's +24 damage from 3.76 to 4.59. Starting strength is Ice 358, Lightning 339, Fire 309 and Earth 308. Lightning is still last over all styles, by about 0.6 to 0.9 stages, which is near the margin of error (±0.6 to 0.7).
- **Boss rule strength:** the ten rules are not equally hard, and every boss has the same HP. Silenced element may hit Fire and Lightning far harder than Earth, and Regeneration punishes slow builds. In the v0.10 simulator run Unstable limit −1 caused the most boss deaths (20%), then Silenced element (18%), Sealed slot (12%), Armor (11%) and Regeneration (10%), and Multiplier cap and Half first cast the fewest (5% each). No rule is an extreme outlier, though Unstable limit −1 and Silenced element together cause 38% of boss deaths. Bosses differ by luck although they share the same numbers: Hexweaver, Briar Troll and Ice Golem (8% of all runs each) end the most runs and Tower Warden (5%) the fewest. No mob ends more than 4% of runs.
- **No free third slot:** with only two slots, every early reward and purchase replaces a card until slot 3 is bought for 25 gold, which competes with a 20-gold card. This could slow the early game too much, and needs playtesting. In a 30-seed what-if of the balance simulator, bringing the third slot back raised the chance of beating the first boss from 12% to 25%.
- **Overall difficulty:** in the v0.10 simulator run (1,200 games with a mediocre bot) the mobs are easy and the first boss is the hardest point. At the starting loadout the bot beats every mob 93% to 100% of the time (Skeleton Guard and Rusted Knight are the hardest at 97% on average). 76% to 81% of runs reach the first boss, and 43% to 48% of those beat it (59% to 72% with the smart play style, with Earth the best and Ice and Lightning the worst at 59%). Runs end with 3.3 to 3.6 loadout cards. A person plays better than the bot, so the difficulty now looks reasonable for a first prototype, and the four elements are close enough to playtest as they are. The mobs are now very easy (97% to 100% on average), so they could take more HP.
- **Run economy:** gold is about 25 per stage and a card costs 20, which allows roughly one purchase per shop. In the v0.10 simulator run the smart bot ended its runs with 32 to 52 gold unspent, so gold may not be the limit on growth. A simple bot that always releases after 3 cards wins only a few percent of runs, so difficulty and growth need a human playtest.
- **Text prototype limits:** a text UI can hide feel problems that animation would fix, and the reverse.

## 9. Decisions and rejected ideas

- **Automatic casts (loadout only):** rejected. Outcomes were fully determined by the loadout, so the first round was always a win.
- **Mana hand with poker-style combos (pairs, runs, triples):** rejected as too close to Balatro.
- **Overchannel with a capacity limit (bust when the sum goes over):** rejected as too close to blackjack.
- **Channel lever (skip a cast to bank a charge):** dropped for now.
- **Chosen:** a channel deck with Unstable cards. The risk comes from specific cards, not from a sum, and the multiplier comes from how many cards you dare to draw.
- **Naming:** the third loadout card type is called `item` (not gear), the score is called damage (not chips), and the ×1.5 modifier is called Pierce (not Echo).
- **Rounding:** scores round down after every multiplication.
- **Seeded randomness:** all randomness goes through a seeded generator, and its state lives in the stage state, so runs and tests are repeatable.
- **Auto-release:** the channel releases by itself at 5 cards or on a backfire. This rule lives in the core, not in the UI.
- **Reward flow:** normal stages give a reward pick and shop; the boss gives no reward but opens a shop before the next round.
- **Locked slots:** slots 3, 4 and 5 start locked and are unlocked with gold (25, 40, then 55). The free third slot was removed, so the starting loadout is only the random item and modifier.
- **Re-roll at the start:** the starting loadout popup has a Re-roll button that starts a new run with a fresh seed and the same element, so the item, modifier and first enemy are rolled again. The seed shown in the popup changes, so the run it ends up with can still be repeated. It only works before the first draw, and it is unlimited and free for now; a limit or a cost can come later if players use it to fish for the best start.
- **Reordering:** modifier and item slots can be swapped on the stage, reward and shop screens, but only while the channel is empty. The chosen element remains fixed outside the loadout.
- **Element trigger order:** the fixed element triggers first, before the loadout cards, so it never sits between two slots. Its flat damage is added before the loadout's multipliers, so the multipliers amplify it, and the reference casts did not change. Triggering it last was the alternative: the loadout's multipliers would not touch the element's damage, and Ice's ×3 on every third cast would multiply the whole total.
- **Random boss and rule:** the boss of each round is picked at random from the boss pool, and its rule from the rule pool, both with the seeded RNG when the boss stage starts. The rule is not tied to a boss, so every boss can come with any of the ten rules, and the bosses share the same numbers for now. The pools and the balance need playtesting.
- **Round progression:** defeating the boss opens a shop; leaving it starts another round. Each stage rolls its base HP and per-round growth from configured ranges, using the seeded RNG.
- **Random enemies:** every mob stage of a round picks a random mob from one shared pool, using the seeded RNG each time the stage starts (the HP is rolled after it), and never the mob just fought. The last stage is the boss. The same seed repeats the same run. Mobs differ in HP, casts and, for three of them, a mild fixed rule (the multiplier cap or half value above a threshold), so a short fight favors burst builds and a long one favors slow builds. The mix means a round can be easy or hard by luck. The boss is picked from the boss pool the same way, and it can be the same boss as in the last round. All numbers are placeholders and have been through the balance simulator (see Risks).
- **Draw pile reshuffle:** when a cast leaves fewer than 5 cards in the draw pile and the stage goes on, the discard pile is shuffled into it (seeded). Chosen over failing the stage or blocking the player, since small decks are a normal result of removing cards.
- **Boss gold:** the boss pays the same gold as other stages, so gold earned in the boss fight can be spent in the shop that follows.
- **Saving:** the whole game state is saved to localStorage after every action while a run is in progress, and the run is deleted when it is lost or abandoned. Cards are saved by id, and the saved seed and piles keep draws identical after a reload, so reloading cannot be used to reroll a draw. Only the current run is saved; meta-progression stays out of scope.
- **Stage screen layout:** one portrait screen with a one-row player panel (element, gold), a tab section (combat log, enemy view, loadout), the channel panel (pile, discard, casts) and the Draw and Release buttons. The loadout is behind a tab, not always on screen, because five slots with descriptions were what made the screen too long for a phone. The Enemy tab is the default and the view returns to it after every draw or release.

## 10. Open questions

- How do rounds map to tower floors, if at all?
- How strict should the cast limit be (4 or 5 casts, or more with scaling)?
- Does Earth's strength in the simulator hold up in human playtests, or should the boss rule pool change?
- Is the run economy right (gold per stage, prices, number of purchases)?
- Does the combat log tab need an unread indicator while the Enemy tab is showing?
