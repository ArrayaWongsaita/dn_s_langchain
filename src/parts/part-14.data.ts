import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-14.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 14,
  slug: 'prompt-template',
  title: 'แม่แบบคำสั่ง',
  language: 'th',
  slideCount: 16,
};

// The Part's one topic: a template keeps messages with holes, and the values fill them at call time.
// A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'template',
      section: 'แม่แบบคำสั่ง',
      title: 'แม่แบบคำสั่ง',
      tagline: 'ข้อความที่มีช่องรอค่า',
      components: ['ChatPromptTemplate', '{ชื่อ}', 'formatMessages', 'invoke'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
