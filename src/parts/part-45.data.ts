import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-45.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 45,
  slug: 'pgvector-filter',
  title: 'กรองด้วย metadata',
  language: 'th',
  slideCount: 16,
};

// The Part's one idea: a filter passed into similaritySearch lets Postgres drop the rows whose metadata does not match
// before it ranks anything. A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'filter',
      section: 'กรองก่อนจัดอันดับ',
      title: 'กรองก่อนจัดอันดับ',
      tagline: 'ส่งเงื่อนไข metadata ไปกับการค้น · Postgres ตัดแถวที่ไม่ตรงก่อนเรียงระยะทาง',
      components: ['filter', 'metadata', 'key', 'WHERE', 'ORDER BY'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
