import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-42.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 42,
  slug: 'pgvector-setup',
  title: 'เตรียม Postgres ให้เก็บเวกเตอร์',
  language: 'th',
  slideCount: 17,
};

// The Part's one topic: one call creates the table that turns Postgres into a vector store.
export const topics: Topics = {
  topics: [
    {
      id: 'table',
      section: 'ตารางเวกเตอร์',
      title: 'ตารางเวกเตอร์',
      tagline: 'หนึ่งการเรียก ได้ตารางสี่คอลัมน์ใน Postgres ของเรา',
      components: ['vector-extension', 'initialize', 'config', 'vector-size'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
