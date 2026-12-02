import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-10.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 10,
  slug: 'history',
  title: 'โมเดลไม่จำอะไรเลย',
  language: 'th',
  slideCount: 16,
};

// The Part's one topic: the model remembers nothing, so the conversation is an array we keep and send whole.
export const topics: Topics = {
  topics: [
    {
      id: 'history',
      section: 'ประวัติบทสนทนา',
      title: 'ประวัติบทสนทนา',
      tagline: 'กองข้อความที่เราส่งไปทุกครั้ง',
      components: ['HumanMessage', 'AIMessage', 'array'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
