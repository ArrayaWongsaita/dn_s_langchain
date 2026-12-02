import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-15.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 15,
  slug: 'few-shot',
  title: 'สอนด้วยตัวอย่าง',
  language: 'th',
  slideCount: 16,
};

// The Part's one topic: a few example pairs before the real question, so the model copies their shape.
// A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'few-shot',
      section: 'สอนด้วยตัวอย่าง',
      title: 'สอนด้วยตัวอย่าง',
      tagline: 'คู่ตัวอย่างก่อนคำถามจริง',
      components: ['คู่ตัวอย่าง', 'HumanMessage', 'AIMessage', 'คำถามจริง', 'จำนวนคู่'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
