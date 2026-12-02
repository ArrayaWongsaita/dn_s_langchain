import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-19.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 19,
  slug: 'structured-output',
  title: 'คำตอบเป็น object',
  language: 'th',
  slideCount: 16,
};

// The Part's one idea: hand a zod schema to the model and `invoke` returns an object shaped like it. A Part of one
// topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'object',
      section: 'คำตอบเป็น object',
      title: 'คำตอบเป็น object',
      tagline: 'schema เป็นแม่พิมพ์ คำตอบเป็น object',
      components: ['withStructuredOutput', 'ReviewSchema', 'invoke', 'result.score'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
