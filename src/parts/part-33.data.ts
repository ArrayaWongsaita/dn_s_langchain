import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-33.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 33,
  slug: 'summarization',
  title: 'ย่อบทสนทนายาว',
  language: 'th',
  slideCount: 18,
};

// The Part's one idea: summarization middleware folds the old messages into one summary and keeps the latest ones.
// A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'summarize',
      section: 'การย่อประวัติ',
      title: 'การย่อประวัติ',
      tagline: 'ของเก่าถูกย่อเป็นใบเดียว ใบล่าสุดยังอยู่',
      components: ['summarizationMiddleware', 'model', 'trigger', 'keep'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
