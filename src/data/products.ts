export type Lang = 'en' | 'id';
export type Text = Record<Lang, string>;

export type ProductCategory = 'all' | 'templates' | 'ai' | 'bundle' | 'free';
export type LicenseId = 'personal' | 'commercial';

export interface ProductVariant {
  id: LicenseId;
  /** Gumroad option id. Gumroad only preselects a tier through `?option=`. */
  optionId: string;
  price: number;
}

export interface ProductImage {
  /** File stem in /assets/img, available at 480, 800 and `width` pixels. */
  id: string;
  width: number;
  height: number;
  /** True for drawn layouts that are not screenshots of the delivered files. */
  illustration?: boolean;
}

export interface ProductItem {
  slug: string;
  name: string;
  shortName: string;
  tagline: Text;
  /** US dollars; 0 means free. */
  price: number;
  comparePrice?: number;
  categories: Exclude<ProductCategory, 'all'>[];
  desc: Text;
  features: Record<Lang, string[]>;
  format: Text;
  needs: Text;
  license: Text;
  refund: Text;
  gallery: ProductImage[];
  href: string;
  variants: ProductVariant[] | null;
  /** One of the four suites bundled in the All-Access Vault. */
  inVault?: boolean;
  featured?: boolean;
}

export const STORE_URL = 'https://yersolid.gumroad.com';
export const SITE_URL = 'https://shop.yersolid.web.id';
export const STUDIO_EMAIL = 'studio@yersolid.web.id';
export const STUDIO_THREADS_HANDLE = 'petrikstarboy';
export const STUDIO_THREADS_URL = 'https://www.threads.com/@petrikstarboy';

const cover = (id: string): ProductImage => ({ id, width: 1000, height: 558 });
const squareCover = (id: string): ProductImage => ({ id, width: 1264, height: 848 });
const preview = (id: string): ProductImage => ({ id, width: 1200, height: 675, illustration: true });

const REFUND_ON_GUMROAD: Text = {
  en: 'Terms are shown on the Gumroad page',
  id: 'Ketentuan tertera di halaman Gumroad',
};
const REFUND_7_DAYS: Text = {
  en: '7 days, if a file link is defective and we cannot fix it',
  id: '7 hari, jika tautan file rusak dan tidak bisa kami perbaiki',
};
const LICENSE_TIERED: Text = {
  en: 'Personal, or Commercial with PLR and MRR',
  id: 'Personal, atau Komersial dengan PLR dan MRR',
};
const LICENSE_ASK: Text = {
  en: 'Resale rights are not listed. Ask us before reselling.',
  id: 'Hak jual ulang tidak tercantum. Tanyakan dulu sebelum menjual ulang.',
};

/**
 * Names, prices, contents and rights follow the public Gumroad listing of each product.
 * Update Gumroad first, then mirror the change here.
 */
