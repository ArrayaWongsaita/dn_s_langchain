import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-22.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 22,
  slug: 'fallback',
  title: 'สำรองเมื่อมีปัญหา',
  language: 'th',
  slideCount: 17,
};

// The Part's one idea: `withFallbacks` holds the primary card and a list of backup cards, tries them in order, and
// hands the caller one answer without a try/catch of its own. A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'fallback',
      section: 'ตัวสำรอง',
      title: 'ตัวสำรอง',
      tagline: 'ลูปของบท 06 ในรูปการเรียกครั้งเดียว',
      components: ['brokenGroq', 'withFallbacks', 'fallbacks', 'tokenme', 'invoke', 'pipe'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
