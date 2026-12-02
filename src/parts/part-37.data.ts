import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-37.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 37,
  slug: 'cosine-similarity',
  title: 'วัดความใกล้ของเวกเตอร์',
  language: 'th',
  slideCount: 17,
};

// The Part's one idea: the angle between two vectors becomes one number in [-1, 1], the dot product divided by both lengths.
// A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'cosine',
      section: 'ความใกล้ของเวกเตอร์',
      title: 'ความใกล้ของเวกเตอร์',
      tagline: 'เลขตัวเดียวในช่วง -1 ถึง 1 ที่บอกว่าสองเวกเตอร์ชี้ทางเดียวกันแค่ไหน',
      components: ['dot(a, b)', 'ความยาว', 'การหาร'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
