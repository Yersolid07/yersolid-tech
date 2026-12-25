export type Lang = 'en' | 'id';

export type ProductCategory = 'all' | 'ai' | 'workspace' | 'code' | 'bundle' | 'free';

export interface ProductVariant {
  id: string;
  labelEn: string;
  labelId: string;
  price: string;
}

export interface ProductItem {
  slug: string;
  name: string;
  tagline: Record<Lang, string>;
  price: string;
  comparePrice?: string;
  kind: 'bundle' | 'ai' | 'workspace' | 'free';
  pillar: 'all' | 'ai' | 'workspace' | 'code';
  desc: Record<Lang, string>;
  features: Record<Lang, string[]>;
  cover: string;
  gallery: string[];
  href: string;
  variants: ProductVariant[] | null;
  statusLabel?: Record<Lang, string>;
  coming?: boolean;
  free?: boolean;
  featured?: boolean;
}

export const STORE_URL = 'https://yersolid.gumroad.com';
export const STUDIO_EMAIL = 'studio@yersolid.web.id';
export const STUDIO_THREADS_HANDLE = 'petrikstarboy';
export const STUDIO_THREADS_URL = 'https://www.threads.com/@petrikstarboy';

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'all-access-mega-vault',
    name: 'All-Access Vault',
    tagline: {
      en: 'Complete 4-in-1 Studio Library + Future Drops',
      id: 'Perpustakaan Lengkap 4-in-1 Studio + Rilis Mendatang',
    },
    price: '$55',
    comparePrice: '$145',
    kind: 'bundle',
    pillar: 'all',
    featured: true,
    statusLabel: {
      en: 'Complete Vault',
      id: 'Vault Lengkap',
    },
    desc: {
      en: 'Every finished suite from Yersolid Studio in one download: 4 Notion workspaces, 60+ automated spreadsheets, 300+ Canva journals (7,500+ pages), and 48 interactive kids storybooks. Includes full PLR/MRR rights and automatic access to upcoming AI Prompt Systems and Launch Kits.',
      id: 'Seluruh koleksi jadi dari Yersolid Studio dalam satu unduhan: 4 workspace Notion, 60+ spreadsheet otomatis, 300+ jurnal Canva (7.500+ halaman), dan 48 buku cerita sains anak. Termasuk hak penuh PLR/MRR serta akses otomatis ke Sistem Prompt AI dan Kit Peluncuran mendatang.',
    },
    features: {
      en: [
        '4 Notion Life OS workspaces + 60+ Excel & Google Sheets templates',
        '300+ Canva journals (7,500+ pages) + 48 illustrated kids storybooks',
        'Full MRR & PLR rights included to rebrand and resell as your own',
        'Lifetime updates plus every upcoming AI prompt and source code drop',
      ],
      id: [
        '4 workspace Notion Life OS + 60+ template Excel & Google Sheets',
        '300+ jurnal Canva (7.500+ halaman) + 48 buku cerita sains anak',
        'Hak penuh MRR & PLR untuk rebrand dan dijual ulang atas nama Anda',
        'Update seumur hidup beserta seluruh rilis prompt AI dan kit kode baru',
      ],
    },
    cover: '/assets/covers/all-access-vault.jpg',
    gallery: [
      '/assets/covers/all-access-vault.jpg',
      '/assets/previews/notion-dashboard.jpg',
      '/assets/previews/finance-dashboard.jpg',
      '/assets/previews/canva-pages.jpg',
      '/assets/previews/kids-pages.jpg',
    ],
    href: `${STORE_URL}/l/all-access-mega-vault`,
    variants: null,
  },
  {
    slug: 'canva-journals-vault',
    name: 'Canva Journals Vault',
    tagline: {
      en: '300+ editable templates',
      id: '300+ template siap edit',
    },
    price: '$24',
    kind: 'workspace',
    pillar: 'workspace',
    desc: {
      en: '7,500+ pages of wellness trackers, ADHD planners, business sheets, and gratitude journals. Edit inside a free Canva account and export to PDF or MP4.',
      id: '7.500+ halaman tracker kesehatan, planner ADHD, lembar bisnis, dan jurnal harian. Edit langsung di akun Canva gratis lalu ekspor ke PDF atau MP4.',
    },
    features: {
      en: [
        '300+ Canva templates across 7,500+ structured pages',
        'Fully editable on the free Canva plan',
        'Export ready for print PDF or digital MP4',
        'PLR/MRR commercial option to keep 100% profit',
      ],
      id: [
        '300+ template Canva dengan total 7.500+ halaman terstruktur',
        'Sepenuhnya bisa diedit di paket Canva gratis',
        'Siap diekspor ke PDF cetak atau video MP4',
        'Opsi komersial PLR/MRR untuk simpan 100% keuntungan',
      ],
    },
    cover: '/assets/covers/canva-journals-vault.jpg',
    gallery: [
      '/assets/covers/canva-journals-vault.jpg',
      '/assets/previews/canva-pages.jpg',
    ],
    href: `${STORE_URL}/l/canva-journals-vault`,
    variants: [
      { id: 'KjXHuC9ITYI4JXkKRWejcQ==', labelEn: 'Personal', labelId: 'Personal', price: '$24' },
      { id: 'yO6hX239CLIx-wjq7LQtfQ==', labelEn: 'Commercial', labelId: 'Komersial', price: '$45' },
    ],
  },
  {
    slug: 'notion-life-os',
    name: 'Notion Life OS',
    tagline: {
      en: '4-in-1 workspace architecture',
      id: 'Arsitektur workspace 4-in-1',
    },
    price: '$15',
    kind: 'workspace',
    pillar: 'workspace',
    desc: {
      en: 'Four linked Notion workspaces: daily planner & journal, goal tracking system, household operations, and content pipeline. Built for free Notion.',
      id: 'Empat workspace Notion saling terhubung: planner harian & jurnal, sistem target, operasional rumah tangga, dan kalender konten. Berjalan di Notion gratis.',
    },
    features: {
      en: [
        '4 complete Notion systems (Life, Content, Household, Mom Planner)',
        'Zero paid Notion subscription required',
        'Linked databases, streak formulas, and progress rollups',
        'Personal or Commercial PLR/MRR licensing options',
      ],
      id: [
        '4 sistem Notion lengkap (Life, Konten, Rumah Tangga, Mom Planner)',
        'Tanpa perlu langganan Notion berbayar',
        'Database relasional, formula streak, dan rollup progres',
        'Pilihan lisensi Personal atau Komersial PLR/MRR',
      ],
    },
    cover: '/assets/covers/notion-life-os.jpg',
    gallery: [
      '/assets/covers/notion-life-os.jpg',
      '/assets/previews/notion-dashboard.jpg',
    ],
    href: `${STORE_URL}/l/notion-life-os`,
    variants: [
      { id: 'ZzrX-cZ1b2OmcD-lytzaXQ==', labelEn: 'Personal', labelId: 'Personal', price: '$15' },
      { id: 'xnSQ6ZjjlfCEjzq1X3PU7A==', labelEn: 'Commercial', labelId: 'Komersial', price: '$29' },
    ],
  },
  {
    slug: 'finance-sheets-suite',
    name: 'Finance Sheets Suite',
    tagline: {
      en: '60+ automated spreadsheets',
      id: '60+ spreadsheet otomatis',
    },
    price: '$17',
    kind: 'workspace',
    pillar: 'workspace',
    desc: {
      en: 'Automated formulas, dynamic dates, and visual dashboards for monthly budgets, savings targets, habits, and academic tracking in Excel & Google Sheets.',
      id: 'Formula otomatis, tanggal dinamis, dan dasbor visual untuk anggaran bulanan, target tabungan, kebiasaan, dan jadwal akademik di Excel & Google Sheets.',
    },
    features: {
      en: [
        '60+ structured spreadsheet templates ready to duplicate',
        'Compatible with both Microsoft Excel and Google Sheets',
        'Pre-wired formulas, sparklines, and variance tracking',
        'Personal or Commercial PLR/MRR licensing options',
      ],
      id: [
        '60+ template spreadsheet terstruktur siap duplikasi',
        'Kompatibel penuh di Microsoft Excel dan Google Sheets',
        'Formula terhubung otomatis, sparkline, dan pelacakan selisih',
        'Pilihan lisensi Personal atau Komersial PLR/MRR',
      ],
    },
    cover: '/assets/covers/finance-sheets-suite.jpg',
    gallery: [
      '/assets/covers/finance-sheets-suite.jpg',
      '/assets/previews/finance-dashboard.jpg',
    ],
    href: `${STORE_URL}/l/finance-sheets-suite`,
    variants: [
      { id: '704sqR0Ggb46h4_TWU9Qkg==', labelEn: 'Personal', labelId: 'Personal', price: '$17' },
      { id: 'Lp0yNTPmUBz87yp8sW6NKg==', labelEn: 'Commercial', labelId: 'Komersial', price: '$34' },
    ],
  },
  {
    slug: 'kids-science-storybooks',
    name: 'Kids Science Storybooks',
    tagline: {
      en: '48 interactive illustrated titles',
      id: '48 judul interaktif bergambar',
    },
    price: '$19',
    kind: 'workspace',
    pillar: 'workspace',
    desc: {
      en: 'Science and adventure stories for ages 5 to 10. Includes editable Canva storybooks, built-in voiceover guides, and full illustration packs.',
      id: 'Cerita sains dan petualangan untuk usia 5 hingga 10 tahun. Dilengkapi template Canva siap edit, panduan voiceover, dan paket ilustrasi penuh.',
    },
    features: {
      en: [
        '48 English storybooks across 4 science and adventure themes',
        '100% editable layouts inside free Canva',
        'Built-in narration and voiceover direction included',
        'Full PLR/MRR option to rebrand, publish, and resell',
      ],
      id: [
        '48 buku cerita berbahasa Inggris dalam 4 tema sains & petualangan',
        'Tata letak 100% bisa diubah langsung di Canva gratis',
        'Panduan narasi dan voiceover sudah termasuk',
        'Opsi penuh PLR/MRR untuk rebrand, terbitkan, dan jual kembali',
      ],
    },
    cover: '/assets/covers/kids-science-storybooks.jpg',
    gallery: [
      '/assets/covers/kids-science-storybooks.jpg',
      '/assets/previews/kids-pages.jpg',
    ],
    href: `${STORE_URL}/l/kids-science-storybooks`,
    variants: [
      { id: 'zr7uOMNCiCMdQCpnuVG6ew==', labelEn: 'Personal', labelId: 'Personal', price: '$19' },
      { id: 'agwU6KCe2-AE-PNSBhKDoA==', labelEn: 'Commercial', labelId: 'Komersial', price: '$37' },
    ],
  },
  {
    slug: 'creator-starter-pack',
    name: 'Creator Starter Pack',
    tagline: {
      en: '3-in-1 Canva & PDF kit',
      id: 'Kit 3-in-1 Canva & PDF',
    },
    price: '$0',
    kind: 'free',
    pillar: 'ai',
    free: true,
    statusLabel: {
      en: 'Free',
      id: 'Gratis',
    },
    desc: {
      en: 'Try our files before paying anything: 100+ Instagram story templates, 110+ business feed layouts, and printable weekly planners at zero cost.',
      id: 'Coba langsung kualitas file kami tanpa biaya: 100+ template story Instagram, 110+ desain feed bisnis, serta planner mingguan siap cetak.',
    },
    features: {
      en: [
        '100+ editable Instagram story layouts',
        '110+ business feed and multi-slide carousel designs',
        'Printable daily and weekly PDF planner sheets',
        'Free instant download with optional PLR upgrade',
      ],
      id: [
        '100+ tata letak story Instagram siap edit',
        '110+ desain feed bisnis dan carousel multi-slide',
        'Lembar planner harian & mingguan PDF siap cetak',
        'Unduh instan gratis dengan opsi upgrade PLR',
      ],
    },
    cover: '/assets/covers/creator-starter-pack.jpg',
    gallery: ['/assets/covers/creator-starter-pack.jpg'],
    href: `${STORE_URL}/l/creator-starter-pack`,
    variants: null,
  },
  {
    slug: 'ai-prompt-systems',
    name: '10,000 AI Prompts Master Library',
    tagline: {
      en: '5,201-page complete reference archive',
      id: 'Arsip referensi lengkap 5.201 halaman',
    },
    price: '$45',
    kind: 'ai',
    pillar: 'ai',
    statusLabel: {
      en: 'Live now',
      id: 'Sudah live',
    },
    desc: {
      en: 'A 5,201-page complete reference archive of 10,000 copy-ready prompts across content, marketing, code, and daily operations. Structured by use case so you can find and ship the right prompt in seconds. PLR/MRR rights included.',
      id: 'Arsip referensi lengkap 5.201 halaman berisi 10.000 prompt siap pakai untuk konten, pemasaran, kode, dan operasional harian. Disusun per kasus penggunaan agar Anda menemukan prompt yang tepat dalam hitungan detik. Hak PLR/MRR termasuk.',
    },
    features: {
      en: [
        '10,000 copy-ready prompts in a 5,201-page reference archive',
        'Organized by use case for instant lookup',
        'Full PLR/MRR rights to rebrand and resell',
      ],
      id: [
        '10.000 prompt siap pakai dalam arsip referensi 5.201 halaman',
        'Dikelompokkan per kasus penggunaan untuk pencarian cepat',
        'Hak penuh PLR/MRR untuk dijenamai ulang dan dijual',
      ],
    },
    cover: '/assets/covers/10000-ai-prompts-mega.jpg',
    gallery: ['/assets/covers/10000-ai-prompts-mega.jpg'],
    href: `${STORE_URL}/l/10000-ai-prompts-archive`,
    variants: null,
  },
  {
    slug: 'ai-prompt-trio',
    name: 'AI Prompt Trio',
    tagline: {
      en: '1,360 copy-ready prompts for affiliate & Threads',
      id: '1.360 prompt siap pakai untuk afiliasi & Threads',
    },
    price: '$19',
    kind: 'ai',
    pillar: 'ai',
    desc: {
      en: 'Two focused prompt packs — 1,360 copy-ready prompts for affiliate marketing and Threads content. Built to produce on-brand posts and campaigns without a writing team.',
      id: 'Dua paket prompt terfokus — 1.360 prompt siap pakai untuk pemasaran afiliasi dan konten Threads. Dirancang menghasilkan postingan dan kampanye sesuai brand tanpa tim penulis.',
    },
    features: {
      en: [
        '1,360 copy-ready affiliate & Threads prompts',
        'Structured for consistent on-brand output',
        'Instant Gumroad delivery with lifetime updates',
      ],
      id: [
        '1.360 prompt afiliasi & Threads siap pakai',
        'Terstruktur untuk hasil yang konsisten sesuai brand',
        'Unduhan instan via Gumroad dengan update seumur hidup',
      ],
    },
    cover: '/assets/covers/ai-prompt-trio.jpg',
    gallery: ['/assets/covers/ai-prompt-trio.jpg'],
    href: `${STORE_URL}/l/ai-prompt-trio`,
    variants: null,
  },
  {
    slug: 'digital-product-planner',
    name: 'Digital Product Planner',
    tagline: {
      en: 'Plan, create & sell your first product',
      id: 'Rencanakan, buat & jual produk pertama Anda',
    },
    price: '$9',
    kind: 'workspace',
    pillar: 'workspace',
    desc: {
      en: 'A practical planning workspace that takes your first digital product from idea to launch: research, packaging, pricing, and a launch checklist in one place.',
      id: 'Workspace perencanaan praktis yang membawa produk digital pertama Anda dari ide hingga peluncuran: riset, pengemasan, harga, dan daftar periksa peluncuran dalam satu tempat.',
    },
    features: {
      en: [
        'End-to-end product planning workspace',
        'Pricing, packaging, and launch checklists',
        'Editable on free Notion or Google Sheets',
      ],
      id: [
        'Workspace perencanaan produk dari awal sampai akhir',
        'Daftar periksa harga, pengemasan, dan peluncuran',
        'Dapat diedit di Notion atau Google Sheets gratis',
      ],
    },
    cover: '/assets/covers/digital-product-planner.jpg',
    gallery: ['/assets/covers/digital-product-planner.jpg'],
    href: `${STORE_URL}/l/digital-product-planner`,
    variants: null,
  },
  {
    slug: 'free-ai-prompts',
    name: '50 Free AI Prompts',
    tagline: {
      en: 'VIP Starter Vault — free copy-ready prompts',
      id: 'VIP Starter Vault — prompt gratis siap pakai',
    },
    price: '$0',
    kind: 'free',
    pillar: 'all',
    free: true,
    statusLabel: {
      en: 'Free',
      id: 'Gratis',
    },
    desc: {
      en: 'Fifty copy-ready prompts for ChatGPT, Claude, and Gemini. A no-risk way to try the Yersolid prompt system before going deeper.',
      id: 'Lima puluh prompt siap pakai untuk ChatGPT, Claude, dan Gemini. Cara tanpa risiko untuk mencoba sistem prompt Yersolid sebelum melangkah lebih jauh.',
    },
    features: {
      en: [
        '50 copy-ready prompts across major AI tools',
        'Works with free ChatGPT, Claude, and Gemini accounts',
        'Instant Gumroad delivery',
      ],
      id: [
        '50 prompt siap pakai untuk berbagai alat AI utama',
        'Berfungsi dengan akun gratis ChatGPT, Claude, dan Gemini',
        'Unduhan instan via Gumroad',
      ],
    },
    cover: '/assets/covers/50-free-ai-prompts.jpg',
    gallery: ['/assets/covers/50-free-ai-prompts.jpg'],
    href: `${STORE_URL}/l/kwiwtu`,
    variants: null,
  },
];

