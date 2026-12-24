export type LocalizedString = { tr: string; en: string };
export type LocalizedSkill = string | LocalizedString;

export interface ProjectItem {
  id: string;
  /** Product names stay as-is; descriptive titles (the Düzey systems) are localized. */
  title: string | LocalizedString;
  year: string;
  category: LocalizedString;
  role: LocalizedString;
  tagline: LocalizedString;
  description: LocalizedString;
  technologies: string[];
  liveUrl?: string;
  /** Overrides the default live-link label, e.g. when the link is a company site rather than the app itself. */
  liveLabel?: LocalizedString;
  githubUrl?: string;
  /** Hue of the product's own interface, in oklch degrees. `.tint` in globals.css decides how dark and how muted it gets. */
  hue: number;
  /** An internal company app: no screenshot or links; its mat carries a short note instead. */
  internal?: boolean;
  caseStudy: {
    overview: LocalizedString;
    challenge: LocalizedString;
    solution: LocalizedString;
    keyFeatures: { tr: string[]; en: string[] };
    metrics: { label: LocalizedString; value: string | LocalizedString }[];
  };
}

export interface ExperienceItem {
  id: string;
  role: { tr: string; en: string };
  /** Proper names (Düzey, D&R) stay a string; a translatable name is a pair. */
  company: string | LocalizedString;
  period: { tr: string; en: string };
  location: { tr: string; en: string };
  achievements: { tr: string[]; en: string[] };
  technologies: string[];
}

export interface EducationItem {
  degree: { tr: string; en: string };
  school: { tr: string; en: string };
  gpa: string;
  details: { tr: string; en: string };
}

export const personalInfo = {
  name: "Kağan Deniz",
  email: "konmdeniz@gmail.com",
  phone: "+90 532 389 5097",
  github: "https://github.com/Kaandnz",
  linkedin: "https://www.linkedin.com/in/ka%C4%9Fandeniz/",
};

