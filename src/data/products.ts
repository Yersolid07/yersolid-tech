export type Lang = 'en' | 'id';
export type Text = Record<Lang, string>;

export interface ProductImage {
  /** File stem in /assets/img, available at 480, 800 and `width` pixels. */
  id: string;
  width: number;
  height: number;
}

export interface ProductItem {
  slug: string;
  name: Text;
  tagline: Text;
  /** Keeps its address for old links, but is left out of the shop, the sitemap and search results. */
  unlisted?: boolean;
  /** US dollars; 0 means free. */
  price: number;
  desc: Text;
  features: Record<Lang, string[]>;
  format: Text;
  needs: Text;
  license: Text;
  refund: Text;
  cover: ProductImage;
  /** Used on the product card in place of the cover. */
  card?: ProductImage;
  href: string;
  /** Muted walkthrough, shown in place of the cover. */
  video?: string;
  /** Says what the video shows, for screen readers. */
  videoLabel?: Text;
  /** What a buyer can and cannot edit. */
  canChange?: Text;
  /** What to know before sending the files to a print shop. */
  printing?: Text;
  /** How the artwork was made. */
  madeWith?: Text;
  /** Campaign credited when a visitor arrives without one. */
  campaign?: string;
  demoUrl?: string;
  /** Says what the demo page is before anyone opens it. */
  demoNote?: Text;
  steps?: Record<Lang, string[]>;
  fit?: { good: Text; bad: Text };
  questions?: Record<Lang, { q: string; a: string }[]>;
  note?: Text;
}

export const STORE_URL = 'https://yersolid.gumroad.com';
export const SITE_URL = 'https://shop.yersolid.web.id';
export const STUDIO_THREADS_HANDLE = 'petrikstarboy';
export const STUDIO_THREADS_URL = 'https://www.threads.com/@petrikstarboy';

export const RETRO_SLUG = 'retro-poster-templates';
export const KIT_SLUG = 'client-feedback-kit';

/**
 * Names, prices, contents and rights follow the public Gumroad listing of each product.
 * Update Gumroad first, then mirror the change here. Only list products that are published there.
 */
