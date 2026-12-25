import type { Lang, ProductCategory, Text } from './products.ts';

export type TierId = 'personal' | 'commercial' | 'vault';

export interface LicenseTier {
  id: TierId;
  name: Text;
  summary: Text;
  rights: Record<Lang, string[]>;
  cta: Text;
}

/** The two tiers sold on Gumroad for each template suite, plus the bundle that contains all four. */
export const LICENSE_TIERS: LicenseTier[] = [
  {
    id: 'personal',
    name: { en: 'Personal', id: 'Personal' },
    summary: {
      en: 'For your own planning, your classroom and work inside your business.',
      id: 'Untuk perencanaan Anda sendiri, kelas Anda, dan pekerjaan di dalam bisnis Anda.',
    },
    rights: {
      en: ['Use the files as often as you like', 'Edit everything to fit your work', 'Download again from Gumroad any time'],
      id: ['Pakai file sesering yang Anda mau', 'Ubah semuanya sesuai kebutuhan', 'Unduh ulang dari Gumroad kapan saja'],
    },
    cta: { en: 'See template suites', id: 'Lihat koleksi template' },
  },
  {
    id: 'commercial',
    name: { en: 'Commercial', id: 'Komersial' },
    summary: {
      en: 'Rebrand the files and sell them under your own name. Every sale is yours.',
      id: 'Ganti mereknya dan jual atas nama Anda sendiri. Semua hasil penjualan milik Anda.',
    },
    rights: {
      en: [
        'Everything in Personal',
        'Private label rights (PLR): change, rebrand and resell the source files',
        'Master resell rights (MRR) for 100% profit',
      ],
      id: [
        'Semua yang ada di Personal',
        'Private label rights (PLR): ubah, ganti merek, dan jual ulang file sumbernya',
        'Master resell rights (MRR) dengan keuntungan 100%',
      ],
    },
    cta: { en: 'See template suites', id: 'Lihat koleksi template' },
  },
  {
    id: 'vault',
    name: { en: 'Vault', id: 'Vault' },
    summary: {
      en: 'Commercial rights for all four template suites, for less than two of them cost separately.',
      id: 'Hak Komersial untuk keempat koleksi template, lebih murah daripada membeli dua di antaranya.',
    },
    rights: {
      en: ['Everything in Commercial', 'Notion, Finance, Canva and Storybooks together', 'Lifetime updates to those four suites'],
      id: ['Semua yang ada di Komersial', 'Notion, Finance, Canva, dan Storybooks sekaligus', 'Update seumur hidup untuk keempat koleksi itu'],
    },
    cta: { en: 'See the Vault, $55', id: 'Lihat Vault, $55' },
  },
];

export const LICENSE_MATRIX_ROWS: { capability: Text; personal: boolean; commercial: boolean; vault: boolean }[] = [
  {
    capability: { en: 'Personal and internal business use', id: 'Pemakaian pribadi dan internal bisnis' },
    personal: true, commercial: true, vault: true,
  },
  {
    capability: { en: 'Download again any time', id: 'Unduh ulang kapan saja' },
    personal: true, commercial: true, vault: true,
  },
  {
    capability: { en: 'Rebrand and customize to sell', id: 'Ganti merek dan ubah untuk dijual' },
    personal: false, commercial: true, vault: true,
  },
  {
    capability: { en: 'Resell the source files (PLR)', id: 'Jual ulang file sumber (PLR)' },
    personal: false, commercial: true, vault: true,
  },
  {
    capability: { en: 'Master resell rights (MRR)', id: 'Master resell rights (MRR)' },
    personal: false, commercial: true, vault: true,
  },
  {
    capability: { en: 'All four suites in one purchase', id: 'Keempat koleksi dalam satu pembelian' },
    personal: false, commercial: false, vault: true,
  },
];

export interface DeskArtifact {
  id: 'monitor' | 'tablet' | 'journal' | 'book';
  productSlug: string;
  objectLabel: Text;
}

export const DESK_ARTIFACTS: DeskArtifact[] = [
  { id: 'monitor', productSlug: 'notion-life-os', objectLabel: { en: 'Monitor', id: 'Monitor' } },
  { id: 'tablet', productSlug: 'finance-sheets-suite', objectLabel: { en: 'Tablet', id: 'Tablet' } },
  { id: 'journal', productSlug: 'canva-journals-vault', objectLabel: { en: 'Journal', id: 'Jurnal' } },
  { id: 'book', productSlug: 'kids-science-storybooks', objectLabel: { en: 'Storybook', id: 'Buku cerita' } },
];

