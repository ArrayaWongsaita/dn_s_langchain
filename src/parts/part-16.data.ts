import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-16.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 16,
  slug: 'output-parser',
  title: 'แปลงคำตอบเป็นข้อความ',
  language: 'th',
  slideCount: 16,
};

// The Part's one idea: an output parser turns the AIMessage into the string we want. A Part of one topic has no
// divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'parser',
      section: 'แปลงคำตอบเป็นข้อความ',
      title: 'แปลงคำตอบเป็นข้อความ',
      tagline: 'AIMessage กลายเป็น string',
      components: ['AIMessage', 'StringOutputParser', 'new', 'invoke'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
