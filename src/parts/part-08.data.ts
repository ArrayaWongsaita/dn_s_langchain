import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-08.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 8,
  slug: 'ai-message',
  title: 'ผลที่ได้คือ AIMessage',
  language: 'th',
  slideCount: 17,
};

// The Part's one idea: open the AIMessage an invoke returns. A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'message',
      section: 'อ่าน AIMessage',
      title: 'อ่าน AIMessage',
      tagline: 'เปิด object ที่ invoke คืนมา',
      components: ['content', 'usage_metadata', 'response_metadata'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
