import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-41.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 41,
  slug: 'chunk-overlap',
  title: 'ชิ้นที่ซ้อนกัน',
  language: 'th',
  slideCount: 16,
};

// The Part's one idea: the tail of a chunk is repeated at the start of the next, so a sentence cut at a boundary
// still stands whole in one of them. A Part of one topic has no divider, so the cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'overlap',
      section: 'ชิ้นที่ซ้อนกัน',
      title: 'ชิ้นที่ซ้อนกัน',
      tagline: 'ท้ายชิ้นหนึ่งถูกยกไปไว้ต้นชิ้นถัดไป',
      components: ['chunkSize', 'chunkOverlap'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