export interface XRaySample {
  id: 'prompts' | 'sheets' | 'notion';
  img: string;
  fileLabel: string;
  code: string;
}

export const XRAY_SAMPLES: Record<'prompts' | 'sheets' | 'notion', XRaySample> = {
  prompts: {
    id: 'prompts',
    img: '/assets/covers/ai-prompt-systems.jpg',
    fileLabel: 'workflow-chain.prompt',
    code: [
      '01  ROLE      senior content strategist',
      '02  TASK      turn {{topic}} into a 5-post series',
      '03  AUDIENCE  {{audience}}  |  TONE {{tone}}',
      '04  FORMAT    hook -> insight -> proof -> action',
      '05  CHAIN     outline -> draft -> critique -> edit',
      '06  OUTPUT    ready to paste, zero preamble',
    ].join('\n'),
  },
  sheets: {
    id: 'sheets',
    img: '/assets/previews/finance-dashboard.jpg',
    fileLabel: 'budget-engine.gsheet',
    code: [
      '01  =SUMIFS(Expenses!C:C, Expenses!B:B, A2)',
      '02  =IFERROR(Actual / Planned, 0)',
      '03  =SPARKLINE(Savings!B2:B13, {"color","#D6B16B"})',
      '04  =QUERY(Budget!A:E, "select A, sum(D) group by A")',
      '05  =ARRAYFORMULA(IF(A2:A="",, B2:B - C2:C))',
    ].join('\n'),
  },
  notion: {
    id: 'notion',
    img: '/assets/previews/notion-dashboard.jpg',
    fileLabel: 'life-os.schema',
    code: [
      'Life OS (Workspace Root)',
      '|-- Goals          [database]',
      '|   +-- relation -> Projects',
      '|        +-- rollup   -> % tasks completed',
      '|-- Habits         [database]',
      '|   +-- formula  -> active streak days',
      '+-- Daily Journal  [database]',
      '    +-- template -> morning & evening log',
    ].join('\n'),
  },
};

