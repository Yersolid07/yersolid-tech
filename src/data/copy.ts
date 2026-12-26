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
    close: string; videoLabel: string; inside: string; steps: string; goodFit: string; notFit: string; questions: string;
    format: string; needs: string; license: string; refund: string;
    checkoutNote: string; tryDemo: string; copyLink: string; copied: string; copyFailed: string;
  };
  faq: { title: string; contactLabel: string; items: { q: string; a: string }[] };
  footer: { desc: string; productsHeading: string; studioHeading: string; storeLink: string; rights: string; checkoutBy: string };
}

export const COPY: Record<Lang, CopyDictionary> = {
  en: {
    pageTitle: 'Yersolid Studio: Client Feedback Kit for web designers',
    nav: {
      products: 'Products', faq: 'FAQ', menu: 'Menu', close: 'Close', skipToContent: 'Skip to main content',
      mainLabel: 'Main', languageLabel: 'Language', toDay: 'Switch to day', toNight: 'Switch to night',
    },
    hero: {
      title: 'Your client clicks it. You get the note in Google Sheets.',
      sub: 'A feedback tool for freelance web designers. Add it to any website you build. No account for your client and no monthly fee.',
      primary: 'Try it as your client',
      secondary: 'See the kit, $29',
    },
    collection: {
      title: 'Products',
      footerNote: 'Prices in US dollars. Gumroad handles payment and delivery.',
      missingTitle: 'That product is not in the shop',
      missingBody: 'The link may be old or mistyped. Everything available is listed below.',
    },
    product: {
      close: 'Close product',
      videoLabel: 'A client clicks a headline, types a note, and it appears as a row in Google Sheets. No sound.',
      inside: 'What you get',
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
        { q: 'Can I use it on client sites?', a: "Yes, on as many as you like. You can't resell the kit itself." },
        { q: 'Can I get a refund?', a: 'Yes, within 14 days of buying the kit.' },
      ],
    },
    footer: {
      desc: 'Small tools for people who build websites.',
      productsHeading: 'Products', studioHeading: 'Studio', storeLink: 'Gumroad store',
      rights: 'Yersolid Studio. All rights reserved.', checkoutBy: 'Payments and delivery by Gumroad',
    },
  },
  id: {
    pageTitle: 'Yersolid Studio: Client Feedback Kit untuk web designer',
    nav: {
      products: 'Produk', faq: 'Tanya jawab', menu: 'Menu', close: 'Tutup', skipToContent: 'Langsung ke isi utama',
      mainLabel: 'Utama', languageLabel: 'Bahasa', toDay: 'Ganti ke siang', toNight: 'Ganti ke malam',
    },
    hero: {
      title: 'Klien tinggal klik. Catatannya masuk ke Google Sheets.',
      sub: 'Alat feedback untuk web designer lepas. Pasang di situs yang kamu buat. Klien tidak perlu akun, dan tidak ada biaya bulanan.',
      primary: 'Coba sebagai klien',
      secondary: 'Lihat kit, $29',
    },
    collection: {
      title: 'Produk',
      footerNote: 'Harga dalam dolar AS. Gumroad mengurus pembayaran dan pengiriman.',
      missingTitle: 'Produk itu tidak ada di toko',
      missingBody: 'Tautannya mungkin sudah lama atau salah ketik. Semua yang tersedia ada di bawah ini.',
    },
    product: {
      close: 'Tutup produk',
      videoLabel: 'Klien mengeklik judul, menulis catatan, lalu catatannya muncul sebagai baris di Google Sheets. Tanpa suara.',
      inside: 'Yang kamu dapat',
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
          q: 'Boleh dipakai di situs klien?',
          a: 'Boleh, tanpa batas jumlah. Kit ini sendiri tidak boleh dijual ulang.',
        },
        { q: 'Bisa refund?', a: 'Bisa, dalam 14 hari setelah membeli kit.' },
      ],
    },
    footer: {
      desc: 'Alat kecil untuk orang yang membuat situs.',
      productsHeading: 'Produk', studioHeading: 'Studio', storeLink: 'Toko Gumroad',
      rights: 'Yersolid Studio. Hak cipta dilindungi.', checkoutBy: 'Pembayaran dan pengiriman oleh Gumroad',
    },
  },
};
