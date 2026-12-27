import type { Lang } from './products.ts';

export interface CopyDictionary {
  pageTitle: string;
  nav: {
    products: string; faq: string; menu: string; close: string; skipToContent: string; mainLabel: string;
    languageLabel: string; toDay: string; toNight: string;
  };
  hero: { title: string; sub: string; primary: string; secondary: string };
  collection: { title: string; footerNote: string; missingTitle: string; missingBody: string };
  product: {
    close: string; inside: string; canChange: string; printing: string; madeWith: string; steps: string; goodFit: string; notFit: string; questions: string;
    format: string; needs: string; license: string; refund: string;
    checkoutNote: string; tryDemo: string; copyLink: string; copied: string; copyFailed: string;
  };
  faq: { title: string; contactLabel: string; items: { q: string; a: string }[] };
  footer: { desc: string; productsHeading: string; studioHeading: string; guidesHeading: string; aboutLink: string; storeLink: string; rights: string; checkoutBy: string };
}

export const COPY: Record<Lang, CopyDictionary> = {
  en: {
    pageTitle: 'Yersolid Studio: retro poster templates for Canva',
    nav: {
      products: 'Products', faq: 'FAQ', menu: 'Menu', close: 'Close', skipToContent: 'Skip to main content',
      mainLabel: 'Main', languageLabel: 'Language', toDay: 'Switch to day', toNight: 'Switch to night',
    },
    hero: {
      title: 'Retro posters you edit in Canva.',
      sub: '24 drawings that look like old matchbox labels, for cafes, bars, small shops and parties. Type your own words, then print or post.',
      primary: 'See the templates, $19',
      secondary: 'See all products',
    },
    collection: {
      title: 'Products',
      footerNote: 'Prices in US dollars. Gumroad handles payment and delivery.',
      missingTitle: 'That product is not in the shop',
      missingBody: 'The link may be old or mistyped. Everything available is listed below.',
    },
    product: {
      close: 'Close product',
      inside: 'What you get',
      canChange: 'What you can change',
      printing: 'For print',
      madeWith: 'How it was made',
      steps: 'How it works',
      goodFit: 'Good fit',
      notFit: 'Not a fit',
      questions: 'Questions',
      format: 'Format', needs: 'You need', license: 'License', refund: 'Refund',
      checkoutNote: 'You pay and download on Gumroad.',
      tryDemo: 'Try it as your client',
      copyLink: 'Copy link', copied: 'Link copied', copyFailed: 'Copy failed. Use the address bar.',
    },
    faq: {
      title: 'Before you buy',
      contactLabel: 'Another question? Ask on Threads:',
      items: [
        { q: 'How do I get the files?', a: 'You pay on Gumroad and download a ZIP right away.' },
        {
          q: 'Can I use them for client work?',
          a: "Yes. You can use the templates and the feedback kit in work for your clients. You can't resell the products themselves.",
        },
        { q: 'Can I get a refund?', a: 'Yes, within 14 days of buying a paid product.' },
      ],
    },
    footer: {
      desc: 'Templates and small tools by Yersolid Studio.',
      productsHeading: 'Products', studioHeading: 'Studio', guidesHeading: 'Free guides', aboutLink: 'About and contact', storeLink: 'Gumroad store',
      rights: 'Yersolid Studio. All rights reserved.', checkoutBy: 'Payments and delivery by Gumroad',
    },
  },
  id: {
    pageTitle: 'Yersolid Studio: template poster retro untuk Canva',
    nav: {
      products: 'Produk', faq: 'Tanya jawab', menu: 'Menu', close: 'Tutup', skipToContent: 'Langsung ke isi utama',
      mainLabel: 'Utama', languageLabel: 'Bahasa', toDay: 'Ganti ke siang', toNight: 'Ganti ke malam',
    },
    hero: {
      title: 'Poster retro yang bisa kamu edit di Canva.',
      sub: '24 gambar bergaya label korek api lama, untuk kafe, bar, toko kecil, dan pesta. Ganti tulisannya, lalu cetak atau posting.',
      primary: 'Lihat templatenya, $19',
      secondary: 'Lihat semua produk',
    },
    collection: {
      title: 'Produk',
      footerNote: 'Harga dalam dolar AS. Gumroad mengurus pembayaran dan pengiriman.',
      missingTitle: 'Produk itu tidak ada di toko',
      missingBody: 'Tautannya mungkin sudah lama atau salah ketik. Semua yang tersedia ada di bawah ini.',
    },
    product: {
      close: 'Tutup produk',
      inside: 'Yang kamu dapat',
      canChange: 'Yang bisa kamu ganti',
      printing: 'Untuk dicetak',
      madeWith: 'Cara dibuat',
      steps: 'Cara kerjanya',
      goodFit: 'Cocok kalau',
      notFit: 'Kurang cocok kalau',
      questions: 'Pertanyaan',
      format: 'Format', needs: 'Yang dibutuhkan', license: 'Lisensi', refund: 'Refund',
      checkoutNote: 'Pembayaran dan unduhan di Gumroad.',
      tryDemo: 'Coba sebagai klien',
      copyLink: 'Salin tautan', copied: 'Tautan tersalin', copyFailed: 'Gagal menyalin. Ambil dari bilah alamat.',
    },
    faq: {
      title: 'Sebelum membeli',
      contactLabel: 'Ada pertanyaan lain? Tanya di Threads:',
      items: [
        {
          q: 'Bagaimana saya mendapat berkasnya?',
          a: 'Kamu membayar di Gumroad dan langsung mengunduh berkas ZIP.',
        },
        {
          q: 'Boleh dipakai untuk pekerjaan klien?',
          a: 'Boleh. Template dan feedback kit bisa kamu pakai untuk pekerjaan klien. Produknya sendiri tidak boleh dijual ulang.',
        },
        { q: 'Bisa refund?', a: 'Bisa, dalam 14 hari setelah membeli produk berbayar.' },
      ],
    },
    footer: {
      desc: 'Template dan alat kecil dari Yersolid Studio.',
      productsHeading: 'Produk', studioHeading: 'Studio', guidesHeading: 'Panduan gratis (Inggris)', aboutLink: 'Tentang dan kontak', storeLink: 'Toko Gumroad',
      rights: 'Yersolid Studio. Hak cipta dilindungi.', checkoutBy: 'Pembayaran dan pengiriman oleh Gumroad',
    },
  },
};