export const PRODUCTS: ProductItem[] = [
  {
    slug: RETRO_SLUG,
    name: {
      en: '72 Retro Poster, Flyer and Story Templates for Canva',
      id: '72 Template Poster, Flyer, dan Story Retro untuk Canva',
    },
    tagline: { en: '24 retro drawings in three layouts', id: '24 gambar retro dalam tiga ukuran' },
    price: 19,
    campaign: 'retro-launch',
    desc: {
      en: 'Posters that look like they were printed on old matchbox labels. Open one in Canva, type your own words, and print it or post it.',
      id: 'Poster yang tampak seperti label korek api lama. Buka di Canva, ganti tulisannya, lalu cetak atau posting.',
    },
    features: {
      en: [
        '24 posters, close to 5 x 7 proportions, with a headline and one line',
        '24 flyers with four extra lines for date, time, place and price',
        '24 moving stories, 1080 x 1920',
        '24 blank SVG drawings and 24 moving story backgrounds as MP4',
      ],
      id: [
        '24 poster, proporsi mendekati 5 x 7, dengan judul dan satu baris teks',
        '24 flyer dengan empat baris tambahan untuk tanggal, jam, tempat, dan harga',
        '24 story bergerak, 1080 x 1920',
        '24 gambar SVG tanpa tulisan dan 24 latar story bergerak dalam format MP4',
      ],
    },
    canChange: {
      en: 'All the words in all 72, and the colours of the posters and flyers. A new colour applies to every part that shares the old one. The moving stories are videos, so their colours stay as they are.',
      id: 'Semua tulisan di ke-72 desain, serta warna poster dan flyer. Warna baru berlaku untuk semua bagian yang warnanya sama. Story bergerak berupa video, jadi warnanya tidak bisa diganti.',
    },
    printing: {
      en: 'Download as PDF in Canva. The files have no bleed, so print with a margin, or ask your print shop to add bleed.',
      id: 'Unduh sebagai PDF di Canva. Berkasnya tidak punya area bleed, jadi cetak dengan margin, atau minta percetakan menambahkan bleed.',
    },
    madeWith: {
      en: "The drawings were designed with AI-assisted code, then checked and corrected one by one. No other artist's work was copied or traced.",
      id: 'Gambarnya dirancang dengan kode berbantuan AI, lalu diperiksa dan diperbaiki satu per satu. Tidak ada karya seniman lain yang disalin atau dijiplak.',
    },
    format: { en: 'ZIP with a PDF guide and three Canva links', id: 'ZIP berisi panduan PDF dan tiga tautan Canva' },
    needs: {
      en: 'A Canva account. A free personal one is enough. The links may not open while a school (Canva Education) team is active.',
      id: 'Akun Canva. Akun pribadi gratis sudah cukup. Tautannya mungkin tidak terbuka kalau tim sekolah (Canva Pendidikan) sedang aktif.',
    },
    license: {
      en: "Use them for your own business and for client work. You can't resell or share the templates or drawings.",
      id: 'Boleh dipakai untuk usahamu sendiri dan pekerjaan klien. Template dan gambarnya tidak boleh dijual ulang atau dibagikan.',
    },
    refund: { en: 'Within 14 days of buying', id: 'Dalam 14 hari setelah membeli' },
    cover: { id: 'retro-poster-templates', width: 1280, height: 720 },
    card: { id: 'retro-poster-templates-card', width: 600, height: 600 },
    video: '/media/retro-poster-templates/video.mp4',
    videoLabel: {
      en: 'Retro posters appear, the words on one of them change, and the moving stories play. No sound.',
      id: 'Poster retro bermunculan, tulisan di salah satunya diganti, lalu story bergerak diputar. Tanpa suara.',
    },
    href: `${STORE_URL}/l/retro-poster-templates`,
  },
  {
    slug: KIT_SLUG,
    name: { en: 'Client Feedback Kit', id: 'Client Feedback Kit' },
    tagline: { en: 'Website notes straight to Google Sheets', id: 'Catatan situs langsung masuk Google Sheets' },
    price: 29,
    desc: {
      en: 'Send your client a review link. They click any part of the site, type what should change, and press Send. A new row appears in your Google Sheet with their note, the page, the exact element and their screen size.',
      id: 'Kirim link review ke klienmu. Mereka klik bagian mana pun di situs, menulis apa yang perlu diubah, lalu menekan Send. Baris baru muncul di Google Sheet milikmu, berisi catatan, halaman, elemen yang diklik, dan ukuran layarnya.',
    },
    features: {
      en: [
        'The feedback widget: one JavaScript file, no libraries',
        'The Google Apps Script that saves notes to your Sheet',
        'A 15-minute setup guide',
        'A demo page you can open offline',
        'Full source code, for unlimited client sites',
      ],
      id: [
        'Widget feedback: satu berkas JavaScript, tanpa library',
        'Google Apps Script yang menyimpan catatan ke Sheet milikmu',
        'Panduan pemasangan 15 menit',
        'Halaman demo yang bisa dibuka offline',
        'Kode sumber lengkap, untuk situs klien tanpa batas jumlah',
      ],
    },
    steps: {
      en: [
        'Paste the script into a Google Sheet and deploy it.',
        'Add one line of code to your staging site.',
        'Send your client the page link with ?feedback=1 on the end.',
      ],
      id: [
        'Tempel script ke Google Sheet, lalu deploy.',
        'Tambahkan satu baris kode ke situs staging.',
        'Kirim link halamannya ke klien dengan ?feedback=1 di belakangnya.',
      ],
    },
    fit: {
      good: {
        en: 'You build sites alone or in a small team, you can paste a script tag, and you already work in Google Sheets.',
        id: 'Kamu membuat situs sendiri atau dalam tim kecil, bisa menempel tag script, dan sudah terbiasa dengan Google Sheets.',
      },
      bad: {
        en: 'You need screenshots, video, team chat around each note, or Jira sync. A hosted tool such as BugHerd does that. If you want something free and are happy with a hosted service, look at MarkLayer.',
        id: 'Kamu butuh screenshot, video, obrolan tim di tiap catatan, atau sinkronisasi Jira. Layanan seperti BugHerd punya itu. Kalau mau yang gratis dan tidak masalah memakai layanan hosted, coba MarkLayer.',
      },
    },
    questions: {
      en: [
        { q: 'Does my client need a Google account?', a: 'No.' },
        {
          q: "Can my client see the Sheet or other people's notes?",
          a: 'No. They see their own pins in their own browser.',
        },
        {
          q: 'Does it work on password-protected or local sites?',
          a: 'Yes, if the browser can open the page and reach Google.',
        },
        { q: 'Will normal visitors see it?', a: 'No, only people who open the review link.' },
        {
          q: "What if I can't get it running?",
          a: "Write to the email address on your receipt and include the error you see. If it can't work on your site, ask for a refund within 14 days.",
        },
      ],
      id: [
        { q: 'Apakah klien butuh akun Google?', a: 'Tidak.' },
        {
          q: 'Apakah klien bisa melihat Sheet atau catatan orang lain?',
          a: 'Tidak. Mereka hanya melihat pin miliknya sendiri di browsernya.',
        },
        {
          q: 'Bisa dipakai di situs lokal atau yang dilindungi kata sandi?',
          a: 'Bisa, selama browser dapat membuka halamannya dan terhubung ke Google.',
        },
        { q: 'Apakah pengunjung biasa melihatnya?', a: 'Tidak, hanya orang yang membuka link review.' },
        {
          q: 'Bagaimana kalau tidak berhasil dipasang?',
          a: 'Kirim email ke alamat yang tertera di tanda terima, sertakan pesan error yang muncul. Kalau memang tidak bisa jalan di situsmu, minta refund dalam 14 hari.',
        },
      ],
    },
    note: {
      en: 'Not affiliated with Google, BugHerd or MarkLayer.',
      id: 'Tidak berafiliasi dengan Google, BugHerd, atau MarkLayer.',
    },
    format: { en: 'ZIP with source code and guide', id: 'ZIP berisi kode sumber dan panduan' },
    needs: {
      en: 'A Google account and a site where you can add a script tag',
      id: 'Akun Google dan situs yang bisa kamu tambahi tag script',
    },
    license: {
      en: "Unlimited client sites. You can't resell the kit itself.",
      id: 'Situs klien tanpa batas jumlah. Kit ini sendiri tidak boleh dijual ulang.',
    },
    refund: { en: 'Within 14 days of buying', id: 'Dalam 14 hari setelah membeli' },
    cover: { id: 'client-feedback-kit', width: 1280, height: 720 },
    video: '/assets/video/client-feedback-kit-demo.mp4',
    videoLabel: {
      en: 'A client clicks a headline, types a note, and it appears as a row in Google Sheets. No sound.',
      id: 'Klien mengeklik judul, menulis catatan, lalu catatannya muncul sebagai baris di Google Sheets. Tanpa suara.',
    },
    demoUrl: '/client-feedback-kit/demo/',
    demoNote: {
      en: 'In the demo you are the client. Click any part of a made-up garden website, write a note, and see it arrive in a sample sheet. Nothing is sent to us.',
      id: 'Di demo ini kamu jadi kliennya. Klik bagian mana pun di situs taman fiktif, tulis catatan, lalu lihat catatannya masuk ke contoh Sheet. Tidak ada yang dikirim ke kami.',
    },
    href: `${STORE_URL}/l/client-feedback-kit`,
  },
  {
    slug: 'free-ai-prompts',
    unlisted: true,
    name: { en: '50 Free AI Prompts', id: '50 Free AI Prompts' },
    tagline: { en: 'A 13-page PDF', id: 'PDF 13 halaman' },
    price: 0,
    desc: {
      en: 'Fifty structured prompts for Threads hooks, affiliate stories, business checks and daily work. Free to use in your own work.',
      id: 'Lima puluh prompt terstruktur untuk pembuka Threads, cerita afiliasi, uji ide bisnis, dan kerja harian. Gratis untuk dipakai di pekerjaanmu sendiri.',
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
    refund: { en: 'Free, nothing to refund', id: 'Gratis, tidak ada yang perlu di-refund' },
    cover: { id: '50-free-ai-prompts', width: 1264, height: 848 },
    href: `${STORE_URL}/l/kwiwtu`,
  },
];

export const LISTED_PRODUCTS = PRODUCTS.filter((p) => !p.unlisted);

export function findProduct(slug: string | null): ProductItem | null {
  return PRODUCTS.find((p) => p.slug === slug) ?? null;
}
