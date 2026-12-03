/**
 * «Quando serve» — i capitoli. Fonte unica per nav, home, SECTION_FLOW e, tramite
 * `admin.astro`, il registro delle slide.
 *
 * Generati dallo scheletro del tipo «storia» (packages/core/src/data/experienceTypes.ts):
 * è un punto di partenza, non un vincolo. Per aggiungere, togliere o rinominare un
 * capitolo: qui + la pagina in src/pages/<slug>.astro + PAGE_REGISTRY in admin.astro
 * + ROUTE_SETS in scripts/deck-audit.ts.
 */
export interface Chapter {
  slug: string;
  num: string;
  title: { it: string; en: string };
}

export const CHAPTERS: Chapter[] = [
  { slug: 'apertura', num: '01', title: { it: 'Perché una storia', en: 'Why a story' } },
  { slug: 'elena', num: '02', title: { it: 'Elena e Marta', en: 'Elena and Marta' } },
  { slug: 'promessa', num: '03', title: { it: 'La promessa', en: 'The promise' } },
  { slug: 'prova', num: '04', title: { it: 'La prova', en: 'The test' } },
  { slug: 'mantenuta', num: '05', title: { it: 'La promessa mantenuta', en: 'The promise kept' } },
  { slug: 'porte', num: '06', title: { it: 'Dove andare a fondo', en: 'Where to go deeper' } },
];

export function chapterIndex(slug: string): number {
  return CHAPTERS.findIndex((c) => c.slug === slug);
}
export function prevSlug(slug: string): string {
  const i = chapterIndex(slug);
  return i <= 0 ? '/' : '/' + CHAPTERS[i - 1].slug;
}
export function nextSlug(slug: string): string {
  const i = chapterIndex(slug);
  return i === -1 || i >= CHAPTERS.length - 1 ? '/' : '/' + CHAPTERS[i + 1].slug;
}
