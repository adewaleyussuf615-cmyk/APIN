import publicationCovers from '@/content/publication-covers.json';
import records from '@/content/pages.json';
export type Block = { type: string; text?: string; src?: string; alt?: string; href?: string };
export type ContentPage = { id: number; route: string; title: string; date: string; modified: string; source: string; blocks: Block[] };
export const pages: ContentPage[] = records;
export const findPage = (route: string) => pages.find(p => p.route === route);
export const excerpt = (page: ContentPage) => page.blocks.find(b => b.type === 'paragraph' && (b.text?.length || 0) > 70)?.text || '';
export const cover = (page: ContentPage) => page.blocks.find(b => b.type === 'image')?.src || (publicationCovers as Record<string, string>)[page.route];
export const sectionName = (route: string) => ({about:'Who we are','what-we-do':'What we do',research:'Research',impact:'Our impact',news:'News',stories:'Stories',careers:'Careers',newsletter:'Newsletters',partner:'Partner with us'}[route.split('/')[1]] || 'APIN');
