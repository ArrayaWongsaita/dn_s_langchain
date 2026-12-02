import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-13.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 13,
  slug: 'max-tokens',
  title: 'จำกัดความยาวคำตอบ',
  language: 'th',
  slideCount: 15,
};

// The Part's one topic: a cap on the answer, and the reason the model stopped that tells you whether it was cut.
export const topics: Topics = {
  topics: [
    {
      id: 'max-tokens',
      section: 'เพดานความยาว',
      title: 'เพดานความยาว',
      tagline: 'เพดานที่เราตั้ง คำตอบหยุดตรงนั้น',
      components: ['maxTokens', 'finish_reason', 'length', 'stop'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
