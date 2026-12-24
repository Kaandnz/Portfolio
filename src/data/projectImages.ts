import type { LocalizedString } from "./portfolioData";

/**
 * Screenshot metadata per project id (projectsData[].id).
 * width/height are the intrinsic pixel size of the file at `src`.
 * The files are bare UI crops made by scripts/crop-shots.mjs (no window chrome,
 * phone bezel or backdrop); if it changes a crop, copy its printed sizes here.
 */
export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  /** "landscape" for app/browser UI, "portrait" for a single phone screen. */
  shape: "landscape" | "portrait";
  alt: LocalizedString;
}

export const projectImages: Record<string, ProjectImage> = {
  "duzey-sfa-b2b": {
    src: "/images/projects/duzey-market.webp",
    width: 1376,
    height: 704,
    shape: "landscape",
    alt: {
      tr: "duzeymarket.com ana sayfası: kategori menüsü, kampanya görseli ve marka şeridi",
      en: "duzeymarket.com home page: category menu, campaign banner and brand strip",
    },
  },
  "duzey-route-opt": {
    src: "/images/projects/route-opt.webp",
    width: 1376,
    height: 704,
    shape: "landscape",
    alt: {
      tr: "Rota optimizasyonu planlama ekranı: araç listesi, sıralı teslimat durakları ve harita üzerinde rotalar",
      en: "Route optimization planning screen: vehicle list, ordered delivery stops and routes on a map",
    },
  },
  // Not from scripts/crop-shots.mjs: the live site with its built-in sample records, captured at 1376x834.
  dailyrota: {
    src: "/images/projects/dailyrota.webp",
    width: 1376,
    height: 834,
    shape: "landscape",
    alt: {
      tr: "Rota ana ekranı: haftanın planı, bugün harcanabilecek tutar, günün işleri, aylık harcama ve alışveriş listesi",
      en: "Rota home screen: the week ahead, what can be spent today, the day's jobs, monthly spending and the grocery list",
    },
  },
  // Not from scripts/crop-shots.mjs: the app repo's own docs/screenshots/screen-share.png, scaled down whole.
  squadvoice: {
    src: "/images/projects/squadvoice.webp",
    width: 1376,
    height: 860,
    shape: "landscape",
    alt: {
      tr: "SquadVoice oyun odası: ekran yayını, odadaki kişiler, görüşme çubuğu ve oda sohbeti",
      en: "SquadVoice game room: screen share, the people in the room, call controls and room chat",
    },
  },
  // Not from scripts/crop-shots.mjs: directions on the live site, a 1376x834 viewport captured at 1.4x because its tile spans the full row.
  "istanbul-ulasim": {
    src: "/images/projects/istanbul-ulasim.webp",
    width: 1926,
    height: 1168,
    shape: "landscape",
    alt: {
      tr: "İstanbul Ulaşım: Taksim'den Kadıköy'e 39 dakikalık yolculuk, otobüs ve vapur haritada çizili, altta günün saati ve yoldaki araç sayısı",
      en: "İstanbul Ulaşım: a 39-minute trip from Taksim to Kadıköy by bus and ferry drawn on the map, with the time of day and the number of vehicles running below",
    },
  },
  // Not from scripts/crop-shots.mjs: the live site's home page in its dark theme, captured at 1376x834.
  "sql-game": {
    src: "/images/projects/sql-game.webp",
    width: 1376,
    height: 834,
    shape: "landscape",
    alt: {
      tr: "SQL Studio ana sayfası: bir sorgunun WHERE adımı, elenen ve kalan satırlar tabloda işaretli",
      en: "SQL Studio home page: the WHERE step of a query, with dropped and kept rows marked in the table",
    },
  },
  elementa: {
    src: "/images/projects/elementa.webp",
    width: 1374,
    height: 828,
    shape: "landscape",
    alt: {
      tr: "Elementa: kategori filtreleriyle 118 elementlik etkileşimli periyodik tablo",
      en: "Elementa: interactive periodic table of 118 elements with category filters",
    },
  },
  "dnz-market": {
    src: "/images/projects/dnz-market.webp",
    width: 352,
    height: 739,
    shape: "portrait",
    alt: {
      tr: "DNZ Market telefon ekranı: barkod okutma ve ürün fiyatı",
      en: "DNZ Market phone screen: barcode scan and product price",
    },
  },
  // Not from scripts/crop-shots.mjs: the running Windows app's launcher window, without its title bar.
  "koi-theme": {
    src: "/images/projects/koi-theme.webp",
    width: 1376,
    height: 834,
    shape: "landscape",
    alt: {
      tr: "WP Hub'ın açılış penceresi: koi havuzu, Orta Çağ kuşatması, balıkçı limanı ve minyatür demiryolu yan yana",
      en: "The WP Hub launcher: koi pond, medieval siege, fishing harbor and miniature railway side by side",
    },
  },
  nodoomscroll: {
    src: "/images/projects/nodoomscroll.webp",
    width: 352,
    height: 754,
    shape: "portrait",
    alt: {
      tr: "NoDoomScroll telefon ekranı: koruma durumu, günlük özet ve engellenecek akışlar",
      en: "NoDoomScroll phone screen: protection status, daily summary and feeds to block",
    },
  },
  // Not from scripts/crop-shots.mjs: the app repo's own docs/screenshots/workspace-dark.png, re-encoded whole.
  "gecis-notlari": {
    src: "/images/projects/gecis-notlari.webp",
    width: 1024,
    height: 640,
    shape: "landscape",
    alt: {
      tr: "Geçiş Notları koyu tema: repo listesi, PRE / DEPLOY / POST sırasıyla bekleyen işler ve SQL Agent Job script editörü",
      en: "Geçiş Notları in dark theme: repo list, pending items grouped by PRE / DEPLOY / POST and the SQL Agent Job script editor",
    },
  },
  "sql-formatter": {
    src: "/images/projects/sql-formatter.webp",
    width: 1376,
    height: 837,
    shape: "landscape",
    alt: {
      tr: "SQL List Formatter penceresi: sorgu profilleri, girdi ve çıktı alanları",
      en: "SQL List Formatter window: query profiles, input and output fields",
    },
  },
};