export const PRODUCTS: ProductItem[] = [
  {
    slug: 'all-access-mega-vault',
    name: 'All-Access Vault',
    shortName: 'Vault',
    tagline: {
      en: 'All four template suites in one purchase',
      id: 'Keempat koleksi template dalam satu pembelian',
    },
    price: 55,
    comparePrice: 145,
    categories: ['bundle'],
    featured: true,
    desc: {
      en: 'Notion Life OS, Finance Sheets Suite, Canva Journals Vault and Kids Science Storybooks, all with Commercial rights and lifetime updates to those suites. AI prompt products are sold separately.',
      id: 'Notion Life OS, Finance Sheets Suite, Canva Journals Vault, dan Kids Science Storybooks, semuanya dengan hak Komersial dan update seumur hidup untuk keempat koleksi itu. Produk prompt AI dijual terpisah.',
    },
    features: {
      en: [
        '4 Notion workspaces and 60+ Excel and Google Sheets templates',
        '300 Canva journals (7,500+ pages) and 48 illustrated storybooks',
        'PLR and MRR rights to rebrand and resell all four suites',
        'Reseller toolkit with product mockups and Pinterest pins',
      ],
      id: [
        '4 workspace Notion dan 60+ template Excel dan Google Sheets',
        '300 jurnal Canva (7.500+ halaman) dan 48 buku cerita bergambar',
        'Hak PLR dan MRR untuk mengganti merek dan menjual ulang keempatnya',
        'Perlengkapan reseller berisi mockup produk dan pin Pinterest',
      ],
    },
    format: { en: 'Notion, Excel, Google Sheets, Canva', id: 'Notion, Excel, Google Sheets, Canva' },
    needs: { en: 'Free Canva and Notion accounts', id: 'Akun Canva dan Notion gratis' },
    license: { en: 'Commercial with PLR and MRR', id: 'Komersial dengan PLR dan MRR' },
    refund: REFUND_ON_GUMROAD,
    gallery: [
      cover('all-access-vault'),
      preview('notion-dashboard'),
      preview('finance-dashboard'),
      preview('canva-pages'),
      preview('kids-pages'),
    ],
    href: `${STORE_URL}/l/all-access-mega-vault`,
    variants: null,
  },
  {
    slug: 'canva-journals-vault',
    name: 'Canva Journals Vault',
    shortName: 'Canva',
    tagline: { en: '300 editable journals and planners', id: '300 jurnal dan planner siap edit' },
    price: 24,
    categories: ['templates'],
    inVault: true,
    desc: {
      en: 'Self-care journals, ADHD planners, budget sheets and small-business workbooks: 7,500+ pages you edit in a free Canva account, then print or use on a tablet.',
      id: 'Jurnal perawatan diri, planner ADHD, lembar anggaran, dan buku kerja usaha kecil: 7.500+ halaman yang Anda edit di akun Canva gratis, lalu cetak atau pakai di tablet.',
    },
    features: {
      en: [
        '300 Canva templates across wellness, ADHD, finance, business and home',
        'Export to print-ready PDF or a GoodNotes digital planner',
        'Commercial adds product mockups, Pinterest pins and seller planners',
      ],
      id: [
        '300 template Canva: kesehatan, ADHD, keuangan, bisnis, dan rumah',
        'Ekspor ke PDF siap cetak atau planner digital GoodNotes',
        'Komersial menambah mockup produk, pin Pinterest, dan planner penjual',
      ],
    },
    format: { en: '300 Canva templates, 7,500+ pages', id: '300 template Canva, 7.500+ halaman' },
    needs: { en: 'Free Canva account', id: 'Akun Canva gratis' },
    license: LICENSE_TIERED,
    refund: REFUND_ON_GUMROAD,
    gallery: [cover('canva-journals-vault'), preview('canva-pages')],
    href: `${STORE_URL}/l/canva-journals-vault`,
    variants: [
      { id: 'personal', optionId: 'KjXHuC9ITYI4JXkKRWejcQ==', price: 24 },
      { id: 'commercial', optionId: 'yO6hX239CLIx-wjq7LQtfQ==', price: 45 },
    ],
  },
  {
    slug: 'notion-life-os',
    name: 'Notion Life OS',
    shortName: 'Notion',
    tagline: { en: 'Four Notion workspaces for life and content', id: 'Empat workspace Notion untuk hidup dan konten' },
    price: 15,
    categories: ['templates'],
    inVault: true,
    desc: {
      en: 'A life planner with daily journal, a social media calendar, a household manager and a family routine planner. Duplicate them into free Notion and start.',
      id: 'Planner hidup dengan jurnal harian, kalender media sosial, pengelola rumah tangga, dan planner rutinitas keluarga. Duplikasi ke Notion gratis, lalu mulai.',
    },
    features: {
      en: [
        'Habit tracker, guided journal prompts and goal milestones',
        'Content pipeline for Instagram, TikTok, YouTube, Pinterest and LinkedIn',
        'Meal planner, grocery list, bill reminders and chore board',
      ],
      id: [
        'Pelacak kebiasaan, panduan jurnal, dan tahapan target',
        'Alur konten untuk Instagram, TikTok, YouTube, Pinterest, dan LinkedIn',
        'Rencana makan, daftar belanja, pengingat tagihan, dan papan tugas rumah',
      ],
    },
    format: { en: '4 Notion templates to duplicate', id: '4 template Notion untuk diduplikasi' },
    needs: { en: 'Free Notion account', id: 'Akun Notion gratis' },
    license: LICENSE_TIERED,
    refund: REFUND_7_DAYS,
    gallery: [cover('notion-life-os'), preview('notion-dashboard')],
    href: `${STORE_URL}/l/notion-life-os`,
    variants: [
      { id: 'personal', optionId: 'ZzrX-cZ1b2OmcD-lytzaXQ==', price: 15 },
      { id: 'commercial', optionId: 'xnSQ6ZjjlfCEjzq1X3PU7A==', price: 29 },
    ],
  },
  {
    slug: 'finance-sheets-suite',
    name: 'Finance Sheets Suite',
    shortName: 'Finance',
    tagline: { en: '60+ spreadsheets with formulas built in', id: '60+ spreadsheet dengan formula siap pakai' },
    price: 17,
    categories: ['templates'],
    inVault: true,
    desc: {
      en: 'Budgets, debt payoff, net worth, savings and daily routines, with the formulas already written. Open them in Excel or Google Sheets and enter your numbers.',
      id: 'Anggaran, pelunasan utang, kekayaan bersih, tabungan, dan rutinitas harian dengan formula yang sudah jadi. Buka di Excel atau Google Sheets, lalu isi angka Anda.',
    },
    features: {
      en: [
        '50 Excel finance workbooks',
        '8 automated Google Sheets planners, each in two color themes',
        'Bonus academic pack and business spreadsheet archive',
      ],
      id: [
        '50 buku kerja keuangan Excel',
        '8 planner Google Sheets otomatis, masing-masing dua tema warna',
        'Bonus paket akademik dan arsip spreadsheet bisnis',
      ],
    },
    format: { en: 'Excel (.xlsx) and Google Sheets', id: 'Excel (.xlsx) dan Google Sheets' },
    needs: { en: 'Excel or free Google Sheets', id: 'Excel atau Google Sheets gratis' },
    license: LICENSE_TIERED,
    refund: REFUND_7_DAYS,
    gallery: [cover('finance-sheets-suite'), preview('finance-dashboard')],
    href: `${STORE_URL}/l/finance-sheets-suite`,
    variants: [
      { id: 'personal', optionId: '704sqR0Ggb46h4_TWU9Qkg==', price: 17 },
      { id: 'commercial', optionId: 'Lp0yNTPmUBz87yp8sW6NKg==', price: 34 },
    ],
  },
  {
    slug: 'kids-science-storybooks',
    name: 'Kids Science Storybooks',
    shortName: 'Storybooks',
    tagline: { en: '48 illustrated stories with narration', id: '48 cerita bergambar dengan narasi' },
    price: 19,
    categories: ['templates'],
    inVault: true,
    desc: {
      en: 'Volcanoes, eclipses, kitchen experiments, the human body and world landmarks, told in English with read-along audio inside Canva.',
      id: 'Gunung api, gerhana, eksperimen dapur, tubuh manusia, dan keajaiban dunia, ditulis dalam bahasa Inggris dengan audio pendamping di Canva.',
    },
    features: {
      en: [
        '48 English storybooks across four science and world themes',
        'Built-in read-along narration you can re-record',
        'Export as MP4 read-along videos or printable PDF books',
      ],
      id: [
        '48 buku cerita berbahasa Inggris dalam empat tema sains dan dunia',
        'Narasi pendamping bawaan yang bisa Anda rekam ulang',
        'Ekspor menjadi video MP4 atau buku PDF siap cetak',
      ],
    },
    format: { en: '48 Canva storybooks with audio', id: '48 buku cerita Canva dengan audio' },
    needs: { en: 'Free Canva account', id: 'Akun Canva gratis' },
    license: LICENSE_TIERED,
    refund: REFUND_ON_GUMROAD,
    gallery: [cover('kids-science-storybooks'), preview('kids-pages')],
    href: `${STORE_URL}/l/kids-science-storybooks`,
    variants: [
      { id: 'personal', optionId: 'zr7uOMNCiCMdQCpnuVG6ew==', price: 19 },
      { id: 'commercial', optionId: 'agwU6KCe2-AE-PNSBhKDoA==', price: 37 },
    ],
  },
  {
    slug: 'ai-prompt-systems',
    name: '10,000 AI Prompts Master Library',
    shortName: '10,000 Prompts',
    tagline: { en: 'A 5,201-page indexed prompt archive', id: 'Arsip prompt berindeks 5.201 halaman' },
    price: 45,
    categories: ['ai'],
    desc: {
      en: 'Ten thousand structured prompts for business, marketing, coding, finance, research and education. 1,219 links in the index take you straight to a topic.',
      id: 'Sepuluh ribu prompt terstruktur untuk bisnis, pemasaran, koding, keuangan, riset, dan pendidikan. 1.219 tautan di indeks membawa Anda langsung ke topiknya.',
    },
    features: {
      en: [
        '8 parts, 100 chapters and 1,000 subtopics',
        'Prompts with [BRACKET] fields to fill in',
        'A 159-page companion edition for phones and tablets',
      ],
      id: [
        '8 bagian, 100 bab, dan 1.000 subtopik',
        'Prompt dengan kolom [BRACKET] yang tinggal diisi',
        'Edisi ringkas 159 halaman untuk ponsel dan tablet',
      ],
    },
    format: { en: 'PDF, 5,201 pages (17.6 MB)', id: 'PDF, 5.201 halaman (17,6 MB)' },
    needs: { en: 'ChatGPT, Claude, Gemini or a local model', id: 'ChatGPT, Claude, Gemini, atau model lokal' },
    license: LICENSE_ASK,
    refund: REFUND_ON_GUMROAD,
    gallery: [squareCover('10000-ai-prompts-mega')],
    href: `${STORE_URL}/l/10000-ai-prompts-archive`,
    variants: null,
  },
  {
    slug: 'ai-prompt-trio',
    name: 'AI Prompt Trio',
    shortName: 'Prompt Trio',
    tagline: { en: 'Three prompt books for affiliate and Threads', id: 'Tiga buku prompt untuk afiliasi dan Threads' },
    price: 19,
    categories: ['ai'],
    desc: {
      en: 'Three books in one 442-page PDF, for creators and affiliate marketers who write for Threads, Reels and social feeds every day.',
      id: 'Tiga buku dalam satu PDF 442 halaman, untuk kreator dan pemasar afiliasi yang menulis untuk Threads, Reels, dan media sosial setiap hari.',
    },
    features: {
      en: [
        '1,000 affiliate marketing prompts',
        '250 Threads hook prompts',
        '110 prompts for planning, posting and replies',
      ],
      id: [
        '1.000 prompt pemasaran afiliasi',
        '250 prompt kalimat pembuka Threads',
        '110 prompt untuk perencanaan, unggahan, dan balasan',
      ],
    },
    format: { en: 'PDF, 442 pages (6.26 MB)', id: 'PDF, 442 halaman (6,26 MB)' },
    needs: { en: 'ChatGPT, Claude or Gemini', id: 'ChatGPT, Claude, atau Gemini' },
    license: LICENSE_ASK,
    refund: REFUND_ON_GUMROAD,
    gallery: [squareCover('ai-prompt-trio')],
    href: `${STORE_URL}/l/ai-prompt-trio`,
    variants: null,
  },
  {
    slug: 'digital-product-planner',
    name: 'Digital Product Planner',
    shortName: 'Planner',
    tagline: { en: '35 pages from first idea to launch', id: '35 halaman dari ide pertama sampai rilis' },
    price: 9,
    categories: ['templates'],
    desc: {
      en: 'Work through one page at a time: define the problem, know the buyer, outline the offer, set a price, build it and launch it.',
      id: 'Kerjakan satu halaman demi satu: tentukan masalahnya, kenali pembelinya, susun penawaran, tetapkan harga, buat, lalu rilis.',
    },
    features: {
      en: [
        'Idea validator, customer profile and feature map',
        'Pricing worksheet and build checklist',
        'Launch plan, content calendar and post-launch review',
      ],
      id: [
        'Penguji ide, profil pelanggan, dan peta fitur',
        'Lembar harga dan daftar periksa pembuatan',
        'Rencana rilis, kalender konten, dan evaluasi setelah rilis',
      ],
    },
    format: { en: 'PDF, 35 pages (931 KB)', id: 'PDF, 35 halaman (931 KB)' },
    needs: { en: 'A printer or any notes app', id: 'Printer atau aplikasi catatan apa saja' },
    license: { en: 'Personal use. The planner may not be resold.', id: 'Pemakaian pribadi. Planner tidak boleh dijual ulang.' },
    refund: REFUND_ON_GUMROAD,
    gallery: [squareCover('digital-product-planner')],
    href: `${STORE_URL}/l/digital-product-planner`,
    variants: null,
  },
  {
    slug: 'creator-starter-pack',
    name: 'Creator Starter Pack',
    shortName: 'Starter Pack',
    tagline: { en: '210 social templates and a planner', id: '210 template media sosial dan planner' },
    price: 0,
    categories: ['templates', 'free'],
    desc: {
      en: 'Try our files before you pay for anything: Instagram stories, business feed posts and a printable planner, all editable in free Canva.',
      id: 'Coba file kami sebelum membayar apa pun: story Instagram, unggahan feed bisnis, dan planner siap cetak, semuanya bisa diedit di Canva gratis.',
    },
    features: {
      en: [
        '200 Instagram story layouts, with and without photos',
        '10 business feed and carousel posts',
        'Daily, weekly and monthly planner in Canva and PDF',
      ],
      id: [
        '200 tata letak story Instagram, dengan dan tanpa foto',
        '10 unggahan feed bisnis dan carousel',
        'Planner harian, mingguan, dan bulanan di Canva dan PDF',
      ],
    },
    format: { en: 'Canva links and printable PDF', id: 'Tautan Canva dan PDF siap cetak' },
    needs: { en: 'Free Canva account', id: 'Akun Canva gratis' },
    license: { en: 'Personal and creator use', id: 'Pemakaian pribadi dan kreator' },
    refund: { en: 'Free product, no refunds', id: 'Produk gratis, tanpa refund' },
    gallery: [cover('creator-starter-pack')],
    href: `${STORE_URL}/l/creator-starter-pack`,
    variants: null,
  },
  {
    slug: 'free-ai-prompts',
    name: '50 Free AI Prompts',
    shortName: '50 Prompts',
    tagline: { en: 'A 13-page sampler of our prompt style', id: 'Contoh 13 halaman gaya prompt kami' },
    price: 0,
    categories: ['ai', 'free'],
    desc: {
      en: 'Fifty structured prompts for Threads hooks, affiliate stories, business checks and daily work. See how we write them before buying a larger library.',
      id: 'Lima puluh prompt terstruktur untuk pembuka Threads, cerita afiliasi, uji ide bisnis, dan kerja harian. Lihat cara kami menulisnya sebelum membeli koleksi besar.',
    },
    features: {
      en: [
        '15 Threads hooks and 15 affiliate story prompts',
        '10 business strategy and 10 workflow prompts',
        'Clickable table of contents',
      ],
      id: [
        '15 pembuka Threads dan 15 prompt cerita afiliasi',
        '10 prompt strategi bisnis dan 10 prompt alur kerja',
        'Daftar isi yang bisa diklik',
      ],
    },
    format: { en: 'PDF, 13 pages (1.17 MB)', id: 'PDF, 13 halaman (1,17 MB)' },
    needs: { en: 'ChatGPT, Claude, Gemini or a local model', id: 'ChatGPT, Claude, Gemini, atau model lokal' },
    license: { en: 'Personal and internal business use', id: 'Pemakaian pribadi dan internal bisnis' },
    refund: REFUND_ON_GUMROAD,
    gallery: [squareCover('50-free-ai-prompts')],
    href: `${STORE_URL}/l/kwiwtu`,
    variants: null,
  },
];

export const VAULT_SLUG = 'all-access-mega-vault';
export const STARTER_SLUG = 'creator-starter-pack';

export function findProduct(slug: string | null): ProductItem | null {
  return PRODUCTS.find((p) => p.slug === slug) ?? null;
}