export interface DeskArtifact {
  id: 'monitor' | 'tablet' | 'journal' | 'book';
  productSlug: string;
  name: string;
  objectLabel: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  price: string;
  href: string;
  pages: string[];
}

export const DESK_ARTIFACTS: DeskArtifact[] = [
  {
    id: 'monitor',
    productSlug: 'notion-life-os',
    name: 'Notion Life OS',
    objectLabel: { en: 'Studio Display', id: 'Layar Studio' },
    subtitle: { en: '4 linked Notion workspaces', id: '4 workspace Notion terhubung' },
    price: '$15 / $29',
    href: `${STORE_URL}/l/notion-life-os`,
    pages: ['/assets/previews/notion-dashboard.jpg', '/assets/covers/notion-life-os.jpg'],
  },
  {
    id: 'tablet',
    productSlug: 'finance-sheets-suite',
    name: 'Finance Sheets Suite',
    objectLabel: { en: 'Pro Tablet', id: 'Tablet Pro' },
    subtitle: { en: '60+ automated Excel & Sheets files', id: '60+ file Excel & Sheets otomatis' },
    price: '$17 / $34',
    href: `${STORE_URL}/l/finance-sheets-suite`,
    pages: ['/assets/previews/finance-dashboard.jpg', '/assets/covers/finance-sheets-suite.jpg'],
  },
  {
    id: 'journal',
    productSlug: 'canva-journals-vault',
    name: 'Canva Journals Vault',
    objectLabel: { en: 'Linen Journal', id: 'Jurnal Linen' },
    subtitle: { en: '300+ templates, 7,500+ pages', id: '300+ template, 7.500+ halaman' },
    price: '$24 / $45',
    href: `${STORE_URL}/l/canva-journals-vault`,
    pages: ['/assets/previews/canva-pages.jpg', '/assets/covers/canva-journals-vault.jpg'],
  },
  {
    id: 'book',
    productSlug: 'kids-science-storybooks',
    name: 'Kids Science Storybooks',
    objectLabel: { en: 'Hardcover Storybook', id: 'Buku Cerita' },
    subtitle: { en: '48 illustrated science titles', id: '48 judul sains bergambar' },
    price: '$19 / $37',
    href: `${STORE_URL}/l/kids-science-storybooks`,
    pages: ['/assets/previews/kids-pages.jpg', '/assets/covers/kids-science-storybooks.jpg'],
  },
];

