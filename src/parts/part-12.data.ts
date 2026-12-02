import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-12.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 12,
  slug: 'tokens',
  title: 'token คือหน่วยที่ถูกนับ',
  language: 'th',
  slideCount: 16,
};

// The Part's one idea: the number a model counts. A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'tokens',
      section: 'การนับ token',
      title: 'การนับ token',
      tagline: 'ตัวเลขสามตัวใน usage_metadata',
      components: ['token', 'input_tokens', 'output_tokens', 'total_tokens'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
