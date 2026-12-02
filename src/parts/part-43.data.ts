import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-43.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 43,
  slug: 'pgvector-add',
  title: 'เก็บเวกเตอร์ใน Postgres',
  language: 'th',
  slideCount: 17,
};

// The Part's one idea: addDocuments embeds the text of every Document and inserts one row each (vector + text + metadata).
// A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'add',
      section: 'เก็บเอกสารลงตาราง',
      title: 'เก็บเอกสารลงตาราง',
      tagline: 'หนึ่งคำสั่งที่ embed ให้ทั้งชุด แล้ว insert ทีละแถว',
      components: ['addDocuments', 'content', 'metadata', 'embedding'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