export interface LicenseTier {
  id: 'personal' | 'commercial' | 'plr';
  name: string;
  tierLabel: Record<Lang, string>;
  summary: Record<Lang, string>;
  rights: Record<Lang, string[]>;
  restrictions: Record<Lang, string>;
  cta: Record<Lang, string>;
}

export const LICENSE_TIERS: LicenseTier[] = [
  {
    id: 'personal',
    name: 'Personal',
    tierLabel: { en: 'Standard tier', id: 'Paket standar' },
    summary: {
      en: 'Built for your own workflow and direct client service delivery.',
      id: 'Dirancang untuk alur kerja pribadi dan layanan langsung untuk klien.',
    },
    rights: {
      en: [
        'Unlimited use across personal projects',
        'Use inside client work delivered as a service',
        'Free lifetime updates inside the purchased collection',
        'Instant Gumroad file access and re-downloads',
      ],
      id: [
        'Penggunaan tanpa batas untuk proyek pribadi',
        'Digunakan dalam pengerjaan jasa untuk klien',
        'Update gratis seumur hidup dalam koleksi yang dibeli',
        'Akses file instan dan unduh ulang kapan saja di Gumroad',
      ],
    },
    restrictions: {
      en: 'Does not permit reselling the template files or derivative digital products.',
      id: 'Tidak mencakup izin menjual ulang file template atau produk digital turunannya.',
    },
    cta: { en: 'Browse Personal editions', id: 'Lihat edisi Personal' },
  },
  {
    id: 'commercial',
    name: 'Commercial',
    tierLabel: { en: 'Creator tier', id: 'Paket kreator' },
    summary: {
      en: 'Sell finished products you create from our templates and keep 100% of sales.',
      id: 'Jual produk jadi yang Anda buat dari template kami dan simpan 100% penghasilan.',
    },
    rights: {
      en: [
        'Everything included in Personal licensing',
        'Sell finished digital or printed products you customize',
        'Include customized outputs inside paid client deliverables',
        'Keep 100% of revenue with zero recurring royalties',
      ],
      id: [
        'Semua hak yang tersedia di lisensi Personal',
        'Jual produk digital atau cetak jadi hasil kustomisasi Anda',
        'Sertakan hasil olahan dalam deliverables berbayar untuk klien',
        'Simpan 100% keuntungan tanpa biaya royalti berulang',
      ],
    },
    restrictions: {
      en: 'Original editable source templates must be customized before end-customer distribution.',
      id: 'File sumber asli yang dapat diedit perlu dikustomisasi sebelum didistribusikan ke pembeli.',
    },
    cta: { en: 'Browse Commercial editions', id: 'Lihat edisi Komersial' },
  },
  {
    id: 'plr',
    name: 'PLR / MRR',
    tierLabel: { en: 'Reseller tier', id: 'Paket reseller' },
    summary: {
      en: 'Rebrand and resell the source templates directly under your own studio name.',
      id: 'Rebrand dan jual kembali file sumber template secara langsung atas nama brand Anda.',
    },
    rights: {
      en: [
        'Everything included in Commercial licensing',
        'Resell source files as-is or fully rebranded under your store',
        'Private Label Rights (PLR) on eligible workspace suites',
        'Master Resell Rights (MRR) included inside the All-Access Vault',
      ],
      id: [
        'Semua hak yang tersedia di lisensi Komersial',
        'Jual ulang file sumber apa adanya atau rebrand penuh atas nama toko Anda',
        'Private Label Rights (PLR) pada koleksi workspace yang memenuhi syarat',
        'Master Resell Rights (MRR) langsung termasuk di dalam All-Access Vault',
      ],
    },
    restrictions: {
      en: 'Exact PLR/MRR scope is documented in the license PDF bundled with each download.',
      id: 'Detail ruang lingkup PLR/MRR tercantum jelas pada dokumen PDF lisensi di setiap unduhan.',
    },
    cta: { en: 'Get All-Access Vault ($55)', id: 'Dapatkan All-Access Vault ($55)' },
  },
];

