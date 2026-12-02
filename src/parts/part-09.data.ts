import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-09.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 9,
  slug: 'messages',
  title: 'คลาสของข้อความ',
  language: 'th',
  slideCount: 17,
};

// The Part's one topic: a message is an object built from a class, and the class is what sets its role.
export const topics: Topics = {
  topics: [
    {
      id: 'messages',
      section: 'ข้อความแบบคลาส',
      title: 'ข้อความแบบคลาส',
      tagline: 'คลาสแทน { role, content }',
      components: ['SystemMessage', 'HumanMessage', 'type', 'content'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
