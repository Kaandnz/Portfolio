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
  accentColor: string;
  /** Omitted for internal company apps whose screens can't be shared. */
  image?: string;
  /** An internal company app: no screenshot or links; its row shows an "internal app" panel instead. */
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
  description: { tr: string; en: string };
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
  title: {
    tr: "Full Stack Geliştirici",
    en: "Full Stack Developer",
  },
  location: "Istanbul, Turkey",
  email: "konmdeniz@gmail.com",
  phone: "+90 532 389 5097",
  github: "https://github.com/Kaandnz",
  linkedin: "https://www.linkedin.com/in/ka%C4%9Fandeniz/",
  bio: {
    tr: "Java Spring Boot, .NET Core, C# ve modern web teknolojileriyle (Angular, React) kurumsal çözümler, B2B platformları, e-ticaret sistemleri ve rota optimizasyonu uygulamaları geliştiren Full Stack Geliştirici. SAP ve Panorama kurumsal entegrasyonları, nopCommerce e-ticaret mimarileri, PostgreSQL & SQL Server veritabanı optimizasyonları, test otomasyonu (Selenium) ve CI/CD süreçleri (Jenkins) konularında deneyim. Temiz kod, mikroservis mimarileri ve uçtan uca ürün teslimatına odaklanan mühendislik yaklaşımı.",
    en: "Full Stack Developer building enterprise solutions, B2B platforms, e-commerce systems, and route optimization applications with Java Spring Boot, .NET Core, C#, and modern web technologies (Angular, React). Experience with enterprise SAP and Panorama integrations, nopCommerce e-commerce, PostgreSQL & SQL Server database optimization, test automation (Selenium), and CI/CD (Jenkins). Focused on clean code, microservice architectures, and end-to-end product delivery.",
  },
};