export const LICENSE_MATRIX_ROWS: {
  capability: Record<Lang, string>;
  personal: boolean;
  commercial: boolean;
  plr: boolean;
}[] = [
  {
    capability: { en: 'Personal & daily studio use', id: 'Penggunaan pribadi & operasional harian' },
    personal: true,
    commercial: true,
    plr: true,
  },
  {
    capability: { en: 'Client service deliverables', id: 'Deliverables proyek jasa klien' },
    personal: true,
    commercial: true,
    plr: true,
  },
  {
    capability: { en: 'Sell finished customized products (keep 100%)', id: 'Jual produk jadi hasil kustomisasi (100% profit)' },
    personal: false,
    commercial: true,
    plr: true,
  },
  {
    capability: { en: 'Rebrand & resell editable source templates (PLR)', id: 'Rebrand & jual ulang file sumber (PLR)' },
    personal: false,
    commercial: false,
    plr: true,
  },
  {
    capability: { en: 'Pass resell rights to your buyers (MRR)', id: 'Berikan hak jual ulang ke pembeli Anda (MRR)' },
    personal: false,
    commercial: false,
    plr: true,
  },
  {
    capability: { en: 'Lifetime collection updates via Gumroad', id: 'Update koleksi seumur hidup via Gumroad' },
    personal: true,
    commercial: true,
    plr: true,
  },
];

export interface CopyDictionary {
  nav: {
    products: string;
    deck: string;
    xray: string;
    license: string;
    faq: string;
    cta: string;
    menu: string;
    close: string;
    skipToContent: string;
    viewGroupLabel: string;
    viewStudio: string;
    viewClassic: string;
  };
  hero: {
    h1a: string;
    h1accent: string;
    h1b: string;
    sub: string;
    primary: string;
    secondary: string;
    pillText: string;
    trust: string;
  };
  proofStrip: {
    stats: { value: string; suffix: string; label: string }[];
    toolsLabel: string;
    pause: string;
    resume: string;
  };
  deck: {
    title: string;
    body: string;
    cta: string;
    close: string;
    resetCamera: string;
    page: string;
    hint: string;
    note: string;
  };
  xray: {
    tag: string;
    title: string;
    body: string;
    sample: string;
    hint: string;
    toggleOn: string;
    toggleOff: string;
    tabs: Record<'prompts' | 'sheets' | 'notion', string>;
  };
  valueCompare: {
    separateLine: string;
    vaultLineBefore: string;
    vaultLinePrice: string;
    vaultLineAfter: string;
    sub: string;
    standardsTitle: string;
    standardsBody: string;
    standards: string[];
  };
  collection: {
    tag: string;
    title: string;
    body: string;
    filters: { key: ProductCategory; label: string }[];
    emptyTitle: string;
    emptyBody: string;
    emptyAction: string;
    previewBtn: string;
    getAccess: string;
    getFree: string;
    comingSoon: string;
    saveBadge: string;
    footerNote: string;
    modalClose: string;
    modalPageLabel: string;
    modalWhatsInside: string;
    modalChooseLicense: string;
  };
  license: {
    tag: string;
    title: string;
    body: string;
    matrixHeading: string;
    capabilityCol: string;
    included: string;
    notIncluded: string;
    footerLead: string;
  };
  faq: {
    title: string;
    body: string;
    contactLabel: string;
    items: { q: string; a: string }[];
  };
  closing: {
    title: string;
    body: string;
    primary: string;
    secondary: string;
  };
  dock: {
    label: string;
    chapters: { id: string; short: string }[];
  };
  studioRoom: {
    scenes: [string, string, string, string, string];
    hints: [string, string, string, string, string];
    jumpLabel: string;
    openClassic: string;
    openVault: string;
    drawerQuickLabel: string;
    licenseQuickLabel: string;
    faqQuickLabel: string;
    ledgerTitle: string;
    coverLabel: string;
    insideLabel: string;
    closeNote: string;
    wallVaultCta: string;
    wallClassicCta: string;
    loadingStudio: string;
    xrayBtn: string;
    xrayModalTitle: string;
    valueBtn: string;
    valueModalTitle: string;
    fullMatrixBtn: string;
    deskQuickLabel: string;
    proofMini: string;
    openXrayInside: string;
  };
  footer: {
    desc: string;
    productsHeading: string;
    studioHeading: string;
    allCollections: string;
    storeLink: string;
    rights: string;
    checkoutBy: string;
  };
}

