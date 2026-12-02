import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-34.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 34,
  slug: 'human-in-the-loop',
  title: 'ให้คนอนุมัติก่อนเรียกเครื่องมือ',
  language: 'th',
  slideCount: 18,
};

// The Part's one idea: a middleware stops the agent in front of a tool that needs a person, and the run goes on with
// that person's decision. A Part of one topic has no divider, so its cover names the topic.
export const topics: Topics = {
  topics: [
    {
      id: 'approval',
      section: 'การหยุดรออนุมัติ',
      title: 'การหยุดรออนุมัติ',
      tagline: 'หยุดก่อนถึงเครื่องมือ แล้วรอคนอนุมัติ',
      components: ['humanInTheLoopMiddleware', 'interruptOn', '__interrupt__', 'Command', 'checkpointer'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