export interface CopyDictionary {
  nav: {
    products: string; deck: string; license: string; faq: string; menu: string; close: string;
    skipToContent: string; mainLabel: string; viewGroupLabel: string; viewStudio: string; viewClassic: string;
    languageLabel: string; toDay: string; toNight: string;
  };
  hero: { title: string; sub: string; primary: string; secondary: string; trust: string; drawerLabel: string };
  collection: {
    title: string; body: string; filterLabel: string; filters: { key: ProductCategory; label: string }[];
    searchLabel: string; searchPlaceholder: string; clearSearch: string;
    count: (n: number) => string; emptyTitle: (q: string) => string; emptyBody: string; emptyAction: string;
    details: string; saveBadge: string; from: (price: string) => string; footerNote: string;
    missingTitle: string; missingBody: string;
  };
  product: {
    close: string; imageLabel: (n: number, total: number) => string; illustration: string; inside: string;
    chooseLicense: string; personalHint: string; commercialHint: string;
    format: string; needs: string; license: string; refund: string;
    checkoutNote: string; copyLink: string; copied: string; copyFailed: string; vaultHint: string; vaultLink: string;
  };
  value: { title: string; body: string; separate: string; vault: string; cta: string };
  deck: { title: string; body: string; hint: string; loading: string; start: string; enterStudio: string };
  license: {
    title: string; body: string; matrixHeading: string; capabilityCol: string; included: string; notIncluded: string;
    note: string; question: string;
  };
  faq: { title: string; body: string; contactLabel: string; items: { q: string; a: string }[] };
  studioRoom: {
    scenes: [string, string, string, string, string];
    titles: [string, string, string, string, string];
    hints: [string, string, string, string, string];
    jumpLabel: string; roomLabel: string; next: string; ledgerTitle: string; tapNote: string; loading: string;
    fullMatrix: string; compareVault: string; openCatalog: string; webglTitle: string; webglBody: string;
    faqLabel: string; tierLabel: string;
  };
  footer: { desc: string; productsHeading: string; studioHeading: string; storeLink: string; rights: string; checkoutBy: string };
}

const VAULT_MATH = { separate: '$145', vault: '$55' };