export const COPY: Record<Lang, CopyDictionary> = {
  en: {
    nav: {
      products: 'Collection',
      deck: '3D Desk',
      xray: 'X-Ray',
      license: 'Licensing',
      faq: 'FAQ',
      cta: 'Browse store',
      menu: 'Menu',
      close: 'Close',
      skipToContent: 'Skip to main content',
      viewGroupLabel: 'Switch view mode',
      viewStudio: 'Studio',
      viewClassic: 'Classic',
    },
    hero: {
      h1a: 'Finished digital systems, ',
      h1accent: 'ready to ship,',
      h1b: ' ready to sell.',
      sub: 'Notion, Canva, and spreadsheet workspaces alongside illustrated kids storybooks, built to open and use today. One purchase with lifetime updates and clear PLR/MRR licensing.',
      primary: 'See the collection',
      secondary: 'Get free starter pack',
      pillText: '10 live products · 10,000+ AI prompts & 412+ templates · Instant Gumroad delivery',
      trust: 'No Canva Pro or Notion Plus required | Checkout via Gumroad',
    },
    proofStrip: {
      stats: [
        {
          value: '10,000',
          suffix: '+',
          label: 'copy-ready AI prompts across 10 live products',
        },
        {
          value: '$55',
          suffix: '',
          label: 'All-Access Vault: 4 core suites + every AI prompt & code drop',
        },
        {
          value: 'Free tier',
          suffix: '.',
          label: 'every workspace runs on free Canva, Notion, and Google Sheets',
        },
      ],
      toolsLabel: 'Compatible platforms',
      pause: 'Pause platforms bar',
      resume: 'Resume platforms bar',
    },
    deck: {
      title: 'Inspect the studio desk in 3D.',
      body: 'Drag anywhere on the desk to orbit freely, or tap the Studio Display, Pro Tablet, Linen Journal, or Storybook to preview real internal pages.',
      cta: 'View on Gumroad',
      close: 'Close',
      resetCamera: 'Reset view',
      page: 'Preview page',
      hint: 'Drag to orbit 360° | Click any object to inspect',
      note: 'Actual studio artwork and sample layouts. Editable source files deliver immediately via Gumroad.',
    },
    xray: {
      tag: 'Optical X-Ray',
      title: 'Look through the surface before checkout.',
      body: 'Glide across the mockup, drag on touch, or toggle full X-Ray mode. The refractive glass lens cuts straight to the prompt chains, Excel/Sheets formulas, and Notion schema underneath.',
      sample: 'Representative excerpts shown. Complete editable files ship in every download.',
      hint: 'Glide across mockup to inspect internals',
      toggleOn: 'Enable full X-Ray view',
      toggleOff: 'Exit X-Ray view',
      tabs: {
        prompts: 'AI Prompts',
        sheets: 'Finance Sheets',
        notion: 'Notion Schema',
      },
    },
    valueCompare: {
      separateLine: 'Bought separately: $145 for 4 Commercial suites.',
      vaultLineBefore: 'All-Access Vault: ',
      vaultLinePrice: '$55',
      vaultLineAfter: ' for every suite, forever.',
      sub: 'One payment, full PLR & MRR rights, plus every upcoming AI Prompt and Launch Kit release.',
      standardsTitle: 'Built to open, edit, and ship.',
      standardsBody: 'Every collection in the catalog follows four practical studio standards before it ever goes live on Gumroad.',
      standards: [
        'Every suite opens cleanly in free Canva, free Notion, Microsoft Excel, or Google Sheets.',
        'All files deliver as editable source templates immediately after Gumroad checkout.',
        'Personal, Commercial, and PLR/MRR rights ship in plain English inside a license PDF.',
        'Upcoming AI Prompt Systems and Launch Kits drop directly into existing Vault libraries.',
      ],
    },
    collection: {
      tag: 'The Collection',
      title: 'Pick one suite, or unlock the whole studio.',
      body: 'Filter by pillar, preview inside any suite right on this page, and choose the license that matches how you work.',
      filters: [
        { key: 'all', label: 'All Suites' },
        { key: 'workspace', label: 'Workspace Systems' },
        { key: 'bundle', label: 'All-Access Vault' },
        { key: 'ai', label: 'AI & Prompts' },
        { key: 'code', label: 'Source Code & Kits' },
        { key: 'free', label: 'Free Starter' },
      ],
      emptyTitle: 'Source Code & Launch Kits are currently in the workshop.',
      emptyBody: 'We are finalizing templates and documentation before release. All-Access Vault owners receive them automatically on launch day, or grab our free starter pack today.',
      emptyAction: 'View All Suites',
      previewBtn: 'Preview inside',
      getAccess: 'Get Vault Access',
      getFree: 'Download free',
      comingSoon: 'In production',
      saveBadge: 'Save 62% vs buying separately',
      footerNote: 'All prices in USD | Checkout handled securely by Gumroad | Instant download after purchase',
      modalClose: 'Close preview',
      modalPageLabel: 'View',
      modalWhatsInside: 'Included in this suite',
      modalChooseLicense: 'Choose license on Gumroad',
    },
    license: {
      tag: 'Licensing',
      title: 'Clear usage rights, zero guesswork.',
      body: 'Start with Personal for your own work, move up to Commercial to sell finished creations, or pick PLR/MRR to rebrand and resell source files under your own store.',
      matrixHeading: 'Rights comparison matrix',
      capabilityCol: 'Permission',
      included: 'Included',
      notIncluded: 'Not included',
      footerLead: 'The full license text ships as a PDF inside every Gumroad download. Questions?',
    },
    faq: {
      title: 'Straight answers before checkout.',
      body: 'Delivery timing, free software compatibility, license upgrades, lifetime updates, and our 14-day broken-file guarantee.',
      contactLabel: 'Direct studio email',
      items: [
        {
          q: 'How do I receive my files after checkout?',
          a: 'Immediately after payment, Gumroad emails you a permanent receipt with direct download links, and every product lives in your Gumroad library for unlimited re-downloads.',
        },
        {
          q: 'What is the difference between Personal, Commercial, and PLR/MRR?',
          a: 'Personal covers your own use and direct client service work. Commercial lets you sell finished customized products and keep 100% of sales. PLR/MRR allows you to rebrand and resell the editable source files themselves where those rights are listed.',
        },
        {
          q: 'Do I need paid subscriptions like Canva Pro or Notion Plus?',
          a: 'No. Every Canva journal and storybook works in a free Canva account, every Notion system duplicates into free Notion, and all finance spreadsheets run in Microsoft Excel or free Google Sheets.',
        },
        {
          q: 'Can I upgrade my license later if I start with Personal?',
          a: 'Yes. Start with Personal and upgrade to Commercial or the All-Access Vault later. Email studio@yersolid.web.id with your Gumroad receipt and we will apply your existing purchase toward the upgrade.',
        },
        {
          q: 'Are future updates really included?',
          a: 'Yes. Every purchase includes lifetime updates within its collection. All-Access Vault buyers also receive upcoming collections, including AI Prompt Systems and Launch Kits, automatically in their Gumroad library.',
        },
        {
          q: 'What is the refund policy on digital downloads?',
          a: 'Because digital source files deliver instantly, standard sales are final. However, if any file is broken, incomplete, or not as described, write to us within 14 days and we will fix, replace, or refund your order.',
        },
      ],
    },
    closing: {
      title: 'Have a question or need custom licensing?',
      body: 'Write directly to the studio, or browse the complete catalog on Gumroad with instant download.',
      primary: 'Open Gumroad Store',
      secondary: 'Email studio@yersolid.web.id',
    },
    dock: {
      label: 'Studio sections',
      chapters: [
        { id: 'hero', short: 'Top' },
        { id: 'products', short: 'Catalog' },
        { id: 'deck', short: '3D Desk' },
        { id: 'license', short: 'License' },
        { id: 'faq', short: 'FAQ' },
      ],
    },
    studioRoom: {
      scenes: ['Desk', 'Drawer', 'License', 'FAQ', 'Wall'],
      hints: [
        'Scroll to turn your head | Tap any desk item to inspect',
        'Hover a suite in the drawer, click to inspect & preview',
        'Tap a brass plaque on the table to compare rights',
        'Click any pinned index card on the easel to read the answer',
        'Direct studio channels & instant Gumroad storefront',
      ],
      jumpLabel: 'Jump to studio scene',
      openClassic: 'Classic view',
      openVault: 'All-Access Vault · $55',
      drawerQuickLabel: 'Suites in drawer',
      licenseQuickLabel: 'Select license tier',
      faqQuickLabel: 'Pinned questions',
      ledgerTitle: 'Usage Rights',
      coverLabel: 'Cover',
      insideLabel: 'Inside',
      closeNote: 'Close',
      wallVaultCta: 'Get Vault · $55',
      wallClassicCta: 'Classic view',
      loadingStudio: 'Preparing studio room...',
      xrayBtn: 'X-Ray',
      xrayModalTitle: 'Optical X-Ray Inspector',
      valueBtn: '$145 -> $55',
      valueModalTitle: 'Value Comparison & Studio Standards',
      fullMatrixBtn: 'Full matrix',
      deskQuickLabel: 'Desk artifacts',
      proofMini: '10,000+ prompts · 412+ templates · Free tier',
      openXrayInside: 'Inspect X-Ray',
    },
    footer: {
      desc: 'Finished Notion workspaces, Canva journal vaults, automated spreadsheets, kids storybooks, and a live 10,000-prompt AI archive.',
      productsHeading: 'Collections',
      studioHeading: 'Navigation',
      allCollections: 'All Collections',
      storeLink: 'Gumroad Store',
      rights: 'Yersolid Studio. All rights reserved.',
      checkoutBy: 'Secure checkout via',
    },
  },
  id: {
    nav: {
      products: 'Koleksi',
      deck: 'Meja 3D',
      xray: 'X-Ray',
      license: 'Lisensi',
      faq: 'FAQ',
      cta: 'Buka toko',
      menu: 'Menu',
      close: 'Tutup',
      skipToContent: 'Loncat ke konten utama',
      viewGroupLabel: 'Ubah mode tampilan',
      viewStudio: 'Studio',
      viewClassic: 'Klasik',
    },
    hero: {
      h1a: 'Sistem digital siap pakai, ',
      h1accent: 'langsung kerja,',
      h1b: ' siap dijual.',
      sub: 'Workspace Notion, Canva, dan spreadsheet bersama buku cerita sains anak yang langsung siap dibuka hari ini. Sekali beli dengan update seumur hidup dan hak lisensi PLR/MRR yang jelas.',
      primary: 'Lihat koleksi lengkap',
      secondary: 'Ambil paket gratis',
      pillText: '10 produk aktif · 10.000+ prompt AI & 412+ template · Unduh instan via Gumroad',
      trust: 'Tanpa Canva Pro atau Notion Plus | Checkout aman via Gumroad',
    },
    proofStrip: {
      stats: [
        {
          value: '10.000',
          suffix: '+',
          label: 'prompt AI siap pakai dalam 10 produk aktif',
        },
        {
          value: '$55',
          suffix: '',
          label: 'All-Access Vault: 4 koleksi inti + seluruh rilis prompt AI & kode',
        },
        {
          value: 'Akun gratis',
          suffix: '.',
          label: 'semua workspace berjalan lancar di Canva, Notion, dan Google Sheets gratis',
        },
      ],
      toolsLabel: 'Platform kompatibel',
      pause: 'Jeda baris platform',
      resume: 'Lanjutkan baris platform',
    },
    deck: {
      title: 'Putar meja studio dalam 3D.',
      body: 'Seret area meja untuk memutar kamera 360°, atau ketuk Layar Studio, Tablet Pro, Jurnal Linen, maupun Buku Cerita untuk melihat pratinjau halaman aslinya.',
      cta: 'Lihat di Gumroad',
      close: 'Tutup',
      resetCamera: 'Reset sudut',
      page: 'Halaman pratinjau',
      hint: 'Seret untuk putar 360° | Klik objek untuk pratinjau',
      note: 'Karya asli studio dan contoh tata letak. File sumber penuh siap edit langsung dikirim lewat Gumroad.',
    },
    xray: {
      tag: 'Lensa X-Ray Optik',
      title: 'Intip struktur dalamnya sebelum membeli.',
      body: 'Arahkan kursor, geser jari di layar sentuh, atau aktifkan mode X-Ray penuh. Lensa kaca refraktif menembus tampilan luar menuju rantai prompt, formula Excel/Sheets, dan skema database Notion di baliknya.',
      sample: 'Cuplikan representatif. File sumber lengkap siap edit disertakan di setiap unduhan.',
      hint: 'Gerakkan kursor di atas mockup untuk menembus lapisan',
      toggleOn: 'Aktifkan mode X-Ray penuh',
      toggleOff: 'Matikan mode X-Ray',
      tabs: {
        prompts: 'Prompt AI',
        sheets: 'Finance Sheets',
        notion: 'Skema Notion',
      },
    },
    valueCompare: {
      separateLine: 'Beli satuan: $145 untuk 4 koleksi lisensi Komersial.',
      vaultLineBefore: 'All-Access Vault: ',
      vaultLinePrice: '$55',
      vaultLineAfter: ' untuk semua koleksi, selamanya.',
      sub: 'Sekali bayar, hak penuh PLR & MRR, termasuk seluruh rilis Sistem Prompt AI dan Kit Peluncuran mendatang.',
      standardsTitle: 'Dirancang untuk dibuka, diubah, dan langsung dipakai.',
      standardsBody: 'Setiap koleksi di katalog mengikuti empat standar praktis studio sebelum dirilis ke Gumroad.',
      standards: [
        'Setiap paket berjalan mulus di Canva gratis, Notion gratis, Microsoft Excel, dan Google Sheets.',
        'Semua file dikirim sebagai template sumber siap edit seketika setelah transaksi Gumroad.',
        'Aturan lisensi Personal, Komersial, dan PLR/MRR tertulis jelas dalam PDF di tiap unduhan.',
        'Rilis Sistem Prompt AI dan Kit Peluncuran mendatang otomatis masuk ke akun pemilik Vault.',
      ],
    },
    collection: {
      tag: 'Katalog Produk',
      title: 'Pilih satu paket, atau buka seluruh studio.',
      body: 'Filter berdasarkan kategori, lihat pratinjau isi langsung di halaman ini, lalu pilih lisensi yang sesuai dengan cara kerja Anda.',
      filters: [
        { key: 'all', label: 'Semua Koleksi' },
        { key: 'workspace', label: 'Sistem Workspace' },
        { key: 'bundle', label: 'All-Access Vault' },
        { key: 'ai', label: 'AI & Prompt' },
        { key: 'code', label: 'Source Code & Kit' },
        { key: 'free', label: 'Starter Gratis' },
      ],
      emptyTitle: 'Source Code & Kit Peluncuran sedang disiapkan di workshop.',
      emptyBody: 'Kami sedang menyempurnakan dokumentasi dan template sebelum rilis publik. Pemilik All-Access Vault otomatis mendapatkannya saat rilis, atau coba paket starter gratis hari ini.',
      emptyAction: 'Lihat Semua Koleksi',
      previewBtn: 'Lihat isi',
      getAccess: 'Dapatkan Akses Vault',
      getFree: 'Unduh gratis',
      comingSoon: 'Dalam produksi',
      saveBadge: 'Hemat 62% dibanding beli satuan',
      footerNote: 'Semua harga dalam USD | Pembayaran aman via Gumroad | Unduh instan setelah transaksi',
      modalClose: 'Tutup pratinjau',
      modalPageLabel: 'Tampilan',
      modalWhatsInside: 'Termasuk di dalam paket ini',
      modalChooseLicense: 'Pilih lisensi di Gumroad',
    },
    license: {
      tag: 'Lisensi',
      title: 'Hak penggunaan jelas, tanpa area abu-abu.',
      body: 'Mulai dari Personal untuk kebutuhan sendiri, naik ke Komersial untuk menjual hasil karya kustomisasi Anda, atau pilih PLR/MRR untuk menjual kembali file sumber atas nama brand sendiri.',
      matrixHeading: 'Matriks perbandingan hak',
      capabilityCol: 'Hak & Izin',
      included: 'Termasuk',
      notIncluded: 'Tidak termasuk',
      footerLead: 'Teks lisensi lengkap disertakan dalam format PDF di setiap unduhan Gumroad. Ada pertanyaan?',
    },
    faq: {
      title: 'Jawaban langsung sebelum checkout.',
      body: 'Pengiriman file, kompatibilitas akun gratis, upgrade lisensi, pembaruan seumur hidup, serta garansi perbaikan 14 hari.',
      contactLabel: 'Email langsung studio',
      items: [
        {
          q: 'Bagaimana cara mendapatkan file setelah pembayaran?',
          a: 'Langsung seketika. Gumroad otomatis mengirim email berisi tautan unduhan permanen setelah checkout selesai, dan semua produk tersimpan di pustaka Gumroad Anda untuk diunduh ulang kapan saja.',
        },
        {
          q: 'Apa perbedaan lisensi Personal, Komersial, dan PLR/MRR?',
          a: 'Personal untuk pemakaian pribadi dan pekerjaan jasa klien. Komersial mengizinkan Anda menjual produk jadi hasil kustomisasi dengan 100% keuntungan untuk Anda. PLR/MRR memberi hak rebrand dan menjual kembali file sumber yang dapat diedit pada koleksi yang mendukungnya.',
        },
        {
          q: 'Apakah saya perlu langganan Canva Pro atau Notion berbayar?',
          a: 'Tidak perlu. Semua jurnal Canva dan buku cerita berjalan di akun Canva gratis, seluruh workspace Notion bisa diduplikasi ke Notion gratis, dan spreadsheet keuangan kompatibel dengan Microsoft Excel maupun Google Sheets gratis.',
        },
        {
          q: 'Bagaimana jika saya membeli lisensi Personal dulu lalu ingin upgrade?',
          a: 'Bisa kapan saja. Anda dapat memulai dari edisi Personal lalu meningkatkan ke Komersial atau All-Access Vault. Kirim bukti pembelian Gumroad ke studio@yersolid.web.id untuk penyesuaian selisih harga.',
        },
        {
          q: 'Apakah pembaruan koleksi di masa depan sudah termasuk?',
          a: 'Ya. Setiap pembelian mencakup update seumur hidup untuk koleksinya. Pembeli All-Access Vault juga otomatis menerima koleksi baru, termasuk AI Prompt Systems dan Launch Kits, langsung di akun Gumroad mereka.',
        },
        {
          q: 'Bagaimana kebijakan pengembalian dana untuk produk digital?',
          a: 'Karena file sumber digital langsung terkirim instan, pembelian standar bersifat final. Namun jika ada file rusak, tidak lengkap, atau tidak sesuai deskripsi, hubungi kami dalam 14 hari untuk perbaikan, penggantian, atau refund.',
        },
      ],
    },
    closing: {
      title: 'Ada pertanyaan atau butuh lisensi tim?',
      body: 'Hubungi studio langsung via email, atau buka seluruh katalog kami di Gumroad dengan unduhan instan.',
      primary: 'Buka Toko Gumroad',
      secondary: 'Email studio@yersolid.web.id',
    },
    dock: {
      label: 'Bagian halaman',
      chapters: [
        { id: 'hero', short: 'Atas' },
        { id: 'products', short: 'Katalog' },
        { id: 'deck', short: 'Meja 3D' },
        { id: 'license', short: 'Lisensi' },
        { id: 'faq', short: 'FAQ' },
      ],
    },
    studioRoom: {
      scenes: ['Meja', 'Laci', 'Lisensi', 'FAQ', 'Dinding'],
      hints: [
        'Scroll untuk menoleh | Ketuk objek di meja untuk pratinjau',
        'Arahkan ke kartu di laci, klik untuk lihat isi & harga',
        'Ketuk pelat kuningan di meja untuk bandingkan hak pakai',
        'Klik kartu catatan di papan easel untuk membaca jawaban',
        'Kontak langsung studio & akses instan toko Gumroad',
      ],
      jumpLabel: 'Lompat ke adegan studio',
      openClassic: 'Tampilan klasik',
      openVault: 'All-Access Vault · $55',
      drawerQuickLabel: 'Koleksi di laci',
      licenseQuickLabel: 'Pilih tingkat lisensi',
      faqQuickLabel: 'Pertanyaan tersemat',
      ledgerTitle: 'Hak Penggunaan',
      coverLabel: 'Sampul',
      insideLabel: 'Isi dalam',
      closeNote: 'Tutup',
      wallVaultCta: 'Ambil Vault · $55',
      wallClassicCta: 'Tampilan Klasik',
      loadingStudio: 'Menyiapkan ruang studio...',
      xrayBtn: 'X-Ray',
      xrayModalTitle: 'Inspektor X-Ray Optik',
      valueBtn: '$145 -> $55',
      valueModalTitle: 'Perbandingan Nilai & Standar Studio',
      fullMatrixBtn: 'Matriks penuh',
      deskQuickLabel: 'Objek di meja',
      proofMini: '10.000+ prompt · 412+ template · Akun gratis',
      openXrayInside: 'Lihat X-Ray',
    },
    footer: {
      desc: 'Workspace Notion siap pakai, koleksi jurnal Canva, paket spreadsheet otomatis, buku cerita sains anak, serta sistem prompt AI dan kode mendatang.',
      productsHeading: 'Koleksi',
      studioHeading: 'Navigasi',
      allCollections: 'Semua Koleksi',
      storeLink: 'Toko Gumroad',
      rights: 'Yersolid Studio. Hak cipta dilindungi.',
      checkoutBy: 'Checkout aman melalui',
    },
  },
};
