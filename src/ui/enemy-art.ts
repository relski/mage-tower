import bogSlime from "../assets/art/bog-slime.png";
import brassSentinel from "../assets/art/brass-sentinel.png";
import briarTroll from "../assets/art/briar-troll.png";
import caveSpider from "../assets/art/cave-spider.png";
import cinderImp from "../assets/art/cinder-imp.png";
import crystalGargoyle from "../assets/art/crystal-gargoyle.png";
import ghoulCrawler from "../assets/art/ghoul-crawler.png";
import goblinScout from "../assets/art/goblin-scout.png";
import hexweaver from "../assets/art/hexweaver.png";
import hollowArchmage from "../assets/art/hollow-archmage.png";
import iceGolem from "../assets/art/ice-golem.png";
import rustedKnight from "../assets/art/rusted-knight.png";
import shadowWisp from "../assets/art/shadow-wisp.png";
import shieldKnight from "../assets/art/shield-knight.png";
import sigilKeeper from "../assets/art/sigil-keeper.png";
import skeletonGuard from "../assets/art/skeleton-guard.png";
import slumberingTitan from "../assets/art/slumbering-titan.png";
import stoneGolem from "../assets/art/stone-golem.png";
import towerBat from "../assets/art/tower-bat.png";
import towerWarden from "../assets/art/tower-warden.png";

// Unknown stage names get a generic face in a 160 x 120 box (4:3).
const FACE = `<circle cx="80" cy="60" r="30"/><path d="M68 56h.01M92 56h.01M68 74q12 8 24 0"/>`;

const DRAWINGS: Record<string, string> = {
  "Goblin Scout": `<img src="${goblinScout}" alt="" />`,
  "Tower Bat": `<img src="${towerBat}" alt="" />`,
  "Bog Slime": `<img src="${bogSlime}" alt="" />`,
  "Stone Golem": `<img src="${stoneGolem}" alt="" />`,
  "Shield Knight": `<img src="${shieldKnight}" alt="" />`,
  "Crystal Gargoyle": `<img src="${crystalGargoyle}" alt="" />`,
  "Skeleton Guard": `<img src="${skeletonGuard}" alt="" />`,
  "Cave Spider": `<img src="${caveSpider}" alt="" />`,
  "Cinder Imp": `<img src="${cinderImp}" alt="" />`,
  "Ghoul Crawler": `<img src="${ghoulCrawler}" alt="" />`,
  "Rusted Knight": `<img src="${rustedKnight}" alt="" />`,
  "Shadow Wisp": `<img src="${shadowWisp}" alt="" />`,
  "Tower Warden": `<img src="${towerWarden}" alt="" />`,
  "Hollow Archmage": `<img src="${hollowArchmage}" alt="" />`,
  "Brass Sentinel": `<img src="${brassSentinel}" alt="" />`,
  "Hexweaver": `<img src="${hexweaver}" alt="" />`,
  "Briar Troll": `<img src="${briarTroll}" alt="" />`,
  "Slumbering Titan": `<img src="${slumberingTitan}" alt="" />`,
  "Ice Golem": `<img src="${iceGolem}" alt="" />`,
  "Sigil Keeper": `<img src="${sigilKeeper}" alt="" />`,
};

export function enemyArt(name: string): string {
  return (
    DRAWINGS[name] ??
    `<svg viewBox="0 0 160 120" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${FACE}</svg>`
  );
}
