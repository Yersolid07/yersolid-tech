/** The guides are plain pages in public/guides, written by pinterest/build.mjs. */
export const GUIDES = [
  {
    slug: 'hero-section-layouts',
    name: 'Hero section layouts',
    summary: 'Six layouts for the first screen of a website, with a drawn example of each and when to use it.',
  },
  {
    slug: 'client-website-feedback',
    name: 'Website feedback you can use',
    summary: 'Three questions to ask a client, what a useful note looks like, and four ways to collect notes.',
  },
  {
    slug: 'website-launch-checklist',
    name: 'Website launch checklist',
    summary: 'Twelve checks for phones, forms, search and handover before a client site goes live.',
  },
];

export const GUIDES_PATH = '/guides/';
export const guidePath = (slug: string) => `${GUIDES_PATH}${slug}/`;
