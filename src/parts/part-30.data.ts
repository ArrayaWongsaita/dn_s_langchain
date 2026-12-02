import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-30.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 30,
  slug: 'agent-memory',
  title: 'agent จำบทสนทนา',
  language: 'th',
  slideCount: 18,
};

// The Part's one idea: a checkpointer plus a thread_id, and the agent remembers the earlier turns of that thread. A Part
// of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'memory',
      section: 'ความจำของ agent',
      title: 'ความจำของ agent',
      tagline: 'checkpointer เก็บให้ thread_id บอกว่าเรื่องไหน',
      components: ['checkpointer', 'new MemorySaver()', 'thread_id', 'configurable'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
