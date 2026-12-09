/**
 * Keeps the reader's place across a language switch.
 *
 * Each language is its own static page ("/" and "/en/"), so switching is a full
 * page load that would otherwise open at the top. Just before leaving,
 * LanguageLink records where the reader is; `scrollRestoreScript`, inlined at
 * the end of <body>, scrolls the new page to the same place while the HTML is
 * still being parsed, so the first paint already shows it.
 *
 * Copy lengths differ between the languages, so the place is not a pixel
 * offset. It is the element just under the sticky header, addressed from its
 * nearest ancestor with an id (ids are the same in both languages) by a path of
 * child indices, plus how far into that element the reader had scrolled.
 */

export const SCROLL_ANCHOR_KEY = "lang_switch_scroll";

/** A record older than this belongs to a switch that never finished loading. */
const MAX_AGE_MS = 30_000;

/** The sticky site header; the reader's place is measured from its bottom edge. */
const HEADER = "body > header";

interface ScrollRecord {
  /** Language of the page being opened. */
  lang: string;
  /** When the link was clicked (Date.now()). */
  at: number;
  /** The reader was at the very end of the page. */
  bottom?: boolean;
  /** Id of the nearest ancestor with an id, then child indices from it down to the element. */
  base?: string;
  path?: number[];
  /** How far down the element the header's bottom edge was, 0 to 1. */
  fraction?: number;
  /** Fallback if the element is missing: share of the scrollable height. */
  ratio: number;
}

function readingLine(): number {
  const header = document.querySelector(HEADER);
  return header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
}

function capture(lang: string): ScrollRecord | null {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const y = window.scrollY;
  if (y < 1 || maxScroll <= 0) return null;

  const record: ScrollRecord = { lang, at: Date.now(), ratio: y / maxScroll };
  if (y >= maxScroll - 1) return { ...record, bottom: true };

  // The centre of the line can fall in the gap between two grid columns, which
  // only anchors to the whole section; a point inside a card anchors to the card,
  // which also survives the other page showing a different project filter. So
  // sample a few points and keep the one whose id-bearing ancestor is smallest.
  const line = readingLine();
  let best: { target: Element; base: Element; path: number[]; size: number } | null = null;
  for (const share of [0.5, 0.25, 0.75]) {
    const target = document.elementFromPoint(window.innerWidth * share, line + 1);
    const path: number[] = [];
    let base: Element | null = target;
    while (base && !base.id) {
      const parent: Element | null = base.parentElement;
      if (parent) path.unshift(Array.prototype.indexOf.call(parent.children, base));
      base = parent;
    }
    if (!target || !base) continue;
    const size = base.getBoundingClientRect().height;
    if (!best || size < best.size) best = { target, base, path, size };
  }
  if (!best) return record;

  const box = best.target.getBoundingClientRect();
  const fraction = box.height > 0 ? Math.min(1, Math.max(0, (line - box.top) / box.height)) : 0;
  return { ...record, base: best.base.id, path: best.path, fraction };
}

/** Called on a plain click of the language link, right before the browser leaves the page. */
export function saveScrollPosition(lang: string) {
  try {
    const record = capture(lang);
    if (record) sessionStorage.setItem(SCROLL_ANCHOR_KEY, JSON.stringify(record));
    else sessionStorage.removeItem(SCROLL_ANCHOR_KEY);
  } catch {
    // storage blocked: the switch still works, it just opens at the top
  }
}

/**
 * Runs once, synchronously, after the page markup is parsed: reads and clears
 * the record, and only acts on a fresh one meant for this page's language.
 * Scroll behaviour is forced to instant so the CSS smooth scrolling doesn't
 * animate the jump; Chrome only picks that change up after a reflow, hence the
 * getClientRects() call.
 *
 * At parse time the copy can still be laid out in the fallback font, which
 * wraps differently (a paragraph measured at three lines ends up at two), and
 * the browser's own scroll anchoring then shifts the page, so the position is
 * settled again once the web fonts are ready and on load. That is skipped as
 * soon as the reader scrolls, taps or presses a key: their move wins.
 */
export const scrollRestoreScript = `(function(){try{var s=sessionStorage,k=${JSON.stringify(
  SCROLL_ANCHOR_KEY,
)},r=JSON.parse(s.getItem(k)||"null");s.removeItem(k);var d=document.documentElement;if(!r||r.lang!==d.lang||!(Date.now()-r.at<${MAX_AGE_MS}))return;function y(){var m=d.scrollHeight-innerHeight;if(r.bottom)return m;var e=r.base&&document.getElementById(r.base);if(!e)return r.ratio*m;var p=r.path||[],i=0;for(;i<p.length;i++){var c=e.children[p[i]];if(!c)break;e=c}var h=document.querySelector(${JSON.stringify(
  HEADER,
)}),l=h?Math.max(0,h.getBoundingClientRect().bottom):0,b=e.getBoundingClientRect();return scrollY+b.top+(i===p.length?(r.fraction||0)*b.height:0)-l}function go(){if(moved)return;var t=Math.round(y()),o=d.style.scrollBehavior;d.style.scrollBehavior="auto";d.getClientRects();scrollTo(0,t);d.style.scrollBehavior=o}var moved=false;["wheel","touchstart","keydown","pointerdown"].forEach(function(t){addEventListener(t,function(){moved=true},{capture:true,passive:true,once:true})});go();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go);addEventListener("load",go,{once:true})}catch(e){}})();`;
