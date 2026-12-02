import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-02.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 2,
  slug: 'axios-read-reply',
  title: 'อ่านคำตอบจาก JSON',
  language: 'th',
  slideCount: 17,
};

// The Part's one topic: the walk from the top of the JSON down to the model's text.
export const topics: Topics = {
  topics: [
    {
      id: 'path',
      section: 'เดินลงไปในก้อน JSON',
      title: 'เดินลงไปในก้อน JSON',
      tagline: 'จากก้อน JSON ถึงข้อความของโมเดล',
      components: ['choices', 'array', '[0]', 'message', 'content'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
