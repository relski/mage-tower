// Small inline SVG icons (no icon library). They draw with the current text color,
// so CSS can tint them, and they are hidden from screen readers: the text next to
// an icon, or the aria-label of its button, says what it means.

export type IconName =
  | "fire"
  | "ice"
  | "lightning"
  | "earth"
  | "coin"
  | "menu"
  | "log"
  | "enemy"
  | "loadout"
  | "unstable"
  | "cast"
  | "check"
  | "crown"
  | "lock"
  | "unlock"
  | "buy"
  | "sell";

const PATHS: Record<IconName, string> = {
  fire: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
  <path d="M12 2.5C13.5 6.5 8.5 8.5 9 12c-1.8-.9-3-3-3-3-2.5 4-2.5 9.5 2 11.5 4.5 2 10.5-.5 10.5-6.5 0-3.5-2.5-6.5-5-9-.1 2-1 4-2 5-.1-2.5 1-5 0-7.5Z"
    fill="#FF713D" stroke="#FFB15E" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M12 13c1 1.5 2.5 3 2 4.5-.5 1.5-2 2-3.5 1.5-1.5-.5-2-2-1-3.5.5-1 1.5-2 2.5-2.5Z" fill="#FFE2A1"/>
</svg>`,
  ice: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
  <path d="M12 2.5 18 8.5 16 10.5 19 13.5 16 16.5 12 21.5 8 16.5 5 13.5 8 10.5 6 8.5 12 2.5Z"
    fill="#48BDEB" stroke="#A4E9FF" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M12 5.5V18.5M8 10.5l8 6M16 10.5l-8 6"
    fill="none" stroke="#D9F7FF" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
  lightning: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
  <path d="M14 2.5 5.5 13H12L10.5 21.5 18.5 10H12L14 2.5Z"
    fill="#B18AFF" stroke="#E0C8FF" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M14 6.5 9 12.5H13L11.5 18 16 10H12.5L14 6.5Z"
    fill="#F2E5FF"/>
</svg>`,
  earth: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
  <path d="M12 2.5 20.5 7.25V16.75L12 21.5 3.5 16.75V7.25L12 2.5Z"
    fill="#83A85A" stroke="#C0D995" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M12 2.5V12M20.5 7.25 12 12 3.5 7.25M12 12V21.5M12 12 17.5 8.9"
    fill="none" stroke="#D7E9AD" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  coin: `<svg viewBox="0 0 24 24" fill="none">
  <circle cx="12" cy="12" r="9"
          fill="#E6B94F" fill-opacity=".2"
          stroke="#E6B94F" stroke-width="1.5"/>
  <circle cx="12" cy="12" r="6.5"
          stroke="#FFE2A1" stroke-width="1.2"/>
  <path d="M14.5 8.5c-.6-.7-1.4-1-2.5-1
           -1.4 0-2.5.8-2.5 1.9
           0 2.8 5 1.3 5 4.1
           0 1.2-1.1 2-2.5 2
           -1.1 0-2-.4-2.6-1.1
           M12 6.5v11"
        stroke="#FFE2A1" stroke-width="1.5"
        stroke-linecap="round"/>
</svg>`,
  menu: `<path d="M4 7h16M4 12h16M4 17h16"/>`,
  // the three tabs of the stage screen: a page of text, a skull, and a wand with a spark
  log: `<svg viewBox="0 0 24 24" fill="none">
  <path d="M6 3.75h9l4 4v12.5H6z"
        fill="#B18AFF" fill-opacity=".2"
        stroke="#B18AFF" stroke-width="1.5"
        stroke-linejoin="round"/>
  <path d="M15 3.75v4h4"
        stroke="#E0C8FF" stroke-width="1.5"
        stroke-linejoin="round"/>
  <path d="M9 11h7M9 14.5h7M9 18h4"
        stroke="#E0C8FF" stroke-width="1.4"
        stroke-linecap="round"/>
</svg>`,
  enemy: `<svg viewBox="0 0 24 24" fill="none">
  <path d="M5 9L3.5 5l5 2L12 4l3.5 3 5-2L19 9l1 8-4 4H8l-4-4z"
        fill="#D66B70" fill-opacity=".22"
        stroke="#D66B70" stroke-width="1.5"
        stroke-linejoin="round"/>
  <path d="M8 12l2 1.5-2 1M16 12l-2 1.5 2 1"
        stroke="#FFB0A8" stroke-width="1.5"
        stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M10 18h4"
        stroke="#FFB0A8" stroke-width="1.5"
        stroke-linecap="round"/>
</svg>`,
  loadout: `<svg viewBox="0 0 24 24" fill="none">
  <path d="M14 4l6-1-1 6-9 9-5-5z"
        fill="#C0A36A" fill-opacity=".2"
        stroke="#D9BD83" stroke-width="1.5"
        stroke-linejoin="round"/>
  <path d="M5 13l6 6M3.5 17.5l3 3M5 20.5l2-2"
        stroke="#E9D6A8" stroke-width="1.5"
        stroke-linecap="round"/>
  <path d="M14 4l-2 4 4-2"
        stroke="#E9D6A8" stroke-width="1.3"
        stroke-linejoin="round"/>
</svg>`,
  // a warning triangle, for Unstable cards
  unstable: `<path d="M12 3 2.5 20h19L12 3z"/><path d="M12 10v4M12 17h.01"/>`,
  // a magic circle (two rings and a six-pointed star), one for every cast left in a stage
  cast: `<svg viewBox="0 0 24 24" fill="none">
  <circle cx="12" cy="12" r="9.5"
          fill="#B18AFF" fill-opacity=".18"
          stroke="#B18AFF" stroke-width="1.5"/>
  <circle cx="12" cy="12" r="6.5"
          stroke="#E0C8FF" stroke-width="1.1"/>
  <path d="M12 5.5L17.63 15.25H6.37ZM12 18.5L6.37 8.75H17.63Z"
        stroke="#E0C8FF" stroke-width="1.2"
        stroke-linejoin="round"/>
</svg>`,
  // the shop's tower progression: a cleared stage, the boss, and the next round (locked until
  // the boss is beaten, then open)
  check: `<svg viewBox="0 0 24 24" fill="none">
  <circle cx="12" cy="12" r="10" fill="#2E6B34"/>
  <path d="M7.5 12.5l3 3 6-6.5"
        stroke="#FFFFFF" stroke-width="2"
        stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
  crown: `<svg viewBox="0 0 24 24" fill="none">
  <path d="M4 8l4 4 4-6 4 6 4-4-1.5 9h-13z"
        fill="#A5522B" fill-opacity=".2"
        stroke="#A5522B" stroke-width="1.6"
        stroke-linejoin="round"/>
  <path d="M6 20h12"
        stroke="#A5522B" stroke-width="1.6"
        stroke-linecap="round"/>
</svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none">
  <rect x="5.5" y="10.5" width="13" height="9.5" rx="2"
        fill="#8C8C8C" fill-opacity=".18"
        stroke="#8C8C8C" stroke-width="1.6"/>
  <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"
        stroke="#8C8C8C" stroke-width="1.6"
        stroke-linecap="round"/>
  <path d="M12 14v2.5"
        stroke="#8C8C8C" stroke-width="1.6"
        stroke-linecap="round"/>
</svg>`,
  unlock: `<svg viewBox="0 0 24 24" fill="none">
  <rect x="5.5" y="10.5" width="13" height="9.5" rx="2"
        fill="#C9962B" fill-opacity=".2"
        stroke="#C9962B" stroke-width="1.6"/>
  <path d="M8.5 10.5V8a3.5 3.5 0 0 1 6.8-1.2"
        stroke="#C9962B" stroke-width="1.6"
        stroke-linecap="round"/>
  <path d="M12 14v2.5"
        stroke="#C9962B" stroke-width="1.6"
        stroke-linecap="round"/>
</svg>`,
  // the shop's tabs: a bag to buy, a price tag to sell
  buy: `<path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/>`,
  sell: `<path d="M3 12V4h8l10 10-8 8L3 12z"/><path d="M7.5 8h.01"/>`,
};

// the element card ids in data/cards/elements.ts that have an icon of the same name
const ELEMENT_ICONS: readonly string[] = ["fire", "ice", "lightning", "earth"];

export function icon(name: IconName): string {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${PATHS[name]}</svg>`;
}

// the icon of an element card, or nothing for an id without one
export function elementIcon(elementId: string): string {
  return ELEMENT_ICONS.includes(elementId) ? icon(elementId as IconName) : "";
}
