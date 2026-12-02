import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-11.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 11,
  slug: 'temperature',
  title: 'ความสุ่มของคำตอบ',
  language: 'th',
  slideCount: 16,
};

// The Part's one topic: the value that sets how random the answer is. A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'temperature',
      section: 'ค่าความสุ่ม',
      title: 'ค่าความสุ่ม',
      tagline: '0 = เดิมทุกครั้ง · สูงขึ้น = หลากหลาย',
      components: ['temperature', 'constructor', 'default'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