export const projectsData: ProjectItem[] = [
  {
    id: "duzey-sfa-b2b",
    title: {
      tr: "B2B ve e-ticaret platformu",
      en: "B2B and e-commerce platform",
    },
    year: "2025",
    category: {
      tr: "Kurumsal B2B ve e-ticaret",
      en: "Enterprise B2B and e-commerce",
    },
    role: {
      tr: "Yazılım Geliştirici @ Düzey",
      en: "Software Developer @ Düzey",
    },
    tagline: {
      tr: "nopCommerce üzerinde sipariş, müşteri, fiyat ve indirim yönetimi; ödeme sistemleri ve SAP / Panorama entegrasyonları.",
      en: "Order, customer, pricing and discount management on nopCommerce, with payment systems and SAP / Panorama integrations.",
    },
    description: {
      tr: "nopCommerce üzerinde, C# ve ASP.NET Core ile çalıştığım iki sistem. Biri sipariş, müşteri, fiyat ve indirimleri yöneten B2B platformu; diğeri online ödeme alan Düzey e-ticaret sitesi. İkisi de Panorama ile konuşuyor, B2B tarafında SAP de var.",
      en: "Two systems I work on with C# and ASP.NET Core, both on nopCommerce. One is the B2B platform that handles orders, customers, pricing and discounts; the other is Düzey's e-commerce site, which takes online payments. Both talk to Panorama, and the B2B side talks to SAP too.",
    },
    technologies: [".NET Core", "C#", "ASP.NET Core", "nopCommerce", "MS SQL Server", "Payment Systems", "SAP", "Panorama", "RESTful APIs"],
    liveUrl: "https://www.duzeymarket.com/",
    hue: 268,
    caseStudy: {
      overview: {
        tr: "Düzey'in bayi ve müşterileri için sipariş, dinamik fiyatlandırma, kampanya indirimleri ve online ödeme süreçlerini yürüten B2B ve e-ticaret platformu.",
        en: "B2B and e-commerce platform for Düzey's dealers and customers, covering ordering, dynamic pricing, promotional discounts, and online payments.",
      },
      challenge: {
        tr: "Farklı müşteri segmentlerine özel dinamik fiyat/iskonto matrislerini, karmaşık ödeme sistemlerini ve SAP/Panorama stok-sipariş senkronizasyonunu birlikte doğru çalıştırmak.",
        en: "Keeping customer-specific pricing and discount matrices, complex payment systems, and SAP/Panorama stock and order synchronization working correctly together.",
      },
      solution: {
        tr: "nopCommerce çekirdeğini kurumsal ihtiyaçlara göre özelleştirdim; güvenli ödeme altyapılarını, Panorama ve SAP veri hatlarını bağladım; Onay Yönetim Sistemi API'leriyle operasyonel süreçleri otomatikleştirdim.",
        en: "I customized the nopCommerce core for business needs, connected secure payment systems and Panorama and SAP data lines, and automated operational processes with Approval Management APIs.",
      },
      keyFeatures: {
        tr: [
          "nopCommerce üzerinde sipariş, müşteri, dinamik fiyat ve indirim yönetimi",
          "E-ticaret tarafında ödeme sistemleri, Panorama entegrasyonu ve işe özel modüller",
          "SAP ve Panorama ile çift yönlü sipariş ve stok senkronizasyonu",
          "Saha operasyonları için merkezi onay yönetimi API'leri",
        ],
        en: [
          "Order, customer, dynamic pricing and discount management on nopCommerce",
          "Payment systems, Panorama integration and custom modules on the e-commerce side",
          "Two-way order and stock synchronization with SAP and Panorama",
          "Central approval management APIs for field operations",
        ],
      },
      metrics: [
        { label: { tr: "Mimari", en: "Architecture" }, value: "nopCommerce .NET" },
        { label: { tr: "Entegrasyon", en: "Integrations" }, value: { tr: "SAP ve Panorama", en: "SAP and Panorama" } },
        { label: { tr: "Ödeme", en: "Payments" }, value: { tr: "Online ödeme, POS", en: "Online payments, POS" } },
      ],
    },
  },
  {
    id: "duzey-route-opt",
    title: {
      tr: "Filo ve rota optimizasyonu",
      en: "Fleet and route optimization",
    },
    year: "2025",
    category: {
      tr: "Kurumsal lojistik",
      en: "Enterprise logistics",
    },
    role: {
      tr: "Yazılım Geliştirici @ Düzey",
      en: "Software Developer @ Düzey",
    },
    tagline: {
      tr: "Harita üzerinden rota planlama, araç ve sürücü yönetimi; SAP ve Panorama entegrasyonlarıyla dağıtım yönetimi ve raporlama.",
      en: "Map-based route planning and vehicle and driver management, with distribution management and reporting through SAP and Panorama integrations.",
    },
    description: {
      tr: "Dağıtım araçlarının rotasını harita üzerinden planlayan web uygulaması. Angular, Java Spring Boot ve PostgreSQL ile geliştiriyorum; araç ve sürücü yönetimi, dağıtım takibi ve raporlama da burada, SAP ve Panorama ile bağlantılı.",
      en: "A web app that plans delivery routes on a map. I develop it with Angular, Java Spring Boot and PostgreSQL. Vehicle and driver management, distribution tracking and reporting live here too, connected to SAP and Panorama.",
    },
    technologies: ["Java Spring Boot", "Angular", "PostgreSQL", "SAP Integration", "Panorama", "RESTful APIs", "Docker"],
    liveUrl: "https://duzey.com.tr",
    liveLabel: { tr: "Düzey (şirket sitesi)", en: "Düzey (company site)" },
    hue: 158,
    caseStudy: {
      overview: {
        tr: "Dağıtım araçları için harita üzerinden rota planlama, araç ve sürücü yönetimi ve sevkiyat raporlaması sunan kurumsal web platformu.",
        en: "Enterprise web platform for distribution vehicles: map-based route planning, vehicle and driver management, and delivery reporting.",
      },
      challenge: {
        tr: "Değişken teslimat noktalarını mesafe ve operasyonel kısıtlara göre harita üzerinde sıralamak ve sonucu SAP ve Panorama ile senkron tutmak.",
        en: "Ordering changing delivery stops on a map against distance and operational constraints, and keeping the result in sync with SAP and Panorama.",
      },
      solution: {
        tr: "Java Spring Boot ve PostgreSQL ile rota optimizasyon servislerini geliştirdim; Angular ile harita tabanlı interaktif yönetim panosunu kurguladım ve çift yönlü SAP/Panorama entegrasyonlarını kurdum.",
        en: "I built route calculation backend services with Java Spring Boot and PostgreSQL, an Angular map-based management dashboard, and bidirectional SAP/Panorama data connectors.",
      },
      keyFeatures: {
        tr: [
          "Harita üzerinden rota planlama, durak sıralama ve rota optimizasyonu",
          "Araç, sürücü ve sevkiyat durumu takibi",
          "SAP ve Panorama ile çift yönlü veri entegrasyonu",
          "Rota sapmaları ve teslimat süreleri için operasyon raporları",
        ],
        en: [
          "Route planning on the map, stop ordering and route optimization",
          "Vehicle, driver and shipment status tracking",
          "Two-way data integration with SAP and Panorama",
          "Operational reports on route deviations and delivery times",
        ],
      },
      metrics: [
        { label: { tr: "Optimizasyon", en: "Optimization" }, value: { tr: "Dinamik rota", en: "Dynamic routing" } },
        { label: { tr: "Entegrasyon", en: "Integrations" }, value: { tr: "SAP ve Panorama", en: "SAP and Panorama" } },
        { label: { tr: "Veritabanı", en: "Database" }, value: "PostgreSQL" },
      ],
    },
  },
  // Internal app: no screenshot or links on purpose; its mat carries a short note instead.
  // Kept light on what the app does: the point is that Kağan builds internal company apps.
  // Claims only his part (approval back end, some portal screens), checked against git history.
  {
    id: "duzey-iskonto-talep",
    title: {
      tr: "İskonto Talep, kurum içi onay portalı",
      en: "İskonto Talep, an internal approval portal",
    },
    year: "2025",
    internal: true,
    category: {
      tr: "Kurum içi uygulama",
      en: "Internal app",
    },
    role: {
      tr: "Yazılım Geliştirici @ Düzey",
      en: "Software Developer @ Düzey",
    },
    tagline: {
      tr: "Satış ekiplerinin iskonto ve özel fiyat taleplerini onaya gönderdiği, Düzey çalışanlarına özel kurum içi portal.",
      en: "An internal Düzey portal where sales teams send discount and special price requests for approval.",
    },
    description: {
      tr: "Düzey çalışanlarının kullandığı kurum içi bir uygulama: satış ekipleri iskonto ve özel fiyat taleplerini buradan onaya gönderiyor. Next.js 16 ön yüzü ve .NET 9 / nopCommerce arka ucuyla çalışıyor; onay sisteminin arka ucunun büyük kısmını ve portalın bazı ekranlarını ben geliştirdim.",
      en: "An internal app used by Düzey staff: sales teams send discount and special price requests for approval through it. It runs on a Next.js 16 front end and a .NET 9 / nopCommerce back end; I built most of the approval back end and some of the portal's screens.",
    },
    technologies: [".NET 9", "C#", "Next.js 16", "TypeScript", "nopCommerce", "Panorama"],
    hue: 305,
    caseStudy: {
      overview: {
        tr: "Düzey'in satış ekipleri, bölge müdürleri ve finans onaycıları için geliştirilen kurum içi iskonto ve özel fiyat onay portalı.",
        en: "An internal discount and special price approval portal for Düzey's sales teams, regional managers and finance approvers.",
      },
      challenge: {
        tr: "Farklı kurallara bağlı talepleri doğru kişilere onaylatmak ve onaylanan iskontoları Panorama'ya güvenilir şekilde aktarmak.",
        en: "Getting requests that follow different rules approved by the right people, and passing approved discounts to Panorama reliably.",
      },
      solution: {
        tr: "Onay sisteminin arka ucunu .NET 9 üzerinde geliştirdim: kademeli onay akışı, onay kuralları ve bunları yöneten admin paneli, Panorama aktarımı ve bildirimler. Next.js portalında da talep detayı ekranlarına katkı verdim.",
        en: "I built the approval back end on .NET 9: the multi-level approval flow, the approval rules and the admin panel that manages them, the Panorama transfer and notifications. I also contributed to the request detail screens in the Next.js portal.",
      },
      keyFeatures: {
        tr: [
          "Kademeli onay akışı ve onay kuralları",
          "Onay kurallarını yöneten admin paneli",
          "Panorama aktarımı ve push / e-posta bildirimleri",
          "Next.js portalında talep detayı ekranları",
        ],
        en: [
          "Multi-level approval flow and approval rules",
          "Admin panel for managing the approval rules",
          "Panorama transfer and push / email notifications",
          "Request detail screens in the Next.js portal",
        ],
      },
      metrics: [
        { label: { tr: "Kullanan", en: "Used by" }, value: { tr: "Düzey çalışanları", en: "Düzey staff" } },
        { label: { tr: "Arka uç", en: "Back end" }, value: ".NET 9" },
        { label: { tr: "Ön yüz", en: "Front end" }, value: "Next.js 16" },
      ],
    },
  },
  // Own products render in this order (cards, filters, case-study paging): SquadVoice stays ahead of Rota.
  {
    id: "squadvoice",
    title: "SquadVoice",
    year: "2026",
    category: {
      tr: "Gerçek zamanlı iletişim",
      en: "Real-time communication",
    },
    role: {
      tr: "Kişisel proje",
      en: "Personal project",
    },
    tagline: {
      tr: "Arkadaş grupları için sesli sohbet ve 1080p60 oyun yayını. Medya sunucusu yok; ses ve görüntü doğrudan kişiler arasında akıyor.",
      en: "Voice chat and 1080p60 game streaming for friend groups. There is no media server; audio and video flow directly between people.",
    },
    description: {
      tr: "Discord benzeri ama tamamen kendine ait, oda başına 10 kişilik bir iletişim uygulaması geliştirdim. Ses ve görüntü bir sunucudan geçmeden P2P WebRTC ile akıyor; yapay zekâ destekli gürültü engelleme, 1080p60 ekran yayını, soundboard ve DM'ler tek bir React kod tabanıyla Web, Windows, macOS, Android ve iOS'ta çalışıyor.",
      en: "I built a self-owned, Discord-style communication app for squads of up to 10. Audio and video flow peer-to-peer over WebRTC with no media server; AI noise suppression, 1080p60 screen sharing, a soundboard and DMs ship from a single React codebase to Web, Windows, macOS, Android and iOS.",
    },
    technologies: [
      "React 19",
      "TypeScript",
      "WebRTC (P2P Mesh)",
      "Firebase Auth & RTDB",
      "Tauri 2",
      "Capacitor 8",
      "Rust (Axum + SQLite)",
      "AudioWorklet (WASM)",
      "Cloudflare TURN",
      "Playwright",
    ],
    liveUrl: "https://squadvoice-kaandnz.web.app/",
    githubUrl: "https://github.com/Kaandnz/SquadVoice",
    hue: 328,
    caseStudy: {
      overview: {
        tr: "Küçük arkadaş gruplarının oyun oynarken veya takılırken kullanacağı; davetle girilen, sıfır maliyetli ve tamamen kendi kontrolündeki sesli/görüntülü iletişim platformu. Firebase'i yalnızca oturum açma, sohbet ve WebRTC sinyalleşmesi için kullanıyorum; medya hiçbir sunucuya uğramıyor.",
        en: "A zero-cost, invite-only voice and video platform for small friend groups to use while gaming or hanging out. Firebase only handles auth, chat and WebRTC signaling, so media never touches a server.",
      },
      challenge: {
        tr: "Mobil veri ve CGNAT altında bile kopmayan, düşük gecikmeli ve yüksek kaliteli bir P2P ses ağı kurmak; oyun penceresi öndeyken çalışan global Bas-Konuş, Android'de arka planda kesintisiz ses ve WebView'in desteklemediği ekran paylaşımını tek bir kod tabanından çözmek.",
        en: "Building a low-latency, high-fidelity P2P audio mesh that survives mobile data and CGNAT, while delivering in-game global push-to-talk, uninterrupted background audio on Android, and screen sharing where the WebView has no getDisplayMedia, all from one codebase.",
      },
      solution: {
        tr: "Perfect negotiation, otomatik ICE restart ve geri çekilmeli yeniden teklifle kendini onaran bir WebRTC mesh kurdum; SDP'yi Opus için (FEC, DTX, stereo) ayarladım. RNNoise, GTCRN ve DeepFilterNet 3 gürültü engellemeyi WASM olarak AudioWorklet içinde çalıştırıyorum; her modeli önce deneme sesiyle sınıyor, cihaz kaldıramazsa daha hafif birine geçiyorum. Masaüstünde Tauri global kısayollarını, Android'de yerel Java Foreground ve MediaProjection servislerini, mobil veride Cloudflare TURN yedeğini devreye aldım.",
        en: "I built a self-healing WebRTC mesh with perfect negotiation, automatic ICE restarts and back-off re-offers, and tuned the SDP for Opus (FEC, DTX, stereo). RNNoise, GTCRN and DeepFilterNet 3 noise suppression run as WASM inside AudioWorklets; each model is tried on a test signal first and swapped for a lighter one if the device can't run it. On desktop I wired up Tauri global shortcuts; on Android, native Java Foreground and MediaProjection services; and for mobile data, a Cloudflare TURN fallback.",
      },
      keyFeatures: {
        tr: [
          "P2P WebRTC mesh: oda başına 10 kişi, kişi başı ping / paket kaybı / jitter grafiği ve P2P–TURN bağlantı göstergesi",
          "5 modlu gürültü engelleme (RNNoise, GTCRN, DeepFilterNet 3), takılan kulaklığa kendiliğinden geçiş, gürültü kapısı ve %0–%200 kişisel ses seviyesi",
          "720p30 – 1080p60 ekran ve oyun yayını, sistem sesi paylaşımı, 1×–4× yakınlaştırma, soundboard ve son 30 saniyeyi klip olarak kaydetme",
          "Markdown sohbet, DM, sesli mesaj, tepkiler ve okundu bilgisi; Web, Windows, macOS, Android ve iOS (PWA) desteği",
        ],
        en: [
          "P2P WebRTC mesh for 10 per room, with per-peer ping / loss / jitter graphs and a P2P vs. TURN indicator",
          "5-mode noise suppression (RNNoise, GTCRN, DeepFilterNet 3), automatic switch to a plugged-in headset, adaptive noise gate and 0–200% per-user volume",
          "720p30 – 1080p60 screen and game streaming with system audio, 1×–4× zoom, a shared soundboard and clips of the last 30 seconds",
          "Markdown chat, DMs, voice messages, reactions and read receipts across Web, Windows, macOS, Android and iOS (PWA)",
        ],
      },
      metrics: [
        { label: { tr: "Bağlantı", en: "Connection" }, value: "P2P WebRTC" },
        { label: { tr: "Yayın kalitesi", en: "Stream quality" }, value: "1080p60" },
        { label: { tr: "Platform", en: "Platforms" }, value: { tr: "Web, Windows, macOS, Android, iOS", en: "Web, Windows, macOS, Android, iOS" } },
        { label: { tr: "Altyapı maliyeti", en: "Hosting cost" }, value: { tr: "0 ₺", en: "$0" } },
      ],
    },
  },
  {
    id: "dailyrota",
    title: "Rota · DailyTracker",
    year: "2026",
    category: {
      tr: "Mobil web, yaşam ve finans",
      en: "Mobile web, life and finance",
    },
    role: {
      tr: "Kişisel proje",
      en: "Personal project",
    },
    tagline: {
      tr: "Harcama, plan, alışveriş ve ev işlerini tek yerde tutan kişisel asistan. Türkçe yazılı ve sesli komutla, internet yokken de çalışıyor.",
      en: "A personal assistant that keeps spending, plans, groceries and household jobs in one place. It takes typed and spoken Turkish, and works offline.",
    },
    description: {
      tr: "Harcama, plan, alışveriş ve ev işlerini tek yerde toplayan, telefona ve bilgisayara kurulabilen bir uygulama geliştirdim. Türkçe yazılı ya da sesli bir cümleyi kayıtlara çeviriyor, kaydetmeden önce ne yapacağını gösteriyor. Kayıtlar önce cihazda duruyor; hesap açılırsa cihazlar arasında eşitleniyor.",
      en: "An app I built for spending, plans, groceries and household jobs, installable on phones and computers. It turns a typed or spoken Turkish sentence into records and shows what it will do before saving. Records live on the device first and sync between devices once you sign in.",
    },
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "PWA",
      "IndexedDB",
      "Firebase (Firestore, Auth, App Check)",
      "Gemini 3.5 Flash",
      "Ollama",
      "Web Speech API",
    ],
    liveUrl: "https://dailyrota.web.app",
    githubUrl: "https://github.com/Kaandnz/DailyRota",
    hue: 45,
    caseStudy: {
      overview: {
        tr: "Bütçe, görev, alışveriş ve takvim ayrı ayrı uygulamalarda duruyordu; hepsini tek yerde topladım. \"Yarın 3'te kuaför var, peynir ve zeytin lazım, markete 350 lira verdim\" demek yetiyor: uygulama randevuyu, iki ürünü ve gideri ayrı ayrı gösteriyor, onaylayınca kaydediyor. Ana ekran günün işlerini saat sırasıyla tek bir çizgide, o gün ne kadar harcanabileceğini de en üstte veriyor.",
        en: "Budget, tasks, groceries and calendar used to live in separate apps, so I put them in one place. You can say, in Turkish, \"hairdresser at 3 tomorrow, we need cheese and olives, I spent 350 lira on groceries\" and the app lists the appointment, the two items and the expense separately, then saves them once you confirm. The home screen puts the day's jobs on a single timeline, with what you can still spend today at the top.",
      },
      challenge: {
        tr: "Serbest Türkçeyi internete ya da ücretli bir yapay zekâya bağlı kalmadan anlamak. Ses tanıma noktalama koymuyor, yani arka arkaya söylenen üç isteği uygulamanın kendisi ayırmalıydı. Bir de iki cihazda çevrimdışı yapılan değişiklikler birbirini ezmemeliydi.",
        en: "Understanding free-form Turkish without relying on a connection or a paid AI service. Speech recognition returns no punctuation, so the app itself had to separate three requests said in one breath. And changes made offline on two devices could not overwrite each other.",
      },
      solution: {
        tr: "Cihazda çalışan bir Türkçe komut motoru yazdım; tutarı, tarihi, saati ve kategoriyi cümleden kendisi çıkarıyor. İsteyen Gemini'yi ya da kendi bilgisayarındaki Ollama modelini seçebiliyor. Model veritabanına erişemiyor: yalnızca öneri veriyor, öneri de doğrulamadan ve onaydan geçiyor. Kayıtlar önce IndexedDB'ye yazılıyor, Firestore ile üç yönlü birleştirilerek eşitleniyor. Son 100 işlem geri alınabiliyor; projede 290 otomatik test var.",
        en: "I wrote a Turkish command engine that runs on the device and works out the amount, date, time and category from the sentence. Gemini, or an Ollama model on your own computer, can be chosen instead. The model has no access to the database: it only proposes, and every proposal is validated and confirmed first. Records are written to IndexedDB, then synced with Firestore through a three-way merge. The last 100 actions can be undone, and the project has 290 automated tests.",
      },
      keyFeatures: {
        tr: [
          "Tek cümleden birden çok kayıt: gider, alışveriş, randevu ve hatırlatma; kaydetmeden önce önizleme",
          "Günlük harcama payı, bütçeler, fatura ve taksit takibi, geçen ayla karşılaştırma",
          "Reyonlara ayrılan alışveriş listesi, ev stoku, alışkanlıklar, hedefler ve araç bakımı",
          "Çevrimdışı açılan, telefona ve bilgisayara kurulabilen PWA; JSON yedek, CSV ve ICS takvim aktarımı",
        ],
        en: [
          "Several records from one sentence: expenses, groceries, appointments and reminders, previewed before saving",
          "A daily spending allowance, budgets, bill and instalment tracking, comparison with last month",
          "Grocery list grouped by aisle, pantry stock, habits, goals and car maintenance",
          "A PWA that opens offline and installs on phones and computers, with JSON backup, CSV and ICS calendar export",
        ],
      },
      metrics: [
        { label: { tr: "Komut motoru", en: "Command engine" }, value: { tr: "Cihazda, çevrimdışı", en: "On device, offline" } },
        { label: { tr: "Geri alma", en: "Undo" }, value: { tr: "100 işlem", en: "100 actions" } },
        { label: { tr: "Otomatik test", en: "Automated tests" }, value: "290" },
      ],
    },
  },
  {
    id: "istanbul-ulasim",
    title: "İstanbul Ulaşım",
    year: "2026",
    category: {
      tr: "Web, harita",
      en: "Web, map",
    },
    role: {
      tr: "Kişisel proje",
      en: "Personal project",
    },
    tagline: {
      tr: "İstanbul'un toplu taşımasını yaşayan bir 3D haritada gösteren site. Yol tarifi de arama da tarayıcıda çalışıyor, arkada sunucu yok.",
      en: "A site that puts Istanbul's public transport on a living 3D map. Directions and search both run in the browser, with no server behind them.",
    },
    description: {
      tr: "Otobüs, metro, tramvay, Marmaray, vapur, minibüs ve dolmuşu tek haritada topladım: 1.204 hat ve 427 bin sefer. Günün her anında hangi aracın nerede olması gerektiğini tarifeden hesaplıyor, kapıdan kapıya yol tarifi veriyor. Aynı şehirde araba sürülebiliyor ya da gerçek bir hatta şoförlük yapılabiliyor.",
      en: "I brought buses, metro, trams, Marmaray, ferries, minibuses and shared taxis onto one map: 1,204 lines and 427,000 trips. It works out from the timetable where every vehicle should be at any moment and gives door-to-door directions. You can also drive a car through the same city, or take a shift on a real line.",
    },
    technologies: [
      "React 19",
      "TypeScript",
      "Three.js",
      "MapLibre GL",
      "deck.gl",
      "Web Workers",
      "Vite",
      "PWA",
      "Python",
      "GitHub Actions",
      "Firebase Hosting",
    ],
    liveUrl: "https://istanbul3dmap.web.app/",
    githubUrl: "https://github.com/Kaandnz/istabulbusroute",
    hue: 220,
    caseStudy: {
      overview: {
        tr: "\"Nereden, saat kaçta, ne geçiyor?\" sorusuna haritada cevap veren bir site. Açık tarife verisini temizleyip tek yerde topladım; sefer saatleri, yol tarifi, ücret ve mekân araması aynı ekranda. Yakınlaşınca harita 3D şehre dönüşüyor, ışığı o saatin güneşinden geliyor. Araçlar canlı konumda değil, tarifeye göre olmaları gereken yerde duruyor ve site bunu açıkça yazıyor.",
        en: "A site that answers \"where from, what time, which one?\" on a map. I cleaned the open timetable data and brought it together, so departures, directions, fares and place search share one screen. Zoom in and the map turns into a 3D city lit by the sun of that hour. Vehicles are shown where the timetable says they should be, not at a live position, and the site says so.",
      },
      challenge: {
        tr: "Açık veri eksikti: İETT dosyasında durakların sırası var ama otobüsün geçtiği yol yok, saat olarak da yalnızca ilk ve son durak yazıyor. Metro, vapur ve minibüs ayrı kaynaklardan, ayrı biçimlerde geliyor. Bir de bunları sunucu ve ücretli servis kullanmadan, 427 bin sefer arasından telefonda yolculuk bulabilecek kadar hafif tutmak istedim.",
        en: "The open data had gaps: the bus file lists stops in order but not the road between them, and gives times only for the first and last stop. Metro, ferries and minibuses come from separate sources in separate formats. I also wanted no server and no paid service, which meant finding a trip among 427,000 on the visitor's own phone.",
      },
      solution: {
        tr: "Python ile yazdığım veri hattı durakları OpenStreetMap yollarına oturtuyor, süreleri o saatteki trafik verisiyle düzeltiyor ve bütün seferleri 4,7 MB'lık tek dosyaya sığdırıyor. Yol tarifi, haritayı bekletmeyen bir Web Worker'da çalışıyor: önce güzergâh zincirlerini çıkarıyor, sonra günün seferlerini bunlara yerleştiriyor. Sunuculu ilk sürümle 600 rastgele yolculukta karşılaştırdım, hepsi aynı çıktı. Şehri de tarayıcı kuruyor: bina izleri karolardan alınıp çatılı binalara dönüşüyor, simge yapılar ve araçlar kodla modelleniyor.",
        en: "A data pipeline I wrote in Python fits stops to OpenStreetMap roads, corrects journey times with traffic data for that hour and packs every trip into a single 4.7 MB file. Directions run in a Web Worker so the map never waits: it first builds chains of routes, then places the day's trips on them. I compared it with my earlier server version on 600 random trips and all of them matched. The browser builds the city too: footprints from map tiles become buildings with roofs, while landmarks and vehicles are modelled in code.",
      },
      keyFeatures: {
        tr: [
          "Kapıdan kapıya yol tarifi: en çok iki aktarma, aktarma indirimli ücret, merdivensiz güzergâh ve yalnızca yetişilebilecek seferler",
          "Saati sarınca tarifeye göre yolda olan 6 binden fazla aracın haritada akması, istenirse günün videosu",
          "Seçilen yolculuğu 3D şehirde baştan sona izlemek ya da aynı sokaklarda arabayla kendin gitmek",
          "On araç türünde şoförlük: otobüsten vapura, gerçek hatlarda durak durak",
          "74 bin mekânda arama, bir saatte varılabilecek yerler, telefona kurulum, Türkçe ve İngilizce arayüz",
        ],
        en: [
          "Door-to-door directions: up to two changes, fares with transfer discounts, step-free routes and only the departures you can still catch",
          "Scrub the clock and watch 6,000+ vehicles move where the timetable puts them, or save the day as a video",
          "Watch the chosen trip play out in the 3D city, or drive there yourself through the same streets",
          "Take a shift in ten kinds of vehicle, from bus to ferry, stop by stop on real lines",
          "Search across 74,000 places, see how far an hour takes you, install it on a phone, in Turkish or English",
        ],
      },
      metrics: [
        { label: { tr: "Hat", en: "Lines" }, value: { tr: "1.204", en: "1,204" } },
        { label: { tr: "Sefer", en: "Trips" }, value: { tr: "427.324", en: "427,324" } },
        { label: { tr: "Sunucu", en: "Server" }, value: { tr: "Yok", en: "None" } },
      ],
    },
  },
  {
    id: "sql-game",
    title: "SQL Studio",
    year: "2025",
    category: {
      tr: "Web, eğitim",
      en: "Web, learning",
    },
    role: {
      tr: "Kişisel proje",
      en: "Personal project",
    },
    tagline: {
      tr: "PostgreSQL ve SQL Server'ı adım adım canlanan sorgularla öğreten site. Sorgular tarayıcının içinde çalışıyor, arkada veritabanı sunucusu yok.",
      en: "A site that teaches PostgreSQL and SQL Server with queries that play out step by step. They run inside the browser, with no database server behind it.",
    },
    description: {
      tr: "SQL'i görerek ve yaparak öğreten bir site geliştirdim. 136 dersin her birinde sorgunun satırlara ne yaptığı önce animasyonla izleniyor, sonra tarayıcıda çalışan veritabanında deneniyor. Öğrenilenler 221 kurgusal vakada kullanılıyor.",
      en: "A site I built for learning SQL by watching and doing. Each of its 136 lessons first animates what a query does to the rows, then hands over a database running in the browser to try it on. 221 fictional cases put it to use.",
    },
    technologies: [
      "Next.js 14",
      "React 18",
      "TypeScript",
      "PostgreSQL 16 (PGlite, WASM)",
      "T-SQL",
      "Monaco Editor",
      "Zustand",
      "Firebase (Auth, Firestore)",
      "Tailwind CSS",
    ],
    liveUrl: "https://learn-sql-game.web.app/",
    githubUrl: "https://github.com/Kaandnz/SQL-Game",
    hue: 76,
    caseStudy: {
      overview: {
        tr: "SQL'i anlatmak yerine gösteren bir site. Derslerde satırların nasıl elendiği, gruplandığı ve birleştiği adım adım oynuyor, ardından alıştırmalar ve gerçek sorgular geliyor. 74 ders PostgreSQL, 62 ders SQL Server için: ilk SELECT'ten kilitlere, replikasyona ve sunucu ayarlarına kadar. Para aklama, cinayet ve yavaş sorgu dosyaları gibi vakalar kurgusal.",
        en: "A site that shows SQL instead of describing it. Lessons play out step by step how rows are filtered, grouped and joined, followed by exercises and real queries. 74 lessons cover PostgreSQL and 62 cover SQL Server, from the first SELECT to locks, replication and server settings. The cases, such as money laundering, a murder and slow queries, are fictional.",
      },
      challenge: {
        tr: "İki veritabanını da sunucu kurmadan, tarayıcıda çalıştırmak. PostgreSQL'in WebAssembly sürümü var, SQL Server'ın yok. Bir de 136 dersteki her örneğin ve her cevabın gerçekten doğru olması gerekiyordu; bu kadarı elle kontrol edilemezdi.",
        en: "Running both databases in the browser, with no server to set up. PostgreSQL has a WebAssembly build; SQL Server does not. And every example and answer across 136 lessons had to be actually correct, which was too much to check by hand.",
      },
      solution: {
        tr: "PostgreSQL 16'yı PGlite ile tarayıcıya koydum. SQL Server için T-SQL'i PostgreSQL'e çeviren bir katman ve değişken, döngü, prosedür, trigger, cursor ve TRY/CATCH çalıştıran bir betik motoru yazdım. Yedekleme gibi gerçek sunucu isteyen komutlar yalnızca örnek kod olarak duruyor. Testler vaka çözümlerini, çalışan ders örneklerini ve sorgu alıştırmalarını veritabanında çalıştırıp doğruluyor.",
        en: "I put PostgreSQL 16 in the browser with PGlite. For SQL Server I wrote a layer that translates T-SQL to PostgreSQL and a script runner for variables, loops, procedures, triggers, cursors and TRY/CATCH. Commands that need a real server, such as backups, are shown as sample code only. Tests run the case solutions, the live lesson examples and the query exercises against the database to verify them.",
      },
      keyFeatures: {
        tr: [
          "FROM'dan ORDER BY'a kadar adım adım oynayan sorgular; yazılan SELECT'ler de oynatılabiliyor",
          "500'den fazla alıştırma: satır seçme, boşluk doldurma, hata avı ve veritabanında kontrol edilen sorgular",
          "112 işin PostgreSQL ve SQL Server yazımını yan yana gösteren, farkları boyayan komut sözlüğü",
          "SQL konsolu, sorgu planı görünümü, seviye ve rozetler, Google hesabıyla bulut kaydı",
        ],
        en: [
          "Queries that play step by step from FROM to ORDER BY, including SELECTs the learner writes",
          "500+ exercises: picking rows, filling gaps, bug hunts and queries checked against the database",
          "A reference that puts 112 tasks side by side in PostgreSQL and SQL Server, with the differences marked",
          "SQL console, query plan view, levels and badges, cloud saves with a Google account",
        ],
      },
      metrics: [
        { label: { tr: "Sorgu motoru", en: "Query engine" }, value: "PostgreSQL 16 (WASM)" },
        { label: { tr: "Ders", en: "Lessons" }, value: "136" },
        { label: { tr: "Vaka", en: "Cases" }, value: "221" },
      ],
    },
  },
  {
    id: "elementa",
    title: "Elementa",
    year: "2025",
    category: {
      tr: "Web, bilim",
      en: "Web, science",
    },
    role: {
      tr: "Kişisel proje",
      en: "Personal project",
    },
    tagline: {
      tr: "Etkileşimli periyodik tablo: 118 elementin elektron dizilimi, sıcaklığa göre faz değişimi ve yan yana karşılaştırması.",
      en: "An interactive periodic table: electron configurations, phase changes by temperature and side-by-side comparison for all 118 elements.",
    },
    description: {
      tr: "118 IUPAC kimyasal elementinin tamamını kuantum elektron dizilimleri, 0 K – 6000 K termodinamik faz simülasyonları, periyodik eğilim ısı haritaları ve çoklu element karşılaştırma matrisiyle sunan etkileşimli bir periyodik tablo geliştirdim.",
      en: "An interactive periodic table I built that presents all 118 IUPAC chemical elements with quantum electron configurations, 0 K – 6000 K thermodynamic phase simulations, periodic trend heatmaps, and side-by-side element comparison matrices.",
    },
    technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Firebase", "Web Audio API"],
    liveUrl: "https://periodictableviewer.web.app",
    githubUrl: "https://github.com/Kaandnz/PeriodicTable",
    hue: 245,
    caseStudy: {
      overview: {
        tr: "Duvardaki periyodik tablonun kurcalanabilen hali. Elementlerin elektron dizilimini inceleyebiliyor, sıcaklığı değiştirip hangilerinin eridiğini ya da buharlaştığını görebiliyorsunuz.",
        en: "The periodic table on the classroom wall, except you can play with it. Look into each element's electron configuration, or change the temperature and see which ones melt or boil.",
      },
      challenge: {
        tr: "118 elementin 18'den fazla fiziksel ve kimyasal değerini, 0 K ile 6000 K arasındaki faz geçişlerini ve Hund kuralına uyan orbital dizilimlerini tarayıcıda, takılmadan hesaplayıp çizmek.",
        en: "Calculating and drawing 18+ physical and chemical values for 118 elements, phase changes between 0 K and 6000 K, and orbital layouts that follow Hund's rule, all in the browser without stutter.",
      },
      solution: {
        tr: "Elektron dizilimi ve faz hesaplarını saf TypeScript ile yazdım; arayüz Next.js 15 ve React 19. Isı haritası filtreleri ve karşılaştırma tablosuyla birlikte statik site olarak Firebase Hosting'de yayında.",
        en: "I wrote the electron configuration and phase calculations in plain TypeScript, with a Next.js 15 and React 19 interface. It ships as a static site on Firebase Hosting, along with the heatmap filters and the comparison table.",
      },
      keyFeatures: {
        tr: [
          "118 element, 10 kimyasal kategori ve s/p/d/f blok ayrımı",
          "0 K – 6000 K arasında anlık katı, sıvı ve gaz dönüşümü",
          "Elektronegatiflik, iyonlaşma enerjisi ve atom yarıçapı için ısı haritası",
          "En fazla 4 elementi yan yana karşılaştırma",
        ],
        en: [
          "118 elements, 10 chemical categories and s/p/d/f block separation",
          "Live solid, liquid and gas changes between 0 K and 6000 K",
          "Heatmaps for electronegativity, ionization energy and atomic radius",
          "Side-by-side comparison of up to 4 elements",
        ],
      },
      metrics: [
        { label: { tr: "Element", en: "Elements" }, value: "118" },
        { label: { tr: "Faz simülasyonu", en: "Phase simulation" }, value: "0 K – 6000 K" },
        { label: { tr: "Karşılaştırma", en: "Comparison" }, value: { tr: "4 elemente kadar", en: "Up to 4 elements" } },
        { label: { tr: "Mimari", en: "Architecture" }, value: { tr: "Statik site, Firebase Hosting", en: "Static site, Firebase Hosting" } },
      ],
    },
  },
  {
    id: "dnz-market",
    title: "DNZ Market",
    year: "2026",
    category: {
      tr: "Mobil PWA, perakende",
      en: "Mobile PWA, retail",
    },
    role: {
      tr: "Kişisel proje",
      en: "Personal project",
    },
    tagline: {
      tr: "Mahalle bakkalı için barkodlu fiyat ve satış uygulaması. Telefon kamerasıyla okutuyor, internet kesilince de çalışıyor.",
      en: "A barcode pricing and sales app for a neighbourhood grocery. It scans with the phone camera and keeps working when the internet drops.",
    },
    description: {
      tr: "Mahalle bakkalı için geliştirdiğim barkodlu fiyat takip uygulaması (PWA). Telefonla barkod okutulunca fiyat anında görünüyor; aynı ekrandan fiyat değiştirme, mal kabul, satış sepeti, stok sayımı, toplu zam ve raf etiketi basımı yapılıyor. Kayıtlı olmayan ürünlerin adı otomatik bulunuyor ve uygulama internet kesildiğinde de çalışıyor.",
      en: "A barcode-driven pricing PWA I built for a neighbourhood grocery. Scan with the phone camera and the price appears instantly; the same screen handles price changes, goods receiving, a sale cart, stock counts, bulk price increases and printable shelf labels. Unknown products are named automatically, and everything keeps working offline.",
    },
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "PWA",
      "Firebase Auth & Firestore",
      "Barcode Detection API",
      "ZXing (WASM)",
      "Tailwind CSS",
      "Vitest",
      "GitHub Actions",
    ],
    liveUrl: "https://dnzbarcode.web.app",
    githubUrl: "https://github.com/Kaandnz/DNZ-Market",
    hue: 152,
    caseStudy: {
      overview: {
        tr: "Kâğıt fiyat listeleri ve ezberle yürüyen bir bakkalın fiyat, stok ve satış işlerini ek donanım gerektirmeden, yalnızca telefon kamerasıyla yönetilebilir hale getiren çok kullanıcılı market uygulaması.",
        en: "A multi-user store app that moves a grocery's paper price lists and memory-based pricing onto the phone camera, with no extra hardware required.",
      },
      challenge: {
        tr: "Android ve iPhone'un farklı barkod okuma yetenekleriyle tutarlı ve hızlı okuma sağlamak; dükkânda internet kesildiğinde bile fiyat görüp satış yapabilmek; çalışanların fiyat değiştirmesini yetkiyle sınırlamak ve parayı kuruş hassasiyetinde, yuvarlama hatası olmadan işlemek.",
        en: "Delivering fast, consistent scanning across Android's native detector and iPhone's lack of one, keeping price checks and sales working when the shop's internet drops, limiting price edits by role, and handling money to the kuruş without rounding errors.",
      },
      solution: {
        tr: "Android'de tarayıcının yerel BarcodeDetector'ını, iPhone'da ZXing WebAssembly'yi kullanan hibrit bir tarayıcı yazdım (USB/Bluetooth barkod tabancası da çalışıyor). Firestore'un çevrimdışı önbelleği internet gelince eşitleniyor; yetkileri Firestore güvenlik kurallarıyla sunucu tarafında zorluyorum ve tüm fiyatları kuruş cinsinden tam sayı olarak tutuyorum. Her push'ta tip kontrolü, birim testleri ve güvenlik kuralı testleri geçmeden yayına çıkmıyor.",
        en: "I wrote a hybrid scanner that uses the browser's native BarcodeDetector on Android and ZXing WebAssembly on iPhone (USB/Bluetooth scanner guns work too). Firestore offline persistence syncs when the connection returns, I enforce permissions server-side with Firestore security rules, and every price is stored as integer kuruş. Each push must pass type checks, unit tests and security-rule tests before it deploys.",
      },
      keyFeatures: {
        tr: [
          "4 modlu tarama ekranı: Fiyat Gör, Değiştir, Mal Kabul ve sepetli Satış",
          "Kayıtsız ürünün adını otomatik bulma, internette fiyat arama ve sesle ürün arama",
          "Stok sayımı, yüzde veya tutar bazlı toplu zam, fiyat geçmişi ve Excel/CSV yedekleme",
          "Barkodlu raf etiketi basımı, çok kullanıcılı market yönetimi ve rol bazlı yetkiler",
        ],
        en: [
          "Four-mode scan screen: Price Check, Change Price, Goods Receiving and a cart-based Sale mode",
          "Automatic naming of unknown products, web price lookup and voice product search",
          "Stock counts, percentage or fixed-amount bulk price increases, price history and Excel/CSV backup",
          "Printable barcode shelf labels, multi-user store management and role-based permissions",
        ],
      },
      metrics: [
        { label: { tr: "Barkod okuma", en: "Scanner" }, value: { tr: "Yerel ve ZXing WASM", en: "Native and ZXing WASM" } },
        { label: { tr: "Bağlantı", en: "Connectivity" }, value: { tr: "Çevrimdışı çalışıyor", en: "Works offline" } },
        { label: { tr: "Para birimi", en: "Money" }, value: { tr: "Kuruş, tam sayı", en: "Kuruş, stored as integers" } },
      ],
    },
  },
  {
    id: "koi-theme",
    title: "WP Hub",
    year: "2026",
    category: {
      tr: "Windows ve macOS uygulaması",
      en: "Windows and macOS app",
    },
    role: {
      tr: "Kişisel proje",
      en: "Personal project",
    },
    tagline: {
      tr: "Windows ve Mac masaüstü için canlı duvar kâğıdı: koi havuzu, Orta Çağ kuşatması, balıkçı limanı ve minyatür demiryolu.",
      en: "Live wallpaper for the Windows and Mac desktop: a koi pond, a medieval siege, a fishing harbor and a miniature railway.",
    },
    description: {
      tr: "WebGL ile çizilen dört canlı dünya yazdım; aynı dünyalar Windows'ta C# ve WebView2, Mac'te Swift ve WKWebView üzerinde çalışıyor. Açılıştaki Hub'dan seçilen dünya masaüstü simgelerinin arkasında yaşıyor, diğerleri hiç yüklenmiyor. Tamamen çevrimdışı: hesap, reklam, ağ isteği veya telemetri yok.",
      en: "I built four live worlds drawn with WebGL; the same worlds run on C# and WebView2 on Windows, and on Swift and WKWebView on the Mac. The one you pick in the launch Hub lives behind the desktop icons and the others never load. Fully offline, with no accounts, ads, network requests or telemetry.",
    },
    technologies: ["C#", "WinForms", "WebView2", "Swift", "AppKit", "SwiftUI", "WKWebView", "WebGL", "JavaScript", "Node.js Tests"],
    githubUrl: "https://github.com/Kaandnz/Koi-Theme-Mac",
    hue: 195,
    caseStudy: {
      overview: {
        tr: "Masaüstü duvar kâğıdını yaşayan bir sahneye çeviren Windows ve macOS uygulaması. İlk sürümü, yalnızca Mac'te çalışan tek bir koi havuzu olan Koi Theme'di; aynı altyapının üzerine bir Orta Çağ kuşatması, bir balıkçı limanı ve bir minyatür demiryolu ekleyerek onu WP Hub'a dönüştürdüm, ardından Windows'a taşıdım. Her dünya tıklamalara tepki veriyor, ışığı gün saatine ya da sistemin açık/koyu görünümüne göre değişebiliyor.",
        en: "A Windows and macOS app that turns the desktop wallpaper into a living scene. It started as Koi Theme, a single koi pond for the Mac; I turned it into WP Hub by adding a medieval siege, a fishing harbor and a miniature railway on the same foundation, then brought it to Windows. Every world reacts to clicks, and its light can follow the time of day or the system's light or dark appearance.",
      },
      challenge: {
        tr: "Birbirinden çok farklı dört sahneyi iki işletim sisteminde, pili ve GPU'yu yormadan gün boyu çalıştırmak; bir dünyanın kodunun ya da çizim döngüsünün diğerine sızmasını önlemek; yüzlerce kişilik bir orduyu, limandaki tekneleri ve vadideki trenleri inandırıcı biçimde hareket ettirmek (askerler çitlerin içinden geçmesin, tekne gövdeleri üst üste binmesin, tren gelirken geçitte araba kalmasın) ve bunu yaparken masaüstü dosyalarına giden tıklamaları çalmamak.",
        en: "Running four very different scenes all day on two operating systems without draining the battery or GPU, keeping each world's code and render loop from leaking into another, and making an army of hundreds, a harbor's boats and a valley's trains move believably (no marching through palisades, no overlapping hulls, no car on the crossing when a train comes) without stealing clicks from desktop files.",
      },
      solution: {
        tr: "Her dünyanın davranışını DOM'a ve duvar saatine dokunmayan, seed'li ve sabit adımlı deterministik bir simülasyon çekirdeğine ayırdım; durum birebir dışa/içe aktarılabildiği için başka dünyaya geçip dönünce sahne kaldığı yerden sürüyor. Kuşatma, liman ve demiryolunda arka plan yerel bir PNG; asker, kule, tekne ve trenleri koddan piksel sanatı olarak üretip kurulumda tek bir atlasa basıyorum, böylece her kare yalnızca iki WebGL çizim çağrısıyla çiziliyor. Dünyalar iki sistemde de aynı web sayfaları; pencere, menü, ayar ve enerji işlerini Windows'ta C# ve WinForms, Mac'te Swift ve AppKit ile yazdım. Windows'ta sahne masaüstü simgelerinin hemen altındaki katmana yerleşiyor. İki uygulama da örtülü ekranları duraklatıp boştakileri yavaşlatıyor. Sekiz Node test paketi determinizmi, checkpoint devamını, sınırları ve tıklama etkileşimlerini sınıyor; Windows uygulamasında bir de dört dünyayı ve bütün pencereleri gerçek masaüstünde deneyen bir doğrulama modu var.",
        en: "I split each world's behaviour into a seeded, fixed-step deterministic simulation core that never touches the DOM or the wall clock; its state exports and restores exactly, so switching worlds and coming back resumes the scene where it left off. In the siege, harbor and railway the backdrop is a local PNG, while soldiers, towers, boats and trains are pixel art I generate in code and pack into one atlas at setup, so each frame takes only two WebGL draw calls. The worlds are the same web pages on both systems; I wrote the windows, menus, settings and energy handling in C# and WinForms on Windows and in Swift and AppKit on the Mac. On Windows the scene sits in the layer right below the desktop icons. Both apps pause covered displays and slow idle ones. Eight Node test suites cover determinism, checkpoint continuity, bounds and click interactions, and the Windows app has a verification mode that tries all four worlds and every window on the real desktop.",
      },
      keyFeatures: {
        tr: [
          "Açılış Hub'ı: dört dünyadan biri seçiliyor ve yalnızca o çalışıyor; her dünyanın ışık, hava ve tempo ayarları ayrı saklanıyor",
          "Koi Havuzu: 12 eklemli omurgayla süzülen koi'ler, günler içinde büyüyen yavrular, Alt (Mac'te ⌥) + tık ile yem ve yeri/saati hatırlayan balıklar; 10 tema, yağmur, sakura, sonbahar ve kar",
          "Orta Çağ Kuşatması: üç koldan ilerleyen ordu, kuşatma kuleleri ve mancınık salvoları; kampa, mancınığa, kuleye ve surlara tıklayınca takviye, salvo, hücum ve ok yağmuru, çift tıkla süvari hücumu",
          "Balıkçı Limanı: gerçek saate göre yükselip çekilen gelgit, akşam yanan fener, martılar ve kasabalılar; suya tıklayınca tekne limana giriyor, gökyüzüne tıklayınca havai fişek atılıyor, fenere tıklayınca sis çöküyor",
          "Minyatür Demiryolu: tünellerden geçen buharlı yolcu ve yük trenleri, bariyerli hemzemin geçit ve dağ hattında bir raybüs; istasyona tıklayınca tren geliyor, çayıra tıklayınca koyunlar oraya yürüyor",
          "Kuşatma, liman ve demiryolunda 7'şer ışık ve hava görünümü; ekran başına açma/kapama, 5 performans modu, ekran koruyucu, foto/GIF kaydı, 12 dil ve sistem tepsisinden ya da menü çubuğundan kontrol",
        ],
        en: [
          "Launch Hub: pick one of four worlds and only that world runs; each keeps its own light, weather and pace settings",
          "Koi Pond: koi gliding on a 12-joint spine, babies that grow up over days, Alt (⌥ on a Mac) + click to feed and fish that remember where and when; 10 themes, rain, sakura, autumn leaves and snow",
          "Medieval Siege: an army advancing in three columns, siege towers and trebuchet salvos; click the camp, trebuchets, towers or walls for reinforcements, salvos, assaults and arrow volleys, double-click for a cavalry charge",
          "Fishing Harbor: a tide that rises and falls with the real clock, a lighthouse that lights up at dusk, gulls and townsfolk; click the water to bring a boat in, the sky for fireworks, the lighthouse for fog",
          "Miniature Railway: steam passenger and goods trains running through tunnels, a level crossing with barriers and a railbus on the mountain branch; click the station to call a train, the meadow to send the sheep over",
          "7 light and weather looks each for the siege, harbor and railway; per-display on/off, 5 performance modes, screen saver, photo/GIF capture, 12 languages and controls in the system tray or menu bar",
        ],
      },
      metrics: [
        { label: { tr: "Dünya", en: "Worlds" }, value: "4" },
        { label: { tr: "Platform", en: "Platforms" }, value: "Windows, macOS" },
        { label: { tr: "Koi havuzu GPU payı, Mac'te tek ekran", en: "Koi pond GPU share, one display on a Mac" }, value: { tr: "≈ %6", en: "≈ 6%" } },
        { label: { tr: "Ağ isteği", en: "Network requests" }, value: { tr: "Yok", en: "None" } },
      ],
    },
  },
  {
    id: "nodoomscroll",
    title: "NoDoomScroll",
    year: "2026",
    category: {
      tr: "Android uygulaması",
      en: "Android app",
    },
    role: {
      tr: "Kişisel proje",
      en: "Personal project",
    },
    tagline: {
      tr: "Shorts, Reels ya da TikTok akışı açıldığı anda sizi geri çeviren Android uygulaması. Normal videolara ve mesajlara dokunmuyor.",
      en: "An Android app that turns you back the moment a Shorts, Reels or TikTok feed opens. Regular videos and messages stay untouched.",
    },
    description: {
      tr: "Kotlin ve Jetpack Compose ile yazdığım hafif bir anti-doomscroll uygulaması: sosyal medyayı tamamen yasaklamak yerine yalnızca kısa video akışına girildiği anda geri ya da ana ekrana yönlendirerek sürtünme yaratıyor. Normal videolar, ana akışlar ve DM'ler açık kalıyor; ağ izni yok, veri toplamıyor.",
      en: "A lightweight anti-doomscroll app I wrote in Kotlin and Jetpack Compose. Instead of banning social media outright, it adds friction only when a short-video feed opens, sending you back or home, while regular videos, home feeds and DMs stay untouched. No network permission, no data collection.",
    },
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "Accessibility Service API",
      "Coroutines",
      "JUnit",
      "GitHub Actions",
      "Firebase App Distribution",
    ],
    githubUrl: "https://github.com/Kaandnz/NoDoomScroll",
    hue: 232,
    caseStudy: {
      overview: {
        tr: "Kısa video platformlarının farkında olmadan saatler tüketen sonsuz kaydırma akışlarına karşı, uygulamaların kendisini engellemeden yalnızca bağımlılık yaratan akışı hedefleyen bir dijital sağlık aracı.",
        en: "A digital-wellbeing tool that targets only the addictive short-video feed inside social apps, rather than blocking the apps themselves.",
      },
      challenge: {
        tr: "Her platformun Shorts/Reels oynatıcısını, uygulamalar güncellendikçe değişen erişilebilirlik ağacından güvenilir biçimde ayırt etmek; özellikle Facebook'ta ana akıştaki Reels raflarını ve normal gönderileri yanlışlıkla engellememek ve arka arkaya tetiklenen geri atma döngülerini önlemek.",
        en: "Reliably telling each platform's Shorts/Reels player apart in an accessibility tree that shifts with every app update (especially on Facebook, without hitting home-feed Reels shelves or normal posts) and preventing repeated back-navigation loops.",
      },
      solution: {
        tr: "Android'den tamamen bağımsız, saf Kotlin bir kural ve analiz motoru (DoomScrollRuleEngine, FacebookAccessibilityAnalyzer) yazdım; motor view ID, Activity sınıfı, seçili sekme, dikey aksiyon çubuğu geometrisi ve tam ekran oynatıcı etiketlerinden gelen sinyalleri birleştiriyor. Döngüleri platform bazlı 1200 ms'lik bir CooldownGate ile engelledim; kaydırma freni, ek izin gerektirmeyen bir erişilebilirlik overlay'iyle mola ekranı gösteriyor. Motoru JVM birim testleriyle doğruladım.",
        en: "I wrote a pure-Kotlin rule and analysis engine (DoomScrollRuleEngine, FacebookAccessibilityAnalyzer) with no Android dependencies that fuses signals from view IDs, Activity classes, selected tabs, vertical action-bar geometry and full-screen player labels. A per-platform 1200 ms CooldownGate stops loops, and the scroll brake shows a break screen through an accessibility overlay that needs no extra permission. I verified the engine with JVM unit tests.",
      },
      keyFeatures: {
        tr: [
          "5 platformda kısa video engelleme: YouTube Shorts, Instagram Reels, TikTok, Facebook Reels ve X Shorts",
          "Sıkı / Dengeli / Esnek eşikli Sonsuz Kaydırma Freni ve 5 saniyelik nefes molası ekranı",
          "Cihaz içinde tutulan, gece yarısı otomatik sıfırlanan günlük koruma özeti",
          "Gizlilik odaklı tasarım: yalnızca hedef paketleri dinler, ağ izni ve veri toplama yok; Logcat kalibrasyon modu",
        ],
        en: [
          "Short-video blocking across 5 platforms: YouTube Shorts, Instagram Reels, TikTok, Facebook Reels and X Shorts",
          "Infinite-scroll brake with Strict / Balanced / Relaxed thresholds and a 5-second breathing break",
          "On-device daily protection summary that resets automatically at midnight",
          "Privacy-first: listens only to target packages, no network permission or data collection; Logcat calibration mode",
        ],
      },
      metrics: [
        { label: { tr: "Kapsanan platform", en: "Platforms covered" }, value: "5" },
        { label: { tr: "Döngü koruması", en: "Loop guard" }, value: { tr: "1200 ms bekleme", en: "1200 ms cooldown" } },
        { label: { tr: "Ağ izni", en: "Network permission" }, value: { tr: "Yok", en: "None" } },
      ],
    },
  },
  {
    id: "gecis-notlari",
    title: "Geçiş Notları",
    year: "2026",
    category: {
      tr: "Masaüstü, geliştirici aracı",
      en: "Desktop, developer tool",
    },
    role: {
      tr: "Kişisel proje",
      en: "Personal project",
    },
    tagline: {
      tr: "Canlıya çıkarken elle çalıştırılacak script ve ayarları birden fazla repodan toplayıp sıralı bir kontrol listesine çeviriyor.",
      en: "Gathers the scripts and settings that have to be run by hand on release day, across repos, into one ordered checklist.",
    },
    description: {
      tr: "Birden fazla repoda aynı anda çalışırken canlı geçiş günü elle çalıştırılacak scriptler kaybolmasın diye .NET 10 ve React ile yazdığım masaüstü uygulaması. Notu kod yazarken saniyeler içinde düşüyorum; geçiş günü seçtiğim repoların bütün adımları aşama sırasıyla tek bir kontrol listesinde birleşiyor. Her şey cihazdaki tek bir SQLite dosyasında duruyor; Claude ve Gemini, yazdığım MCP sunucusu üzerinden scriptleri doğrudan uygulamaya kaydedebiliyor.",
      en: "A desktop app I wrote with .NET 10 and React so the scripts I run by hand on release day don't get lost across several repos. I log a step in seconds while coding; on release day, every step from the repos I pick merges into one checklist in phase order. Everything lives in a single local SQLite file, and Claude or Gemini can save scripts straight into the app through an MCP server I built.",
    },
    technologies: [
      ".NET 10",
      "C#",
      "ASP.NET Core Minimal API",
      "Photino.NET",
      "SQLite",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Monaco Editor",
      "MCP (Model Context Protocol)",
    ],
    githubUrl: "https://github.com/Kaandnz/DbDeploymentScriptTool",
    hue: 40,
    caseStudy: {
      overview: {
        tr: "Canlı geçiş anı için tasarladığım, genel amaçlı not uygulamalarının yerini alan kişisel bir araç: hangi repoda canlıya bekleyen ne var bir bakışta görünüyor, geçiş günü ise sakin, aşama sıralı bir kontrol listesi üzerinden ilerleniyor. Arayüz Türkçe; macOS ve Windows'ta çalışıyor.",
        en: "A personal tool I designed for the production release moment, replacing general-purpose notes: what's waiting for production in each repo is visible at a glance, and release day runs through a calm, phase-ordered checklist. The UI is in Turkish and it runs on macOS and Windows.",
      },
      challenge: {
        tr: "Canlı geçiş günü elle çalıştırılacak SQL scriptleri, Stored Procedure güncellemeleri, SQL Agent Job kurulumları, appsettings/env değişiklikleri ve cache/kuyruk adımları birden fazla repoya ve not uygulamasına dağılıyor; baskı altında bir adımı atlamak ya da yanlış veritabanında çalıştırmak kolaylaşıyor. Bunu bulut ya da ek servis gerektirmeyen, Electron ağırlığı taşımayan bir masaüstü uygulamasıyla çözmek istedim.",
        en: "On release day, the SQL scripts, stored procedure updates, SQL Agent jobs, appsettings/env changes and cache/queue steps that must be run by hand end up scattered across repos and notes, and under pressure it's easy to skip one or run it against the wrong database. I wanted to solve this with a desktop app that needs no cloud or extra services and carries no Electron weight.",
      },
      solution: {
        tr: "Tek bir .NET 10 süreci içinde gömülü ASP.NET Core Minimal API'yi, yerel SQLite'ı (WAL) ve işletim sisteminin kendi WebView'ını (Photino.NET: macOS'ta WKWebView, Windows'ta WebView2) çalıştırdım; React 19 arayüzü bu API ile 127.0.0.1 üzerinden konuşuyor. Scriptler production'da otomatik çalışmıyor, yalnızca tek tıkla kopyalanıyor. Stored Procedure güncellemelerinde canlıdaki eski sürümü yedek olarak saklayıp yeni sürümle Monaco Diff Editor'da yan yana karşılaştırıyorum. Ayrı bir MCP sunucusu (stdio / JSON-RPC 2.0) aynı SQLite dosyasına yazıyor; böylece başka bir repoda AI ile SP yazarken \"geçiş notlarına ekle\" demek yetiyor. Uygulamayı macOS'ta .app, Windows'ta tek dosya .exe olarak paketliyorum.",
        en: "I run an embedded ASP.NET Core Minimal API, a local SQLite database (WAL) and the OS's own WebView (Photino.NET: WKWebView on macOS, WebView2 on Windows) inside a single .NET 10 process; the React 19 UI talks to that API over 127.0.0.1. Scripts never run against production automatically; they are only copied with one click. For stored procedure updates I keep the live version as a backup and compare it side by side with the new one in the Monaco diff editor. A separate MCP server (stdio / JSON-RPC 2.0) writes to the same SQLite file, so while writing a stored procedure with an AI assistant in another repo, asking it to add the script to the release notes is enough. The app ships as a .app on macOS and a single-file .exe on Windows.",
      },
      keyFeatures: {
        tr: [
          "Repo başına bekleyen iş sayısı, hedef veritabanı etiketi (MSSQL, PostgreSQL, Redis…) ve riskli adım uyarısı; ⌘N ile saniyeler içinde not ekleme",
          "SQL, SP, SQL Job, CLI, Config ve manuel adım türleri; PRE → DEPLOY → POST aşamaları ve sürükle-bırakla kilitlenen çalışma sırası",
          "Çevrimdışı Monaco editör: T-SQL ve PostgreSQL renklendirme, otomatik tamamlama, tek tık formatlama ve eski SP yedeğiyle yan yana Diff",
          "Çoklu repo seçilen Canlı Geçiş Modu, Bekliyor → Stage OK → Canlı OK onay akışı, Markdown rapor ve geçiş geçmişi; Claude ve Gemini için MCP sunucusu ve Skill",
        ],
        en: [
          "Pending count per repo, target database tags (MSSQL, PostgreSQL, Redis…) and risky-step warnings; add a note in seconds with ⌘N",
          "SQL, stored procedure, SQL Agent job, CLI, config and manual step types, ordered by PRE → DEPLOY → POST phases and locked with drag and drop",
          "Offline Monaco editor with T-SQL and PostgreSQL highlighting, autocomplete, one-click formatting and a side-by-side diff against the old SP backup",
          "Multi-repo Release Mode, a Pending → Stage OK → Live OK confirmation flow, Markdown reports and release history; an MCP server and Skill for Claude and Gemini",
        ],
      },
      metrics: [
        { label: { tr: "Mimari", en: "Architecture" }, value: { tr: ".NET 10, tek süreç", en: ".NET 10, single process" } },
        { label: { tr: "Depolama", en: "Storage" }, value: { tr: "Yerel SQLite", en: "Local SQLite" } },
        { label: { tr: "Yapay zekâ", en: "AI" }, value: { tr: "MCP sunucusu, 7 araç", en: "MCP server, 7 tools" } },
        { label: { tr: "Platform", en: "Platforms" }, value: "macOS, Windows" },
      ],
    },
  },
  {
    id: "sql-formatter",
    title: "SQL List Formatter",
    year: "2025",
    category: {
      tr: "macOS, geliştirici aracı",
      en: "macOS, developer tool",
    },
    role: {
      tr: "Kişisel proje",
      en: "Personal project",
    },
    tagline: {
      tr: "Excel'den ya da panodan gelen listeyi tek tıkla SQL IN (...) bloğuna çeviren küçük bir macOS aracı.",
      en: "A small macOS tool that turns a list from Excel or the clipboard into a SQL IN (...) block in one click.",
    },
    description: {
      tr: "Ham pano verilerini, Excel sütunlarını ve log listelerini anında temiz, tek tırnaklı ve toplu SQL IN (...) bloklarına dönüştürmek için yazdığım pratik bir macOS masaüstü aracı.",
      en: "A macOS desktop utility I wrote to convert raw clipboard data, Excel columns, and unformatted log lines into sanitized, quoted SQL IN (...) query clauses with custom delimiters and batch splitting.",
    },
    technologies: ["Python", "CustomTkinter", "Tkinter", "PyInstaller", "macOS (Apple Silicon)", "SQL", "unittest"],
    githubUrl: "https://github.com/Kaandnz/Sql-List-Formatter",
    hue: 255,
    caseStudy: {
      overview: {
        tr: "Excel'den gelen yüzlerce ID'yi elle tırnaklayıp virgülle ayırma işini ortadan kaldırıyor. Listeyi yapıştırıyorsunuz, sorguya hazır hali çıkıyor.",
        en: "It takes over the job of quoting and comma-separating hundreds of IDs from Excel by hand. Paste the list and it comes out ready for the query.",
      },
      challenge: {
        tr: "10.000 satırı aşan listelerde belleği şişirmeden tırnakları, boşlukları ve tekrarları temizlemek.",
        en: "Cleaning up quotes, whitespace and duplicates in lists of 10,000+ rows without memory spikes.",
      },
      solution: {
        tr: "Python ve CustomTkinter ile bir macOS masaüstü aracı yazdım; listeyi temizliyor, tekrarları atıyor, tırnak içine alıyor, 1000'lik parçalara bölüyor ve sonucu tek tıkla panoya kopyalıyor.",
        en: "I wrote a Python and CustomTkinter macOS desktop app that cleans the list, removes duplicates, adds quotes, splits it into 1000-item batches and copies the result to the clipboard in one click.",
      },
      keyFeatures: {
        tr: [
          "Tek tıkla tırnak içine alma ve virgülle ayırma",
          "SQL Server'ın 1000'lik IN sınırına göre otomatik bölme",
          "Boşlukları, tekrarları ve geçersiz karakterleri temizleme",
          "Sonucu tek tıkla panoya kopyalama",
        ],
        en: [
          "Quote wrapping and comma separation in one click",
          "Automatic splitting to fit SQL Server's 1000-item IN limit",
          "Whitespace, duplicate and invalid character cleanup",
          "One-click copy of the result",
        ],
      },
      metrics: [
        { label: { tr: "Teknoloji", en: "Stack" }, value: "Python, CustomTkinter" },
        { label: { tr: "Bölme", en: "Batching" }, value: { tr: "1000'lik parçalar", en: "1000-item chunks" } },
        { label: { tr: "Platform", en: "Platform" }, value: "macOS (Apple Silicon)" },
      ],
    },
  },
];

