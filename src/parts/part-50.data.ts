import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-50.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 50,
  slug: 'rag-agent',
  title: 'agent ค้นเอกสารเอง',
  language: 'th',
  slideCount: 17,
};

// The Part's one idea: the search becomes a tool the agent chooses to call. A Part of one topic has no divider, so its
// cover names it and carries its picture.
export const topics: Topics = {
  topics: [
    {
      id: 'agentic-rag',
      section: 'agent ค้นเอกสารเอง',
      title: 'agent ค้นเอกสารเอง',
      tagline: 'agent เลือกเองว่าจะค้นหรือตอบ',
      components: ['card', 'description', 'schema', 'store', 'agent'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
