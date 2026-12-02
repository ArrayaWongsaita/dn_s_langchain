import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-49.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 49,
  slug: 'rag-sources',
  title: 'บอกแหล่งที่มาของคำตอบ',
  language: 'th',
  slideCount: 15,
};

// The Part's one idea: the documents the search returned stay in hand after the model answers, so their file names
// (`metadata.source`) can travel out with the answer. A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'sources',
      section: 'บอกแหล่งที่มาของคำตอบ',
      title: 'บอกแหล่งที่มาของคำตอบ',
      tagline: 'ค้นครั้งเดียว ใช้ผลชุดเดียวกันทั้งบริบทและแหล่งที่มา',
      components: ['metadata.source', 'docs', 'answer', 'sources'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
