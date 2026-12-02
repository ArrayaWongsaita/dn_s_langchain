import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-06.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 6,
  slug: 'axios-fallback',
  title: 'ลอง Groq ก่อน พังแล้วลอง TokenMe',
  language: 'th',
  slideCount: 16,
};

// The Part's one topic: try the providers in order and hand the question to the next one when a provider fails.
export const topics: Topics = {
  topics: [
    {
      id: 'fallback',
      section: 'ตัวสำรอง',
      title: 'ตัวสำรอง',
      tagline: 'ลองตามลำดับจนมีรายที่ตอบ',
      components: ['Provider.name', 'providers', 'askChat', 'FallbackResult', 'usedProvider'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