export const COPY: Record<Lang, CopyDictionary> = {
  en: {
    nav: {
      products: 'Catalog', deck: '3D desk', license: 'Licenses', faq: 'FAQ', menu: 'Menu', close: 'Close',
      skipToContent: 'Skip to main content', mainLabel: 'Main', viewGroupLabel: 'View', viewStudio: 'Studio 3D', viewClassic: 'Classic',
      languageLabel: 'Language', toDay: 'Switch to day', toNight: 'Switch to night',
    },
    hero: {
      title: 'Templates and prompts you can open and use today.',
      sub: 'Notion workspaces, spreadsheets, Canva journals, illustrated storybooks and AI prompt books. Buy once on Gumroad and download right away.',
      primary: 'Browse 10 products',
      secondary: 'Start with a free pack',
      trust: 'Works with free Canva, Notion and Google Sheets accounts.',
      drawerLabel: 'Pull a product from the drawer',
    },
    collection: {
      title: 'Catalog',
      body: 'Open a product to see what is inside, pick a license and go to checkout.',
      filterLabel: 'Filter products',
      filters: [
        { key: 'all', label: 'All' },
        { key: 'templates', label: 'Templates' },
        { key: 'ai', label: 'AI prompts' },
        { key: 'bundle', label: 'Bundle' },
        { key: 'free', label: 'Free' },
      ],
      searchLabel: 'Search products',
      searchPlaceholder: 'Search: budget, Threads, ADHD',
      clearSearch: 'Clear search',
      count: (n) => (n === 1 ? '1 product' : `${n} products`),
      emptyTitle: (q) => (q ? `Nothing matches "${q}"` : 'Nothing in this filter'),
      emptyBody: 'Try a shorter word, or go back to the full catalog.',
      emptyAction: 'Show all products',
      details: 'See what is inside',
      saveBadge: 'Save 62% against buying the four suites separately',
      from: (price) => `From ${price}`,
      footerNote: 'Prices in US dollars. Gumroad handles payment and delivery, and shows your local currency.',
      missingTitle: 'That product is not in the catalog',
      missingBody: 'The link may be old or mistyped. Everything we sell is listed below.',
    },
    product: {
      close: 'Close product',
      imageLabel: (n, total) => `Image ${n} of ${total}`,
      illustration: 'Illustration of the layout, not a screenshot',
      inside: 'What is inside',
      chooseLicense: 'Choose a license',
      personalHint: 'For yourself and inside your business',
      commercialHint: 'Rebrand and resell, PLR and MRR',
      format: 'Format', needs: 'You need', license: 'License', refund: 'Refund',
      checkoutNote: 'You pay and download on Gumroad.',
      copyLink: 'Copy link', copied: 'Link copied', copyFailed: 'Copy failed. Use the address bar.',
      vaultHint: 'All four suites with Commercial rights cost $55 in the Vault.',
      vaultLink: 'See the Vault',
    },
    value: {
      title: 'Need more than one suite? Take the Vault.',
      body: 'It holds all four template suites with the Commercial license. AI prompt products are not part of it.',
      separate: `Four Commercial licenses, ${VAULT_MATH.separate}`,
      vault: `All-Access Vault, ${VAULT_MATH.vault}`,
      cta: 'See the Vault',
    },
    deck: {
      title: 'Look around the desk',
      body: 'Drag to turn it. Tap the monitor, tablet, journal or storybook to open that product.',
      hint: 'Drag to turn, tap an object to open it',
      loading: 'Setting up the desk',
      start: 'Turn the desk in 3D',
      enterStudio: 'Walk into the 3D studio',
    },
    license: {
      title: 'What each license lets you do',
      body: 'These apply to the four template suites. Prompt books, the planner and free packs list their own terms on each product.',
      matrixHeading: 'Compare licenses',
      capabilityCol: 'You can',
      included: 'Included', notIncluded: 'Not included',
      note: 'The terms on each Gumroad page are the ones that apply.',
      question: 'Not sure which one fits?',
    },
    faq: {
      title: 'Before you buy',
      body: 'Something missing here? Write to us and a person will answer.',
      contactLabel: 'Email the studio',
      items: [
        {
          q: 'How do I get my files?',
          a: 'Gumroad emails you a receipt with the download link as soon as you pay. The files also stay in your Gumroad library, so you can download them again.',
        },
        {
          q: 'Personal or Commercial?',
          a: 'Choose Personal if you only use the files yourself or inside your business. Choose Commercial if you want to rebrand and resell them: it includes PLR and MRR.',
        },
        {
          q: 'Do I need Canva Pro or Notion Plus?',
          a: 'No. The Canva products work in a free Canva account and the Notion templates duplicate into free Notion. The spreadsheets open in Excel or free Google Sheets.',
        },
        {
          q: 'Does the Vault include the AI prompts?',
          a: 'No. The Vault holds the four template suites and lifetime updates to them. AI Prompt Trio and the 10,000 AI Prompts library are sold separately.',
        },
        {
          q: 'Can I upgrade from Personal later?',
          a: 'Yes. Send your Gumroad receipt to studio@yersolid.web.id and we will apply what you paid toward the upgrade.',
        },
        {
          q: 'Can I get a refund?',
          a: 'It depends on the product. Notion Life OS and Finance Sheets Suite have 7 days if a file link is defective and we cannot fix it. For the others, check the terms on their Gumroad page. If a file will not open, email us.',
        },
      ],
    },
    studioRoom: {
      scenes: ['Desk', 'Drawer', 'Licenses', 'FAQ', 'Vault'],
      titles: [
        'Templates and prompts you can open and use today.',
        'Ten products in one drawer',
        'What each license lets you do',
        'Before you buy',
        'Four suites, one price',
      ],
      hints: [
        'Tap something on the desk, or scroll to look around the room.',
        'Tap a card to see what is inside.',
        'Tap a brass plate to compare.',
        'Tap a note to read the answer.',
        'Notion, Finance, Canva and Storybooks with Commercial rights.',
      ],
      jumpLabel: 'Places in the studio',
      roomLabel: '3D studio. Every product here is also in the drawer list and in Classic view.',
      next: 'Next',
      ledgerTitle: 'Licenses',
      tapNote: 'Tap to read',
      loading: 'Turning on the lights',
      fullMatrix: 'Compare all',
      compareVault: 'See the math',
      openCatalog: 'Open Classic view',
      webglTitle: 'This browser cannot show the 3D studio',
      webglBody: 'The same catalog, prices and checkout are in Classic view.',
      faqLabel: 'Questions',
      tierLabel: 'License',
    },
    footer: {
      desc: 'Digital templates, storybooks and prompt books made by Yersolid Studio.',
      productsHeading: 'Products', studioHeading: 'Studio', storeLink: 'Gumroad store',
      rights: 'Yersolid Studio. All rights reserved.', checkoutBy: 'Payments and delivery by Gumroad',
    },
  },
  id: {
    nav: {
      products: 'Katalog', deck: 'Meja 3D', license: 'Lisensi', faq: 'Tanya jawab', menu: 'Menu', close: 'Tutup',
      skipToContent: 'Langsung ke isi utama', mainLabel: 'Utama', viewGroupLabel: 'Tampilan', viewStudio: 'Studio 3D', viewClassic: 'Klasik',
      languageLabel: 'Bahasa', toDay: 'Ganti ke siang', toNight: 'Ganti ke malam',
    },
    hero: {
      title: 'Template dan prompt yang bisa langsung dipakai hari ini.',
      sub: 'Workspace Notion, spreadsheet, jurnal Canva, buku cerita bergambar, dan buku prompt AI. Beli sekali di Gumroad, langsung unduh.',
      primary: 'Lihat 10 produk',
      secondary: 'Mulai dari paket gratis',
      trust: 'Cukup dengan akun gratis Canva, Notion, dan Google Sheets.',
      drawerLabel: 'Tarik satu produk dari laci',
    },
    collection: {
      title: 'Katalog',
      body: 'Buka produk untuk melihat isinya, pilih lisensi, lalu lanjut ke pembayaran.',
      filterLabel: 'Saring produk',
      filters: [
        { key: 'all', label: 'Semua' },
        { key: 'templates', label: 'Template' },
        { key: 'ai', label: 'Prompt AI' },
        { key: 'bundle', label: 'Paket lengkap' },
        { key: 'free', label: 'Gratis' },
      ],
      searchLabel: 'Cari produk',
      searchPlaceholder: 'Cari: anggaran, Threads, ADHD',
      clearSearch: 'Hapus pencarian',
      count: (n) => `${n} produk`,
      emptyTitle: (q) => (q ? `Tidak ada yang cocok dengan "${q}"` : 'Saringan ini kosong'),
      emptyBody: 'Coba kata yang lebih pendek, atau kembali ke seluruh katalog.',
      emptyAction: 'Tampilkan semua produk',
      details: 'Lihat isinya',
      saveBadge: 'Hemat 62% dibanding membeli keempat koleksi satu per satu',
      from: (price) => `Mulai ${price}`,
      footerNote: 'Harga dalam dolar AS. Gumroad mengurus pembayaran dan pengiriman, serta menampilkan mata uang Anda.',
      missingTitle: 'Produk itu tidak ada di katalog',
      missingBody: 'Tautannya mungkin sudah lama atau salah ketik. Semua yang kami jual ada di bawah ini.',
    },
    product: {
      close: 'Tutup produk',
      imageLabel: (n, total) => `Gambar ${n} dari ${total}`,
      illustration: 'Ilustrasi tata letak, bukan tangkapan layar',
      inside: 'Isi paket',
      chooseLicense: 'Pilih lisensi',
      personalHint: 'Untuk Anda sendiri dan di dalam bisnis Anda',
      commercialHint: 'Ganti merek dan jual ulang, PLR dan MRR',
      format: 'Format', needs: 'Yang dibutuhkan', license: 'Lisensi', refund: 'Refund',
      checkoutNote: 'Pembayaran dan unduhan di Gumroad.',
      copyLink: 'Salin tautan', copied: 'Tautan tersalin', copyFailed: 'Gagal menyalin. Ambil dari bilah alamat.',
      vaultHint: 'Keempat koleksi dengan hak Komersial seharga $55 di Vault.',
      vaultLink: 'Lihat Vault',
    },
    value: {
      title: 'Butuh lebih dari satu koleksi? Ambil Vault.',
      body: 'Isinya keempat koleksi template dengan lisensi Komersial. Produk prompt AI tidak termasuk.',
      separate: `Empat lisensi Komersial, ${VAULT_MATH.separate}`,
      vault: `All-Access Vault, ${VAULT_MATH.vault}`,
      cta: 'Lihat Vault',
    },
    deck: {
      title: 'Lihat-lihat mejanya',
      body: 'Seret untuk memutar. Ketuk monitor, tablet, jurnal, atau buku cerita untuk membuka produknya.',
      hint: 'Seret untuk memutar, ketuk benda untuk membuka',
      loading: 'Menyiapkan meja',
      start: 'Putar meja dalam 3D',
      enterStudio: 'Masuk ke studio 3D',
    },
    license: {
      title: 'Yang boleh Anda lakukan di tiap lisensi',
      body: 'Berlaku untuk empat koleksi template. Buku prompt, planner, dan paket gratis punya ketentuan sendiri di halaman produknya.',
      matrixHeading: 'Bandingkan lisensi',
      capabilityCol: 'Anda boleh',
      included: 'Termasuk', notIncluded: 'Tidak termasuk',
      note: 'Ketentuan yang berlaku adalah yang tertera di halaman Gumroad tiap produk.',
      question: 'Belum yakin pilih yang mana?',
    },
    faq: {
      title: 'Sebelum membeli',
      body: 'Belum terjawab di sini? Tulis ke kami, nanti dijawab langsung oleh orang.',
      contactLabel: 'Email studio',
      items: [
        {
          q: 'Bagaimana saya menerima filenya?',
          a: 'Gumroad mengirim tanda terima berisi tautan unduhan ke email Anda begitu pembayaran selesai. Filenya juga tersimpan di library Gumroad, jadi bisa diunduh lagi.',
        },
        {
          q: 'Pilih Personal atau Komersial?',
          a: 'Pilih Personal jika file hanya dipakai sendiri atau di dalam bisnis Anda. Pilih Komersial jika ingin mengganti merek dan menjualnya lagi, karena sudah termasuk PLR dan MRR.',
        },
        {
          q: 'Perlu Canva Pro atau Notion Plus?',
          a: 'Tidak. Produk Canva berjalan di akun Canva gratis dan template Notion bisa diduplikasi ke Notion gratis. Spreadsheet dibuka di Excel atau Google Sheets gratis.',
        },
        {
          q: 'Apakah Vault termasuk prompt AI?',
          a: 'Tidak. Vault berisi empat koleksi template dan update seumur hidup untuk keempatnya. AI Prompt Trio dan 10.000 AI Prompts dijual terpisah.',
        },
        {
          q: 'Bisa naik dari Personal nanti?',
          a: 'Bisa. Kirim tanda terima Gumroad ke studio@yersolid.web.id, dan harga yang sudah Anda bayar kami perhitungkan untuk kenaikannya.',
        },
        {
          q: 'Apakah bisa refund?',
          a: 'Tergantung produknya. Notion Life OS dan Finance Sheets Suite punya 7 hari jika tautan file rusak dan tidak bisa kami perbaiki. Untuk produk lain, cek ketentuan di halaman Gumroad-nya. Jika file tidak bisa dibuka, kirim email ke kami.',
        },
      ],
    },
    studioRoom: {
      scenes: ['Meja', 'Laci', 'Lisensi', 'FAQ', 'Vault'],
      titles: [
        'Template dan prompt yang bisa langsung dipakai hari ini.',
        'Sepuluh produk dalam satu laci',
        'Yang boleh Anda lakukan di tiap lisensi',
        'Sebelum membeli',
        'Empat koleksi, satu harga',
      ],
      hints: [
        'Ketuk benda di meja, atau gulir untuk melihat ruangan.',
        'Ketuk kartu untuk melihat isinya.',
        'Ketuk pelat kuningan untuk membandingkan.',
        'Ketuk catatan untuk membaca jawabannya.',
        'Notion, Finance, Canva, dan Storybooks dengan hak Komersial.',
      ],
      jumpLabel: 'Tempat di studio',
      roomLabel: 'Studio 3D. Semua produk di sini juga ada di daftar laci dan tampilan Klasik.',
      next: 'Lanjut',
      ledgerTitle: 'Lisensi',
      tapNote: 'Ketuk untuk baca',
      loading: 'Menyalakan lampu',
      fullMatrix: 'Bandingkan semua',
      compareVault: 'Lihat hitungannya',
      openCatalog: 'Buka tampilan Klasik',
      webglTitle: 'Browser ini tidak bisa menampilkan studio 3D',
      webglBody: 'Katalog, harga, dan pembelian yang sama tersedia di tampilan Klasik.',
      faqLabel: 'Pertanyaan',
      tierLabel: 'Lisensi',
    },
    footer: {
      desc: 'Template digital, buku cerita, dan buku prompt buatan Yersolid Studio.',
      productsHeading: 'Produk', studioHeading: 'Studio', storeLink: 'Toko Gumroad',
      rights: 'Yersolid Studio. Hak cipta dilindungi.', checkoutBy: 'Pembayaran dan pengiriman oleh Gumroad',
    },
  },
};
