import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-31.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 31,
  slug: 'memory-postgres',
  title: 'เก็บความจำใน Postgres',
  language: 'th',
  slideCount: 17,
};

// The Part's one idea: the same agent, with its checkpointer's store moved from the process's RAM to Postgres. A Part
// of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'postgres',
      section: 'ความจำใน Postgres',
      title: 'ความจำใน Postgres',
      tagline: 'PostgresSaver เก็บลงตาราง · thread_id เดิมจึงเจอ',
      components: ['PostgresSaver', 'fromConnString(connString)', 'setup()', 'thread_id', 'end()'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
