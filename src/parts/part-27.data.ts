import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-27.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 27,
  slug: 'agent',
  title: 'agent วนใช้เครื่องมือเอง',
  language: 'th',
  slideCount: 17,
};

// The Part's one idea: createAgent({ model, tools }) automates the loop of chapter 26 — ask, run the tool, feed the
// result back — until the model answers. A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'agent',
      section: 'agent',
      title: 'agent วนเครื่องมือเอง',
      tagline: 'ถาม → ใช้เครื่องมือ → ถามใหม่ จนโมเดลตอบ',
      components: ['createAgent', 'model', 'tools', 'messages'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
