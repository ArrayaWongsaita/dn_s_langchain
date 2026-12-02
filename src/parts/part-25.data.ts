import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-25.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 25,
  slug: 'tool-calls',
  title: 'โมเดลขอเรียกเครื่องมือ',
  language: 'th',
  slideCount: 18,
};

// The Part's one idea: `bindTools` tells the model which tools exist; the model only asks, in `tool_calls`.
// A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'calls',
      section: 'โมเดลขอเรียกเครื่องมือ',
      title: 'โมเดลขอเรียกเครื่องมือ',
      tagline: 'ขอได้ ไม่ได้รัน',
      components: ['bindTools', 'AIMessage', 'tool_calls', 'content'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