export const projectsData: ProjectItem[] = [
  {
    id: "duzey-sfa-b2b",
    title: {
      tr: "Kurumsal B2B & E-Ticaret Altyapısı",
      en: "Enterprise B2B & E-Commerce Infrastructure",
    },
    year: "2025",
    category: {
      tr: "Kurumsal B2B & E-Ticaret / Backend",
      en: "Enterprise B2B & E-Commerce / Backend",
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
      tr: "Düzey'de C# ve ASP.NET Core ile nopCommerce altyapısı üzerinde çalıştığım iki sistem: sipariş, müşteri, fiyat ve indirim yönetimiyle SAP ve Panorama entegrasyonlarını kapsayan kurumsal B2B platformu ve ödeme sistemleri entegrasyonlu Düzey e-ticaret altyapısı.",
      en: "Enterprise B2B and e-commerce platforms I work on at Düzey, built on nopCommerce with C# and ASP.NET Core. They cover order processing, customer pricing, tiered discount rules, payment system integrations, and SAP/Panorama synchronization.",
    },
    technologies: [".NET Core", "C#", "ASP.NET Core", "nopCommerce", "MS SQL Server", "Payment Systems", "SAP", "Panorama", "RESTful APIs"],
    liveUrl: "https://www.duzeymarket.com/",
    accentColor: "#3b82f6",
    image: "/images/projects/duzey-market.webp",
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
          "C# ve ASP.NET Core nopCommerce üzerinde sipariş, müşteri, dinamik fiyat ve indirim yönetimi",
          "Düzey e-ticaret projesinde güvenli ödeme sistemleri, Panorama entegrasyonu ve iş ihtiyaçlarına özel modüller",
          "SAP ve Panorama kurumsal sistemleriyle çift yönlü sipariş ve stok senkronizasyonu",
          "Saha operasyonları için merkezi Onay Yönetim Sistemi RESTful API'leri",
        ],
        en: [
          "Order, customer tier, dynamic pricing, and discount rule management on nopCommerce",
          "Payment system integration, Panorama synchronization, and custom e-commerce modules",
          "Bidirectional order and inventory synchronization with SAP and Panorama",
          "Centralized Approval Management REST API suite automating field workflow approvals",
        ],
      },
      metrics: [
        { label: { tr: "Mimari", en: "Architecture" }, value: "nopCommerce .NET" },
        { label: { tr: "Entegrasyon", en: "Enterprise Sync" }, value: "SAP & Panorama" },
        { label: { tr: "Ödeme Altyapısı", en: "Payments" }, value: { tr: "Online Ödeme / POS", en: "Online Payments / POS" } },
      ],
    },
  },
  {
    id: "duzey-route-opt",
    title: {
      tr: "Kurumsal Filo & Rota Optimizasyonu Platformu",
      en: "Enterprise Fleet & Route Optimization Platform",
    },
    year: "2025",
    category: {
      tr: "Kurumsal Lojistik / Full Stack",
      en: "Enterprise Logistics / Full Stack",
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
      tr: "Düzey'de Angular, Java Spring Boot ve PostgreSQL ile geliştirdiğim; rota optimizasyonu, harita üzerinden planlama, araç ve sürücü yönetimi sunan web uygulaması. SAP ve Panorama entegrasyonlarıyla dağıtım süreçlerinin yönetimini ve raporlanmasını sağlıyor.",
      en: "An enterprise fleet logistics and route optimization web application I develop at Düzey with Angular, Java Spring Boot, and PostgreSQL. It offers route optimization, map-based planning, and vehicle and driver management, with distribution management and reporting through SAP and Panorama integrations.",
    },
    technologies: ["Java Spring Boot", "Angular", "PostgreSQL", "SAP Integration", "Panorama", "RESTful APIs", "Docker"],
    liveUrl: "https://duzey.com.tr",
    liveLabel: { tr: "Düzey (şirket sitesi)", en: "Düzey (company site)" },
    accentColor: "#06b6d4",
    image: "/images/projects/route-opt.webp",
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
          "Harita üzerinden interaktif rota planlama, dinamik durak sıralaması ve rota optimizasyonu",
          "Kapsamlı araç filosu, sürücü yönetimi ve sevkiyat durum takibi",
          "SAP ve Panorama sistemleriyle çift yönlü veri entegrasyonu",
          "Dağıtım süreçlerinin uçtan uca yönetimi, rota sapmaları ve teslimat süreleri için operasyonel raporlama",
        ],
        en: [
          "Interactive map-based route planning, dynamic stop ordering, and route optimization",
          "Fleet management, driver assignment, and shipment status tracking",
          "Bidirectional data integration with SAP and Panorama systems",
          "End-to-end distribution management with operational reporting on route deviations and delivery times",
        ],
      },
      metrics: [
        { label: { tr: "Optimizasyon", en: "Route Engine" }, value: { tr: "Dinamik Rota", en: "Dynamic Routing" } },
        { label: { tr: "Entegrasyon", en: "ERP Connect" }, value: "SAP & Panorama" },
        { label: { tr: "Veritabanı", en: "Database" }, value: "PostgreSQL" },
      ],
    },
  },
  // Internal app: no screenshot or links on purpose; its row shows an "internal app" panel instead.
  // Kept light on what the app does: the point is that Kağan builds internal company apps.
  // Claims only his part (approval back end, some portal screens), checked against git history.
  {
    id: "duzey-iskonto-talep",
    title: {
      tr: "İskonto Talep: Kurum İçi Onay Portalı",
      en: "İskonto Talep: Internal Approval Portal",
    },
    year: "2025",
    internal: true,
    category: {
      tr: "Kurum İçi Uygulama / Full Stack",
      en: "Internal App / Full Stack",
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
    accentColor: "#8b5cf6",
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
        { label: { tr: "Kullanım", en: "Used by" }, value: { tr: "Kurum İçi", en: "Internal" } },
        { label: { tr: "Arka Uç", en: "Back End" }, value: ".NET 9" },
        { label: { tr: "Ön Yüz", en: "Front End" }, value: "Next.js 16" },
      ],
    },
  },
  // Own products render in this order (cards, filters, case-study paging): SquadVoice stays ahead of Rota.
  {
    id: "squadvoice",
    title: "SquadVoice: P2P Voice & Game Streaming Hub",
    year: "2026",
    category: {
      tr: "Gerçek Zamanlı İletişim / Çoklu Platform",
      en: "Real-Time Communication / Cross-Platform",
    },
    role: {
      tr: "Kişisel proje",
      en: "Personal project",
    },
    tagline: {
      tr: "Arkadaş grupları için sunucusuz, P2P WebRTC tabanlı sesli sohbet, 1080p60 oyun yayını ve yazılı sohbet",
      en: "Serverless P2P WebRTC voice chat, 1080p60 game streaming and text chat for friend groups",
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
    accentColor: "#6366f1",
    image: "/images/projects/squadvoice.webp",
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
        tr: "Perfect negotiation, otomatik ICE restart ve geri çekilmeli yeniden teklifle kendini onaran bir WebRTC mesh kurdum; SDP'yi Opus için (FEC, DTX, stereo) ayarladım. RNNoise, GTCRN ve DeepFilterNet 3 gürültü engellemeyi WASM olarak AudioWorklet içinde çalıştırıyorum. Masaüstünde Tauri global kısayollarını, Android'de yerel Java Foreground ve MediaProjection servislerini, mobil veride Cloudflare TURN yedeğini devreye aldım.",
        en: "I built a self-healing WebRTC mesh with perfect negotiation, automatic ICE restarts and back-off re-offers, and tuned the SDP for Opus (FEC, DTX, stereo). RNNoise, GTCRN and DeepFilterNet 3 noise suppression run as WASM inside AudioWorklets. On desktop I wired up Tauri global shortcuts; on Android, native Java Foreground and MediaProjection services; and for mobile data, a Cloudflare TURN fallback.",
      },
      keyFeatures: {
        tr: [
          "P2P WebRTC mesh: oda başına 10 kişi, kişi başı ping / paket kaybı / jitter grafiği ve P2P–TURN bağlantı göstergesi",
          "5 modlu gürültü azaltma (RNNoise, GTCRN, DeepFilterNet 3), otomatik gürültü kapısı ve %0–%200 kişisel ses seviyesi",
          "720p30 – 1080p60 ekran ve oyun yayını, sistem sesi paylaşımı, 1×–4× yakınlaştırma ve soundboard",
          "Markdown sohbet, DM, tepkiler ve okundu bilgisi; Web, Windows, macOS, Android ve iOS (PWA) desteği",
        ],
        en: [
          "P2P WebRTC mesh for 10 per room, with per-peer ping / loss / jitter graphs and a P2P vs. TURN indicator",
          "5-mode noise suppression (RNNoise, GTCRN, DeepFilterNet 3), adaptive noise gate and 0–200% per-user volume",
          "720p30 – 1080p60 screen and game streaming with system audio, 1×–4× zoom and a shared soundboard",
          "Markdown chat, DMs, reactions and read receipts across Web, Windows, macOS, Android and iOS (PWA)",
        ],
      },
      metrics: [
        { label: { tr: "Medya Mimarisi", en: "Media Topology" }, value: "P2P WebRTC" },
        { label: { tr: "Yayın Kalitesi", en: "Stream Quality" }, value: "1080p60" },
        { label: { tr: "Platform", en: "Platforms" }, value: { tr: "5 Platform", en: "5 Platforms" } },
        { label: { tr: "Altyapı Maliyeti", en: "Infra Cost" }, value: { tr: "0 ₺", en: "$0" } },
      ],
    },
  },
  {
    id: "dailyrota",
    title: {
      tr: "Rota · DailyTracker: Kişisel Yaşam & Finans Yönetim Merkezi",
      en: "Rota · DailyTracker: Personal Life & Finance Hub",
    },
    year: "2026",
    category: {
      tr: "Mobil Web / Kişisel Yaşam & Finans",
      en: "Mobile Web / Personal Life & Finance Hub",
    },
    role: {
      tr: "Kişisel proje",
      en: "Personal project",
    },
    tagline: {
      tr: "Türkçe Sesli & Yazılı Asistanlı, Çoklu Yapay Zeka Fallback Zincirli ve Bulut Kasalı Yaşam Yönetim Merkezi",
      en: "Voice & NLP-Powered Mobile-First Personal Life Hub with Multi-Model AI Fallback & Cloud Secret Vault",
    },
    description: {
      tr: "Finans, bütçe, günlük görevler, alışveriş, ev stokları, hedefler ve araç bakımını tek ekranda toplayan, hibrit yapay zekâ (Gemini, Groq, Ollama) destekli bir kişisel yönetim merkezi geliştirdim. Türkçe sesli ve yazılı serbest komutları işlem önizlemesi ve atomik onayla hayata geçiriyor.",
      en: "An all-in-one personal hub I built for finance, tasks, groceries, pantry inventory, habits, and vehicle maintenance, driven by conversational Turkish voice/text commands, transactional action previews, offline rules, and resilient multi-model AI fallback.",
    },
    technologies: [
      "React 19",
      "TypeScript",
      "Firebase (Firestore & Auth)",
      "Cloud Functions & Secret Manager",
      "Gemini 3.5 Flash",
      "Multi-LLM Fallback (Groq, DeepSeek)",
      "Web Speech API",
      "PWA",
      "Tailwind CSS",
    ],
    liveUrl: "https://dailyrota.web.app",
    githubUrl: "https://github.com/Kaandnz/DailyRota",
    accentColor: "#f97316",
    image: "/images/projects/dailyrota.webp",
    caseStudy: {
      overview: {
        tr: "Kullanıcıların farklı uygulamalara dağılan bütçe, görev, alışveriş ve takvim verilerini tek merkezde birleştiren; 'Marketten süt ve deterjan aldım 350 TL tuttu' veya bileşik finansal durum gibi serbest komutları işlem önizlemesi ve atomik onay ile anında sisteme işleyen, tam veri bağımsızlığı sunan hepsi-bir-arada kişisel yaşam yönetim merkezi.",
        en: "A single personal hub that replaces separate finance, task, grocery, and calendar apps. It turns free-form voice and text commands into previewed, atomically confirmed actions, and your data stays yours with full JSON backup and calendar export.",
      },
      challenge: {
        tr: "Kullanıcıyı tek bir yapay zeka sağlayıcısına veya sürekli internete bağımlı kılmadan Türkçe serbest niyetleri sıfır maliyetle yerel kurallarla çözmek; karmaşık sorgularda ise Gemini 3.5 Flash, Groq ve yerel Ollama/Whisper modelleri arasında 429 kota hatasına karşı kesintisiz fallback ve Google Cloud Secret Manager ile istemci tarafında sızdırılamaz API anahtarı güvenliği sağlamak.",
        en: "Resolving free-form Turkish intents with zero-cost local rules, without tying the user to a single AI provider or a constant connection; for complex queries, falling back between Gemini 3.5 Flash, Groq and local Ollama/Whisper models when a 429 quota error hits, and keeping API keys off the client with Google Cloud Secret Manager.",
      },
      solution: {
        tr: "İstemci tarafında Rota Komut Motoru'nu (çevrimdışı NLP) geliştirdim; bulutta Firebase Secret Manager ve Cloud Functions destekli çoklu model fallback zincirini (Gemini 3.5 Flash, Groq, OpenRouter) kurdum. İşlemler için önizleme/atomik onay mekanizmasını, 100 adımlık anında geri alma (undo) altyapısını ve Firebase App Check güvenliğini ekledim; hepsini 114 otomatik test kapsıyor.",
        en: "I built the client-side Rota Command Engine (offline NLP) plus a cloud multi-model fallback chain (Gemini 3.5 Flash, Groq, OpenRouter) on Firebase Secret Manager and Cloud Functions, then added action previews with atomic confirmation, 100-step undo and Firebase App Check, all covered by 114 automated tests.",
      },
      keyFeatures: {
        tr: [
          "Rota Komut Motoru & Hibrit AI: Çevrimdışı Türkçe kural motoru, Gemini 3.5 Flash ve çoklu model (Groq, DeepSeek, Ollama) akıllı fallback mimarisi",
          "İşlem Önizleme & Atomik Onay: Bileşik harcama, stok ve takvim komutlarını tek seferde ayrıştırıp önizleyen ve 100 adımlık geri alma (Undo) sunan güvenli işlem akışı",
          "Hepsi-Bir-Arada Hayat Dashboard'u: Finans & bütçe durumu, yaklaşan faturalar, kiler/market ihtiyaçları, alışkanlıklar ve araç bakım telemetrisi",
          "Kişisel Veri Bağımsızlığı & Bulut Kasası: Firebase Secret Manager ile API kasası, App Check (reCAPTCHA Enterprise), tam JSON yedekleme ve ICS takvim senkronizasyonu",
        ],
        en: [
          "Rota Engine & Hybrid AI: Zero-cost offline Turkish NLP, Gemini 3.5 Flash, and multi-model fallback (Groq, DeepSeek, Ollama) with smart retry",
          "Action Preview & Atomic Undo: Pre-flight validation for complex multi-intent commands, atomic execution, and 100-level instant rollback",
          "Unified Life Dashboard: budget status, upcoming bills, pantry inventory, habit tracking, and vehicle maintenance in one view",
          "Your Data Stays Yours & Cloud Vault: API protection via Google Cloud Secret Manager, Firebase App Check, full JSON backup/restore, and ICS calendar sync",
        ],
      },
      metrics: [
        { label: { tr: "Model Mimarisi", en: "AI Architecture" }, value: { tr: "Hibrit / 5+ LLM", en: "Hybrid / 5+ LLMs" } },
        { label: { tr: "Geri Alma / Güvenlik", en: "Rollback & Safety" }, value: { tr: "100 İşlem (Undo)", en: "100-Step Undo" } },
        { label: { tr: "Otomasyon Testi", en: "Automated Tests" }, value: "114/114" },
      ],
    },
  },
  {
    id: "sql-game",
    title: "SQL Quest: Data Detective",
    year: "2025",
    category: {
      tr: "İnteraktif Web / Eğitici Oyun",
      en: "Interactive Web / EdTech Game",
    },
    role: {
      tr: "Kişisel proje",
      en: "Personal project",
    },
    tagline: {
      tr: "İnteraktif Adli Bilişim & Oyunlaştırılmış SQL Eğitim Platformu",
      en: "Interactive Gamified SQL & Forensic Database Learning Platform",
    },
    description: {
      tr: "SQL'i gerçekçi kurumsal vaka dosyaları ve adli soruşturmalar üzerinden öğreten, tarayıcıda WebAssembly (WASM) ile çalışan interaktif bir oyun geliştirdim: oyuncu SELECT'ten Window Functions ve Recursive CTE'lere kadar sorgular yazarak ilerliyor.",
      en: "A browser-based investigative forensics game I built on WebAssembly (WASM). Players solve corporate forensic dossiers by executing queries ranging from foundational SELECT to advanced Window Functions and Recursive CTEs.",
    },
    technologies: ["React", "TypeScript", "SQL (WASM)", "Tailwind CSS", "Firebase", "Web Audio API"],
    liveUrl: "https://learn-sql-game.web.app/",
    githubUrl: "https://github.com/Kaandnz/SQL-Game",
    accentColor: "#f59e0b",
    image: "/images/projects/sql-game.webp",
    caseStudy: {
      overview: {
        tr: "SQL'i adli vaka senaryoları üzerinden pratik ederek öğreten, yazılımcılar ve veri analistleri için bir tarayıcı oyunu.",
        en: "A browser game for developers and analysts that teaches SQL through practice on forensic case files, built around realistic fictional cyber crime and financial auditing scenarios.",
      },
      challenge: {
        tr: "Herhangi bir backend sunucusuna bağımlı olmadan SQL sorgu motorunu tarayıcı içinde (WASM) güvenli biçimde çalıştırmak ve arayüzü akıcı tutmak.",
        en: "Running the whole SQL query engine safely inside the browser (WASM), with no backend server, while keeping the interface smooth.",
      },
      solution: {
        tr: "WebAssembly tabanlı bir SQLite motoru entegre ettim ve sorgu çalıştırmayı Web Worker ile ana iş parçacığından ayırdım; böylece cevaplar arayüz kilitlenmeden anında doğrulanıyor.",
        en: "I integrated a WebAssembly SQLite engine and moved query execution off the main thread into a Web Worker, so answers are checked instantly without freezing the UI.",
      },
      keyFeatures: {
        tr: [
          "WASM tabanlı sıfır sunucu maliyetli yerel sorgu çalıştırma",
          "Adli vaka dosyaları: Kara para aklama, sahte siparişler, vergi kaçırma",
          "Kapsamlı beceri ağacı (Skill Tree) ve seviye ilerleme sistemi",
          "Özel retro terminal arayüzü ve interaktif ses efektleri",
        ],
        en: [
          "Local WASM query execution with no server cost",
          "Forensic case files: money laundering, fake orders, tax evasion",
          "Skill tree and level progression system",
          "Custom retro terminal UI with interactive sound effects",
        ],
      },
      metrics: [
        { label: { tr: "Sorgu Motoru", en: "Query Engine" }, value: { tr: "SQLite (WASM) · Web Worker", en: "SQLite (WASM) · Web Worker" } },
        { label: { tr: "Adli Vaka Dosyaları", en: "Forensic Cases" }, value: { tr: "30+ Vaka", en: "30+ Cases" } },
        { label: { tr: "Mimari", en: "Architecture" }, value: { tr: "Tarayıcıda, Sunucusuz", en: "In-Browser, No Backend" } },
      ],
    },
  },
  {
    id: "elementa",
    title: "Elementa: Periodic Laboratory",
    year: "2025",
    category: {
      tr: "İnteraktif Web / Bilimsel Laboratuvar",
      en: "Interactive Web / Scientific Lab",
    },
    role: {
      tr: "Kişisel proje",
      en: "Personal project",
    },
    tagline: {
      tr: "118 Element İçin Kuantum Orbitalleri, Termodinamik Faz Simülasyonu ve Isı Haritası",
      en: "Quantum Orbitals, Thermodynamic Phase Simulation & Heatmaps for All 118 Elements",
    },
    description: {
      tr: "118 IUPAC kimyasal elementinin tamamını kuantum elektron dizilimleri, 0 K – 6000 K termodinamik faz simülasyonları, periyodik eğilim ısı haritaları ve çoklu element karşılaştırma matrisiyle sunan etkileşimli bir periyodik tablo geliştirdim.",
      en: "An interactive periodic table I built that presents all 118 IUPAC chemical elements with quantum electron configurations, 0 K – 6000 K thermodynamic phase simulations, periodic trend heatmaps, and side-by-side element comparison matrices.",
    },
    technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Firebase", "Web Audio API"],
    liveUrl: "https://periodictableviewer.web.app",
    githubUrl: "https://github.com/Kaandnz/PeriodicTable",
    accentColor: "#06b6d4",
    image: "/images/projects/elementa.webp",
    caseStudy: {
      overview: {
        tr: "Statik periyodik tabloyu modern reaktif web mimarisiyle etkileşimli bir dijital laboratuvara çevirdim: araştırmacılar, kimyagerler ve öğrenciler 118 elementin mikroskobik kuantum özelliklerinden makroskopik termodinamik faz dönüşümlerine kadar tüm verilerini anlık simülasyonlarla inceleyebiliyor.",
        en: "I turned a static periodic table into an interactive digital lab where students and researchers can explore every element's data, from quantum electron shells to thermodynamic phase changes, through live simulations.",
      },
      challenge: {
        tr: "118 elemente ait 18+ fiziksel/kimyasal parametreyi, 0 K'den 6000 K'ye kadar sürekli sıcaklık değişiminde katı/sıvı/gaz faz dönüşümlerini ve Hund kuralına uygun kuantum orbital spin dağılımlarını istemci tarafında akıcı biçimde hesaplayıp görselleştirmek.",
        en: "Calculating and visualizing 18+ physical and chemical parameters for 118 elements, solid/liquid/gas phase changes across a continuous 0 K – 6000 K range, and Hund's-rule orbital spin distributions smoothly on the client side.",
      },
      solution: {
        tr: "Next.js 15 ve React 19 ile reaktif bir durum mimarisi kurguladım. Kuantum elektron dizilimi ve termodinamik faz motorunu saf TypeScript algoritmalarıyla yazdım; uygulamayı ısı haritası filtreleri ve karşılaştırma matrisleriyle birlikte statik site olarak Firebase Hosting'de yayınladım.",
        en: "I built a reactive state architecture with Next.js 15 and React 19 and wrote the electron configuration and thermodynamic phase engines in plain TypeScript. The app, with its heatmap filters and comparison matrices, ships as a static site on Firebase Hosting.",
      },
      keyFeatures: {
        tr: [
          "118 IUPAC elementi, 10 kimyasal kategori ve s/p/d/f kuantum blok ayrımı",
          "0 K – 6000 K gerçek zamanlı termodinamik faz dönüşüm simülasyonu ve telemetri sayaçları",
          "Pauling elektronegatifliği, iyonlaşma enerjisi ve atomik yarıçap için periyodik trend ısı haritası",
          "4 elemente kadar diferansiyel kuantum ve fiziksel özellik karşılaştırma matrisi",
        ],
        en: [
          "Complete 118 IUPAC elements with 10 chemical categories and s/p/d/f quantum block separation",
          "Real-time thermodynamic phase simulation (0 K – 6000 K) with dynamic phase percentage telemetry",
          "Empirical periodic trends heatmap for electronegativity, ionization energy, and atomic radius",
          "Side-by-side differential quantum and thermodynamic comparison matrix for up to 4 elements",
        ],
      },
      metrics: [
        { label: { tr: "Element Sayısı", en: "IUPAC Elements" }, value: "118" },
        { label: { tr: "Faz Simülasyonu", en: "Phase Range" }, value: "0K - 6000K" },
        { label: { tr: "Karşılaştırma", en: "Comparison" }, value: { tr: "4 Elemente Kadar", en: "Up to 4 Elements" } },
        { label: { tr: "Mimari", en: "Architecture" }, value: { tr: "Statik · Firebase Hosting", en: "Static · Firebase Hosting" } },
      ],
    },
  },
  {
    id: "dnz-market",
    title: "DNZ Market: Barcode Pricing & Stock PWA",
    year: "2026",
    category: {
      tr: "Mobil PWA / Perakende",
      en: "Mobile PWA / Retail",
    },
    role: {
      tr: "Kişisel proje",
      en: "Personal project",
    },
    tagline: {
      tr: "Telefon kamerasıyla barkod okutup anında fiyat gösteren, fiyat değiştiren ve satış yapan, çevrimdışı çalışan bakkal uygulaması",
      en: "An offline-first grocery PWA that scans barcodes with the phone camera to check, change and sell at the right price",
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
    accentColor: "#10b981",
    image: "/images/projects/dnz-market.webp",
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
        { label: { tr: "Barkod Motoru", en: "Scanner" }, value: { tr: "Yerel + ZXing WASM", en: "Native + ZXing WASM" } },
        { label: { tr: "Bağlantı", en: "Connectivity" }, value: { tr: "Çevrimdışı Öncelikli", en: "Offline-First" } },
        { label: { tr: "Para Hassasiyeti", en: "Money Precision" }, value: { tr: "Kuruş (Tam Sayı)", en: "Integer Kuruş" } },
      ],
    },
  },
  {
    id: "koi-theme",
    title: "WP Hub: Live Wallpaper Worlds for macOS",
    year: "2026",
    category: {
      tr: "macOS Uygulaması / WebGL",
      en: "macOS App / WebGL",
    },
    role: {
      tr: "Kişisel proje",
      en: "Personal project",
    },
    tagline: {
      tr: "Mac masaüstünü dört ayrı dünyayla canlandıran duvar kâğıdı: koi göleti, ortaçağ kuşatması, balıkçı limanı ve minyatür demiryolu",
      en: "A live wallpaper that brings your Mac desktop to life with four worlds: a koi pond, a medieval siege, a fishing harbor and a model railway",
    },
    description: {
      tr: "Swift ve WKWebView üzerinde, her biri tek geçişli WebGL ile çizilen dört canlı dünya yazdım. Açılıştaki Hub'dan seçilen dünya masaüstünde çalışıyor, diğerleri hiç yüklenmiyor. Tamamen çevrimdışı: hesap, reklam, ağ isteği veya telemetri yok.",
      en: "I built four live worlds on Swift and WKWebView, each drawn in a single WebGL pass. The world you pick in the launch Hub runs on the desktop and the others never load. Fully offline, with no accounts, ads, network requests or telemetry.",
    },
    technologies: ["Swift", "AppKit", "SwiftUI", "WKWebView", "WebGL", "JavaScript", "Node.js Tests"],
    githubUrl: "https://github.com/Kaandnz/Koi-Theme-Mac",
    accentColor: "#14b8a6",
    image: "/images/projects/koi-theme.webp",
    caseStudy: {
      overview: {
        tr: "Masaüstü duvar kâğıdını yaşayan bir sahneye çeviren macOS uygulaması. İlk sürümü tek bir koi göleti olan Koi Theme'di; aynı altyapının üzerine bir ortaçağ kuşatması, bir balıkçı limanı ve bir minyatür demiryolu ekleyerek onu WP Hub'a dönüştürdüm. Her dünya tıklamalara tepki veriyor, ışığı gün saatine ya da macOS görünümüne göre değişebiliyor.",
        en: "A macOS app that turns the desktop wallpaper into a living scene. It started as Koi Theme, a single koi pond; I turned it into WP Hub by adding a medieval siege, a fishing harbor and a model railway on the same foundation. Every world reacts to clicks, and its light can follow the time of day or the macOS appearance.",
      },
      challenge: {
        tr: "Birbirinden çok farklı dört sahneyi masaüstünde pili ve GPU'yu yormadan gün boyu çalıştırmak; bir dünyanın kodunun ya da çizim döngüsünün diğerine sızmasını önlemek; yüzlerce kişilik bir orduyu, limandaki tekneleri ve vadideki trenleri inandırıcı biçimde hareket ettirmek (askerler çitlerin içinden geçmesin, tekne gövdeleri üst üste binmesin, tren gelirken geçitte araba kalmasın) ve bunu yaparken masaüstü dosyalarına giden tıklamaları çalmamak.",
        en: "Running four very different scenes on the desktop all day without draining the battery or GPU, keeping each world's code and render loop from leaking into another, and making an army of hundreds, a harbor's boats and a valley's trains move believably (no marching through palisades, no overlapping hulls, no car on the crossing when a train comes) without stealing clicks from desktop files.",
      },
      solution: {
        tr: "Her dünyanın davranışını DOM'a ve duvar saatine dokunmayan, seed'li ve sabit adımlı deterministik bir simülasyon çekirdeğine ayırdım; durum birebir dışa/içe aktarılabildiği için başka dünyaya geçip dönünce sahne kaldığı yerden sürüyor. Kuşatma, liman ve demiryolunda arka plan yerel bir PNG; asker, kule, tekne ve trenleri koddan piksel sanatı olarak üretip kurulumda tek bir atlasa basıyorum, böylece her kare tek bir WebGL çizim çağrısıyla çiziliyor. Swift tarafındaki görünürlük kapısı örtülü ekranları duraklatıp boştakileri yavaşlatıyor; koi göleti tek ekranda GPU'nun ≈%6'sını kullanıyor. Yedi Node test paketi determinizmi, checkpoint devamını, sınırları ve tıklama etkileşimlerini sınıyor.",
        en: "I split each world's behaviour into a seeded, fixed-step deterministic simulation core that never touches the DOM or the wall clock; its state exports and restores exactly, so switching worlds and coming back resumes the scene where it left off. In the siege, harbor and railway the backdrop is a local PNG, while soldiers, towers, boats and trains are pixel art I generate in code and pack into one atlas at setup, so each frame is a single WebGL draw call. A Swift visibility gate pauses covered displays and slows idle ones, keeping the koi pond around 6% GPU on one display. Seven Node test suites cover determinism, checkpoint continuity, bounds and click interactions.",
      },
      keyFeatures: {
        tr: [
          "Açılış Hub'ı: dört dünyadan biri seçiliyor ve yalnızca o çalışıyor; her dünyanın ışık, hava ve tempo ayarları ayrı saklanıyor",
          "Koi Göleti: 12 eklemli omurgayla süzülen koi'ler, günler içinde büyüyen yavrular, ⌥ + tık ile yem ve yeri/saati hatırlayan balıklar; 10 tema, yağmur, sakura, sonbahar ve kar",
          "Ortaçağ Kuşatması: üç koldan ilerleyen ordu, kuşatma kuleleri ve mancınık salvoları; kampa, mancınığa, kuleye ve surlara tıklayınca takviye, salvo, hücum ve ok yağmuru, çift tıkla süvari hücumu",
          "Balıkçı Limanı: gerçek saate göre yükselip çekilen gelgit, akşam yanan fener, martılar ve kasabalılar; suya tıklayınca tekne limana giriyor, gökyüzüne tıklayınca havai fişek atılıyor, fenere tıklayınca sis çöküyor",
          "Minyatür Demiryolu: tünellerden geçen buharlı yolcu ve yük trenleri, bariyerli hemzemin geçit ve dağ hattında bir raybüs; istasyona tıklayınca tren geliyor, çayıra tıklayınca koyunlar oraya yürüyor",
          "Kuşatma, liman ve demiryolunda 7'şer ışık ve hava görünümü; ekran başına açma/kapama, 5 performans modu, ekran koruyucu, foto/GIF kaydı ve menü çubuğu kontrolleri",
        ],
        en: [
          "Launch Hub: pick one of four worlds and only that world runs; each keeps its own light, weather and pace settings",
          "Koi Pond: koi gliding on a 12-joint spine, babies that grow up over days, ⌥ + click to feed and fish that remember where and when; 10 themes, rain, sakura, autumn leaves and snow",
          "Medieval Siege: an army advancing in three columns, siege towers and trebuchet salvos; click the camp, trebuchets, towers or walls for reinforcements, salvos, assaults and arrow volleys, double-click for a cavalry charge",
          "Fishing Harbor: a tide that rises and falls with the real clock, a lighthouse that lights up at dusk, gulls and townsfolk; click the water to bring a boat in, the sky for fireworks, the lighthouse for fog",
          "Model Railway: steam passenger and goods trains running through tunnels, a level crossing with barriers and a railbus on the mountain branch; click the station to call a train, the meadow to send the sheep over",
          "7 light and weather looks each for the siege, harbor and railway; per-display on/off, 5 performance modes, screen saver, photo/GIF capture and menu bar controls",
        ],
      },
      metrics: [
        { label: { tr: "Dünya", en: "Worlds" }, value: "4" },
        { label: { tr: "Render", en: "Rendering" }, value: { tr: "Tek Geçiş WebGL", en: "Single-Pass WebGL" } },
        { label: { tr: "Koi GPU Payı (1 Ekran)", en: "Koi GPU Share (1 Display)" }, value: { tr: "≈ %6", en: "≈ 6%" } },
        { label: { tr: "Gizlilik", en: "Privacy" }, value: { tr: "%100 Çevrimdışı", en: "100% Offline" } },
      ],
    },
  },
  {
    id: "nodoomscroll",
    title: "NoDoomScroll: Anti-Doomscroll Guard for Android",
    year: "2026",
    category: {
      tr: "Android Uygulaması / Dijital Sağlık",
      en: "Android App / Digital Wellbeing",
    },
    role: {
      tr: "Kişisel proje",
      en: "Personal project",
    },
    tagline: {
      tr: "YouTube Shorts, Instagram Reels, TikTok, Facebook Reels ve X Shorts akışlarını algılayıp sonsuz kaydırma döngüsünü kesen native Android uygulaması",
      en: "A native Android app that detects YouTube Shorts, Instagram Reels, TikTok, Facebook Reels and X Shorts feeds and breaks the infinite-scroll loop",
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
    accentColor: "#0ea5e9",
    image: "/images/projects/nodoomscroll.webp",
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
        { label: { tr: "Kapsanan Platform", en: "Platforms Covered" }, value: "5" },
        { label: { tr: "Döngü Koruması", en: "Loop Guard" }, value: "1200 ms Cooldown" },
        { label: { tr: "Ağ İzni", en: "Network Access" }, value: { tr: "Yok", en: "None" } },
      ],
    },
  },
  {
    id: "gecis-notlari",
    title: {
      tr: "Geçiş Notları: Canlı Geçiş Script & Kontrol Listesi Uygulaması",
      en: "Geçiş Notları: Production Release Scripts & Checklist App",
    },
    year: "2026",
    category: {
      tr: "Masaüstü Uygulaması / Geliştirici Aracı",
      en: "Desktop App / Developer Tool",
    },
    role: {
      tr: "Kişisel proje",
      en: "Personal project",
    },
    tagline: {
      tr: "Birden fazla repoda canlıya çıkacak SQL, Stored Procedure, SQL Job, CLI ve config adımlarını tek yerde toplayıp PRE → DEPLOY → POST sırasıyla kontrol listesine çeviren yerel masaüstü uygulaması",
      en: "A local desktop app that gathers the SQL, stored procedure, SQL Agent job, CLI and config steps due for production across repos and turns them into a PRE → DEPLOY → POST checklist",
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
    accentColor: "#ea7a2f",
    image: "/images/projects/gecis-notlari.webp",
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
        { label: { tr: "Mimari", en: "Architecture" }, value: { tr: ".NET 10 · Tek Süreç", en: ".NET 10 · Single Process" } },
        { label: { tr: "Depolama", en: "Storage" }, value: { tr: "Yerel SQLite", en: "Local SQLite" } },
        { label: { tr: "AI Entegrasyonu", en: "AI Integration" }, value: { tr: "MCP Sunucusu · 7 Araç", en: "MCP Server · 7 Tools" } },
        { label: { tr: "Platform", en: "Platforms" }, value: "macOS · Windows" },
      ],
    },
  },
  {
    id: "sql-formatter",
    title: "SQL List Formatter",
    year: "2025",
    category: {
      tr: "Geliştirici Aracı / Veritabanı",
      en: "Developer Tool / Database",
    },
    role: {
      tr: "Kişisel proje",
      en: "Personal project",
    },
    tagline: {
      tr: "SQL Toplu Liste & IN-Cümlesi Dönüştürücü Araç",
      en: "SQL Batch & IN-Clause Query Transformation Tool",
    },
    description: {
      tr: "Ham pano verilerini, Excel sütunlarını ve log listelerini anında temiz, tek tırnaklı ve toplu SQL IN (...) bloklarına dönüştürmek için yazdığım pratik bir macOS masaüstü aracı.",
      en: "A macOS desktop utility I wrote to convert raw clipboard data, Excel columns, and unformatted log lines into sanitized, quoted SQL IN (...) query clauses with custom delimiters and batch splitting.",
    },
    technologies: ["Python", "CustomTkinter", "Tkinter", "PyInstaller", "macOS (Apple Silicon)", "SQL", "unittest"],
    githubUrl: "https://github.com/Kaandnz/Sql-List-Formatter",
    accentColor: "#2563eb",
    image: "/images/projects/sql-formatter.webp",
    caseStudy: {
      overview: {
        tr: "Yazılımcıların ve veritabanı uzmanlarının günlük işlerinde en sık karşılaştığı 'Excel'den gelen yüzlerce ID'yi SQL sorgusuna çevirme' ameleliğini tek tıkla çözen minimalist araç.",
        en: "A focused developer productivity tool designed to eliminate the repetitive friction of transforming raw spreadsheet IDs into formatted SQL IN-clauses.",
      },
      challenge: {
        tr: "Büyük veri listelerinde (10.000+ satır) bellek tüketimini düşük tutmak ve tırnak temizliği ile boşlukları anında işlemek.",
        en: "Sanitizing, deduping, and splitting large datasets (10,000+ rows) without memory spikes while supporting customizable batching parameters.",
      },
      solution: {
        tr: "Python ve CustomTkinter ile bir macOS masaüstü aracı yazdım; listeyi temizliyor, tekrarları atıyor, tırnak içine alıyor, 1000'lik parçalara bölüyor ve sonucu tek tıkla panoya kopyalıyor.",
        en: "I wrote a Python and CustomTkinter macOS desktop app that cleans the list, removes duplicates, adds quotes, splits it into 1000-item batches and copies the result to the clipboard in one click.",
      },
      keyFeatures: {
        tr: [
          "Tek tıkla otomatik tırnak içine alma ve virgülle ayırma",
          "SQL Server 1000'lik IN limiti için otomatik parça bölme (Batching)",
          "Boşlukları, yinelenen kayıtları ve geçersiz karakterleri filtreleme",
          "Hafif, taşınabilir ve anında çalışan modern arayüz",
        ],
        en: [
          "Instant single/double quote wrapping and comma separation",
          "Automated batch chunking to comply with SQL Server 1000-item IN limits",
          "Whitespace trimming, deduplication, and invalid token sanitization",
          "Lightweight, keyboard-friendly workflow with instant copy",
        ],
      },
      metrics: [
        { label: { tr: "Teknoloji", en: "Stack" }, value: "Python · CustomTkinter" },
        { label: { tr: "Toplu Bölme", en: "Batching" }, value: { tr: "1000'lik IN Limiti", en: "1000-Item IN Limit" } },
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
      tr: "Haziran 2025 — Günümüz",
      en: "June 2025 — Present",
    },
    location: {
      tr: "İstanbul, Türkiye",
      en: "Istanbul, Turkey",
    },
    description: {
      tr: "Düzey'de rota optimizasyonu web uygulamaları, kurumsal B2B platformları ve e-ticaret sistemleri üzerinde yazılım geliştiriyorum; Angular, Java Spring Boot, PostgreSQL, C# ve ASP.NET Core ile SAP ve Panorama entegrasyonları kuruyorum.",
      en: "I develop software at Düzey across route optimization web applications, enterprise B2B platforms, and e-commerce systems, and build SAP and Panorama integrations with Angular, Java Spring Boot, PostgreSQL, C#, and ASP.NET Core.",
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
      tr: "Şubat 2025 — Mayıs 2025",
      en: "Feb 2025 — May 2025",
    },
    location: {
      tr: "İstanbul, Türkiye",
      en: "Istanbul, Turkey",
    },
    description: {
      tr: "Hangfire ile SQL Server'dan MongoDB'ye zamanlanmış veri senkronizasyonu kurdum, Jenkins ile CI/CD süreçlerini yapılandırdım ve ELK Stack ile log panoları oluşturdum.",
      en: "I set up scheduled SQL Server to MongoDB data synchronization with Hangfire, configured Jenkins CI/CD to IIS, and built ELK Stack log dashboards.",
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
      tr: "Bilgi İşlem / BT Stajyeri",
      en: "IT Intern",
    },
    company: {
      tr: "Muğla Sıtkı Koçman Üniversitesi",
      en: "Muğla Sıtkı Koçman University",
    },
    period: {
      tr: "Temmuz 2023 — Ağustos 2023",
      en: "July 2023 — Aug 2023",
    },
    location: {
      tr: "Muğla, Türkiye",
      en: "Muğla, Turkey",
    },
    description: {
      tr: "Üniversite BT ekibine ağ, sunucu ve laboratuvar bilgisayarlarının bakımında destek oldum; donanım ve yazılım arızalarını giderdim.",
      en: "I supported the university IT team in maintaining network, server and lab computers, and fixed hardware and software issues.",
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
    tr: "Yazılım mühendisliği, veritabanı sistemleri, ağ mimarisi ve algoritma analizi üzerine kapsamlı mühendislik eğitimi.",
    en: "Engineering curriculum covering software engineering, database systems, network architecture, and algorithm analysis.",
  },
};

export const skillsGrouped: Record<
  string,
  { title: LocalizedString; skills: LocalizedSkill[] }
> = {
  backend: {
    title: { tr: "Arka Uç & Frameworkler", en: "Backend & Frameworks" },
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
    title: { tr: "Kurumsal & Entegrasyon", en: "Enterprise & Integrations" },
    skills: [
      { tr: "SAP Entegrasyonu", en: "SAP Integration" },
      { tr: "Panorama Entegrasyonu", en: "Panorama Integration" },
      "nopCommerce",
      { tr: "Rota Optimizasyonu", en: "Route Optimization" },
      { tr: "B2B & E-Ticaret", en: "B2B & E-Commerce" },
      { tr: "Ödeme Sistemleri / POS", en: "Payment Systems / POS" },
    ],
  },
  frontend: {
    title: { tr: "Ön Yüz & Web", en: "Frontend & Web" },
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
      { tr: "PWA (Çevrimdışı Web Uygulaması)", en: "PWA (Offline-First Web Apps)" },
    ],
  },
  mobile: {
    title: { tr: "Mobil & Masaüstü", en: "Mobile & Desktop" },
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
    title: { tr: "Gerçek Zamanlı & Web API'leri", en: "Real-Time & Web Platform" },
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
    title: { tr: "Veritabanı & Arama Motorları", en: "Databases & Storage" },
    skills: [
      "PostgreSQL",
      "MS SQL Server",
      "MongoDB",
      "Elasticsearch",
      "SQLite",
      "Cloud Firestore",
      "Firebase Realtime Database",
      { tr: "Veritabanı Optimizasyonu", en: "Database Optimization" },
      { tr: "Sorgu Optimizasyonu (Tuning)", en: "SQL Query Tuning" },
    ],
  },
  cloud: {
    title: { tr: "Bulut & Yapay Zekâ", en: "Cloud & AI" },
    skills: [
      "Firebase (Auth, Hosting, App Check)",
      "Google Cloud Secret Manager",
      "Cloudflare TURN",
      "Gemini API",
      { tr: "Çoklu LLM Fallback (Groq, DeepSeek, OpenRouter)", en: "Multi-LLM Fallback (Groq, DeepSeek, OpenRouter)" },
      { tr: "Yerel AI (Ollama, Whisper)", en: "Local AI (Ollama, Whisper)" },
    ],
  },
  devops: {
    title: { tr: "DevOps, CI/CD & İzleme", en: "DevOps & Monitoring" },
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
    title: { tr: "Test Otomasyonu & Mimarisi", en: "Testing & Architecture" },
    skills: [
      "Selenium WebDriver",
      "NUnit",
      "Vitest",
      { tr: "Playwright (Uçtan Uca)", en: "Playwright (E2E)" },
      "JUnit",
      { tr: "Firebase Emulator & Kural Testleri", en: "Firebase Emulator & Rules Testing" },
      { tr: "Web Kazıma (Scraping)", en: "Web Scraping" },
      { tr: "SOLID Prensipleri", en: "SOLID Principles" },
      { tr: "OOP & Tasarım Kalıpları", en: "OOP & Design Patterns" },
    ],
  },
  tools: {
    title: { tr: "Araçlar & Metodolojiler", en: "Tools & Methodologies" },
    skills: ["Agile / Scrum", "Visual Studio", "SSMS", "JIRA", "Postman", "Cursor", "GitHub Copilot"],
  },
};