export const experienceData: ExperienceItem[] = [
  {
    id: "duzey",
    role: {
      tr: "Yazılım Geliştirici",
      en: "Software Developer",
    },
    company: "Düzey",
    period: {
      tr: "Haziran 2025 – bugün",
      en: "June 2025 – present",
    },
    location: {
      tr: "İstanbul, Türkiye",
      en: "Istanbul, Turkey",
    },
    achievements: {
      tr: [
        "Angular, Java Spring Boot ve PostgreSQL ile rota optimizasyonu, harita üzerinden planlama, araç ve sürücü yönetimi sunan web uygulamasını geliştirdim; SAP ve Panorama entegrasyonlarıyla dağıtım süreçlerinin yönetimini ve raporlanmasını sağladım.",
        "C# ve ASP.NET Core ile nopCommerce altyapısı üzerinde; sipariş, müşteri, fiyat ve indirim yönetimiyle SAP ve Panorama entegrasyonlarını kapsayan kurumsal B2B platformunun geliştirilmesinde aktif rol aldım.",
        "C# ve ASP.NET Core ile nopCommerce altyapısı üzerinde geliştirilen Düzey e-ticaret projesine katkı verdim; ödeme sistemlerini, Panorama entegrasyonunu ve iş ihtiyaçlarına özel e-ticaret modüllerini geliştirdim.",
        "Saha operasyonları için merkezi Onay Yönetim Sistemi RESTful API'lerini geliştirdim; eski iş mantığını ve nopCommerce çekirdek modüllerini refactor edip yavaş sorguları optimize ettim.",
      ],
      en: [
        "Developed a route optimization web app with map-based planning and vehicle and driver management using Angular, Java Spring Boot, and PostgreSQL, handling distribution management and reporting through SAP and Panorama integrations.",
        "Took an active role in building an enterprise B2B platform with C# and ASP.NET Core on nopCommerce, covering order, customer, pricing, and discount management with SAP and Panorama integrations.",
        "Contributed to Düzey's e-commerce platform built with C# and ASP.NET Core on nopCommerce, developing payment systems, Panorama integration, and custom e-commerce modules.",
        "Developed centralized Approval Management RESTful APIs for field operations; refactored legacy business logic and nopCommerce core modules and optimized slow queries.",
      ],
    },
    technologies: [
      ".NET Core",
      "C#",
      "ASP.NET Core",
      "Java Spring Boot",
      "Angular",
      "PostgreSQL",
      "nopCommerce",
      "MS SQL Server",
      "SAP",
      "Panorama",
      "RESTful APIs",
    ],
  },
  {
    id: "dr-turkuvaz",
    role: {
      tr: "Yazılım Geliştirme Stajyeri",
      en: "Software Development Intern",
    },
    company: "D&R (Turkuvaz Medya)",
    period: {
      tr: "Şubat – Mayıs 2025",
      en: "February – May 2025",
    },
    location: {
      tr: "İstanbul, Türkiye",
      en: "Istanbul, Turkey",
    },
    achievements: {
      tr: [
        "Entity Framework Core üzerinden SQL Server'dan MongoDB'ye veri senkronizasyonunu otomatikleştiren zamanlanmış Hangfire job'ları kurdum.",
        "GitHub'dan IIS sunucusuna dağıtımı otomatikleştiren Jenkins CI/CD iş akışları oluşturdum.",
        "Sistem loglarını indekslemek için ELK Stack'i (Elasticsearch, Logstash, Kibana) yapılandırdım ve hata takibi için Kibana panoları oluşturdum.",
        "Selenium ile otomatik web test senaryoları ve veri kazıma (web scraping) script'leri yazdım.",
      ],
      en: [
        "Automated SQL Server to MongoDB data synchronization via Entity Framework Core with scheduled Hangfire jobs.",
        "Set up Jenkins CI/CD workflows that automate deployment from GitHub to IIS Server.",
        "Configured ELK Stack (Elasticsearch, Logstash, Kibana) to index system logs and built Kibana dashboards for error tracking.",
        "Wrote automated web test scenarios and web scraping scripts with Selenium.",
      ],
    },
    technologies: ["Hangfire", ".NET Core", "MongoDB", "MS SQL Server", "Jenkins", "ELK Stack", "Selenium"],
  },
  {
    id: "mugla-it",
    role: {
      tr: "Bilgi İşlem Stajyeri",
      en: "IT Intern",
    },
    company: {
      tr: "Muğla Sıtkı Koçman Üniversitesi",
      en: "Muğla Sıtkı Koçman University",
    },
    period: {
      tr: "Temmuz – Ağustos 2023",
      en: "July – August 2023",
    },
    location: {
      tr: "Muğla, Türkiye",
      en: "Muğla, Turkey",
    },
    achievements: {
      tr: [
        "Ağ anahtarları, sunucu kabinleri ve kampüs içi veri bağlantılarının bakımına destek verdim.",
        "Laboratuvar bilgisayarlarında donanım ve yazılım bakımı yaptım.",
      ],
      en: [
        "Helped maintain network switches, server cabinets and campus data links.",
        "Carried out hardware and software maintenance on lab computers.",
      ],
    },
    technologies: ["Network Infrastructure", "Server Maintenance", "Troubleshooting", "Hardware Diagnostics"],
  },
];

