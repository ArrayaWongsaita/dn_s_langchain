import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-44.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 44,
  slug: 'pgvector-search',
  title: 'ค้นเอกสารด้วยความหมาย',
  language: 'th',
  slideCount: 16,
};

// The Part's one idea: similaritySearchWithScore embeds the question and lets Postgres return the k nearest rows with
// their distance. A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'search',
      section: 'ค้นในตาราง',
      title: 'ค้นในตาราง',
      tagline: 'คำถามเป็นข้อความ · Postgres คืน k แถวที่ใกล้ที่สุดพร้อมระยะทาง',
      components: ['similaritySearchWithScore', 'query', 'k', 'score'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
