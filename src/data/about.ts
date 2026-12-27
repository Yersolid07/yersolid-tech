import type { Lang } from './products.ts';

/** Text may hold links written as [label](address). Keep every statement true of the live shop and the Gumroad listings. */
export interface AboutCopy {
  title: string;
  description: string;
  intro: string;
  sections: { id: string; heading: string; paragraphs: string[] }[];
}

export const ABOUT_PATH = '/about/';
export const isAboutPath = (pathname: string) => /^\/about\/?$/.test(pathname);

export type TextPart = { text: string; href?: string };

export function splitLinks(value: string): TextPart[] {
  const parts: TextPart[] = [];
  let end = 0;
  for (const match of value.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) {
    if (match.index > end) parts.push({ text: value.slice(end, match.index) });
    parts.push({ text: match[1], href: match[2] });
    end = match.index + match[0].length;
  }
  if (end < value.length) parts.push({ text: value.slice(end) });
  return parts;
}

export const ABOUT: Record<Lang, AboutCopy> = {
  en: {
    title: 'About and contact',
    description: 'Who runs Yersolid Studio, how to reach us, and how payment, refunds, licenses and privacy work.',
    intro:
      'Yersolid Studio is a small independent studio in Indonesia. We make templates and small tools, and sell them as downloads.',
    sections: [
      {
        id: 'products',
        heading: 'What we sell',
        paragraphs: [
          '[Retro poster, flyer and story templates for Canva](/p/retro-poster-templates/), $19. The drawings were designed with AI-assisted code, then checked and corrected one by one.',
          '[Client Feedback Kit](/p/client-feedback-kit/), $29. It lets web design clients leave notes on a page and saves them to a Google Sheet. You can [try the demo](/client-feedback-kit/demo/) first.',
          'We also write free [guides for web designers](/guides/).',
        ],
      },
      {
        id: 'contact',
        heading: 'Contact',
        paragraphs: [
          'Already bought something? Write to the email address on your Gumroad receipt. Say which product it is and what went wrong.',
          'Any other question? Ask us on Threads: [@petrikstarboy](https://www.threads.com/@petrikstarboy).',
        ],
      },
      {
        id: 'payment',
        heading: 'Payment and delivery',
        paragraphs: [
          'The buy buttons open the product on [our Gumroad store](https://yersolid.gumroad.com). Gumroad takes the payment, and you download the files there. Everything is digital, so nothing is shipped.',
        ],
      },
      {
        id: 'refunds',
        heading: 'Refunds',
        paragraphs: [
          'You can get a refund within 14 days of buying a paid product. Write to the email address on your Gumroad receipt.',
        ],
      },
      {
        id: 'license',
        heading: 'What you may do with the files',
        paragraphs: [
          'You can use the retro templates for your own business and for client work. You can use the feedback kit on as many client sites as you like.',
          "You can't resell the products themselves, or share the templates and drawings.",
        ],
      },
      {
        id: 'privacy',
        heading: 'Privacy',
        paragraphs: [
          'This shop has no accounts, ads or analytics scripts. Your browser remembers your language and your day or night setting. If you try the kit demo, your notes stay in your browser too.',
          'Our web server may keep ordinary access logs, such as your IP address and the page you opened. If you came from one of our posts, the buy link tells Gumroad which post it was.',
          'When you buy, Gumroad collects your payment details under [its own privacy policy](https://gumroad.com/privacy). We see your order and email address, not your full card number.',
        ],
      },
    ],
  },
  id: {
    title: 'Tentang dan kontak',
    description: 'Siapa di balik Yersolid Studio, cara menghubungi kami, serta aturan pembayaran, refund, lisensi, dan privasi.',
    intro:
      'Yersolid Studio adalah studio kecil independen di Indonesia. Kami membuat template dan alat kecil, lalu menjualnya sebagai unduhan.',
    sections: [
      {
        id: 'products',
        heading: 'Yang kami jual',
        paragraphs: [
          '[Template poster, flyer, dan story retro untuk Canva](/p/retro-poster-templates/), $19. Gambarnya dirancang dengan kode berbantuan AI, lalu diperiksa dan diperbaiki satu per satu.',
          '[Client Feedback Kit](/p/client-feedback-kit/), $29. Klien web design bisa meninggalkan catatan langsung di halaman, dan catatannya masuk ke Google Sheet. Kamu bisa [mencoba demonya](/client-feedback-kit/demo/) dulu.',
          'Kami juga menulis [panduan gratis untuk web designer](/guides/), dalam bahasa Inggris.',
        ],
      },
      {
        id: 'contact',
        heading: 'Kontak',
        paragraphs: [
          'Sudah membeli? Kirim email ke alamat yang tertera di tanda terima Gumroad. Sebutkan produknya dan apa masalahnya.',
          'Ada pertanyaan lain? Tanya kami di Threads: [@petrikstarboy](https://www.threads.com/@petrikstarboy).',
        ],
      },
      {
        id: 'payment',
        heading: 'Pembayaran dan pengiriman',
        paragraphs: [
          'Tombol beli membuka produknya di [toko Gumroad kami](https://yersolid.gumroad.com). Gumroad menerima pembayaran, dan berkasnya kamu unduh di sana. Semuanya digital, jadi tidak ada barang yang dikirim.',
        ],
      },
      {
        id: 'refunds',
        heading: 'Refund',
        paragraphs: [
          'Kamu bisa meminta refund dalam 14 hari setelah membeli produk berbayar. Kirim email ke alamat yang tertera di tanda terima Gumroad.',
        ],
      },
      {
        id: 'license',
        heading: 'Pemakaian berkas',
        paragraphs: [
          'Template retro boleh dipakai untuk usahamu sendiri dan pekerjaan klien. Feedback kit boleh dipakai di situs klien tanpa batas jumlah.',
          'Produknya sendiri tidak boleh dijual ulang. Template dan gambarnya juga tidak boleh dibagikan.',
        ],
      },
      {
        id: 'privacy',
        heading: 'Privasi',
        paragraphs: [
          'Toko ini tidak punya akun, iklan, atau skrip analitik. Browsermu mengingat pilihan bahasa serta tampilan siang atau malam. Kalau kamu mencoba demo kit, catatanmu juga hanya tersimpan di browsermu.',
          'Server kami mungkin menyimpan log akses biasa, seperti alamat IP dan halaman yang dibuka. Kalau kamu datang dari salah satu posting kami, tautan beli memberi tahu Gumroad posting yang mana.',
          'Saat kamu membeli, Gumroad mengumpulkan data pembayaranmu sesuai [kebijakan privasinya sendiri](https://gumroad.com/privacy). Kami melihat pesanan dan alamat emailmu, bukan nomor kartu lengkapmu.',
        ],
      },
    ],
  },
};