export const educationData: EducationItem = {
  degree: {
    tr: "Bilişim Sistemleri Mühendisliği (Lisans)",
    en: "Information Systems Engineering (B.Sc.)",
  },
  school: {
    tr: "Muğla Sıtkı Koçman Üniversitesi",
    en: "Muğla Sıtkı Koçman University",
  },
  gpa: "3.13 / 4.0",
  details: {
    tr: "Yazılım mühendisliği, veritabanı sistemleri, ağ mimarisi ve algoritma analizi ağırlıklı.",
    en: "Focused on software engineering, database systems, network architecture and algorithm analysis.",
  },
};

export const skillsGrouped: Record<
  string,
  { title: LocalizedString; skills: LocalizedSkill[] }
> = {
  backend: {
    title: { tr: "Arka uç", en: "Back end" },
    skills: [
      ".NET Core",
      "C#",
      "ASP.NET Core",
      "Java Spring Boot",
      "Entity Framework Core",
      "RESTful APIs",
      { tr: "Mikroservisler", en: "Microservices" },
      "Rust (Axum, Tokio)",
      "Firebase Cloud Functions",
    ],
  },
  enterprise: {
    title: { tr: "Kurumsal sistemler", en: "Enterprise systems" },
    skills: [
      { tr: "SAP entegrasyonu", en: "SAP integration" },
      { tr: "Panorama entegrasyonu", en: "Panorama integration" },
      "nopCommerce",
      { tr: "Rota optimizasyonu", en: "Route optimization" },
      { tr: "B2B ve e-ticaret", en: "B2B and e-commerce" },
      { tr: "Ödeme sistemleri, POS", en: "Payment systems, POS" },
    ],
  },
  frontend: {
    title: { tr: "Ön yüz", en: "Front end" },
    skills: [
      "Angular",
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML5 / CSS3",
      "Vite",
      "Framer Motion",
      "PWA",
    ],
  },
  mobile: {
    title: { tr: "Mobil ve masaüstü", en: "Mobile and desktop" },
    skills: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "Android Accessibility Service",
      "Swift",
      "SwiftUI",
      "AppKit",
      "Tauri 2",
      "Capacitor",
    ],
  },
  realtime: {
    title: { tr: "Gerçek zamanlı web", en: "Real-time web" },
    skills: [
      "WebRTC (P2P Mesh)",
      "WebAssembly (WASM)",
      "Web Audio API / AudioWorklet",
      "Web Speech API",
      "WebGL",
      "Barcode Detection API",
    ],
  },
  database: {
    title: { tr: "Veritabanı ve arama", en: "Databases and search" },
    skills: [
      "PostgreSQL",
      "MS SQL Server",
      "MongoDB",
      "Elasticsearch",
      "SQLite",
      "Cloud Firestore",
      "Firebase Realtime Database",
      { tr: "Veritabanı optimizasyonu", en: "Database optimization" },
      { tr: "Sorgu optimizasyonu", en: "Query tuning" },
    ],
  },
  cloud: {
    title: { tr: "Bulut ve yapay zekâ", en: "Cloud and AI" },
    skills: [
      "Firebase (Auth, Hosting, App Check)",
      "Google Cloud Secret Manager",
      "Cloudflare TURN",
      "Gemini API",
      "Groq", "DeepSeek", "OpenRouter",
      { tr: "Yerel modeller (Ollama, Whisper)", en: "Local models (Ollama, Whisper)" },
    ],
  },
  devops: {
    title: { tr: "CI/CD ve izleme", en: "CI/CD and monitoring" },
    skills: [
      "Jenkins (CI/CD)",
      "GitHub Actions",
      "Docker",
      "ELK Stack (Elasticsearch, Logstash, Kibana)",
      "IIS Server",
      "Firebase App Distribution",
      "Gradle",
      "GitHub",
    ],
  },
  testing: {
    title: { tr: "Test ve mimari", en: "Testing and architecture" },
    skills: [
      "Selenium WebDriver",
      "NUnit",
      "Vitest",
      "Playwright",
      "JUnit",
      { tr: "Firebase kural testleri", en: "Firebase rules testing" },
      { tr: "Web kazıma", en: "Web scraping" },
      { tr: "SOLID prensipleri", en: "SOLID principles" },
      { tr: "OOP ve tasarım kalıpları", en: "OOP and design patterns" },
    ],
  },
  tools: {
    title: { tr: "Araçlar", en: "Tools" },
    skills: ["Agile / Scrum", "Visual Studio", "SSMS", "JIRA", "Postman", "Cursor", "GitHub Copilot"],
  },
};
