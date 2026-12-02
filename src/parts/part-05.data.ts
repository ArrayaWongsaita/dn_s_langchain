import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-05.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 5,
  slug: 'axios-swap',
  title: 'เปลี่ยนไปเรียก TokenMe',
  language: 'th',
  slideCount: 18,
};

// The Part's one topic: the program reads url, model and key from one Provider card, so a new provider is a new card.
export const topics: Topics = {
  topics: [
    {
      id: 'swap',
      section: 'สลับค่าย',
      title: 'สลับค่าย',
      tagline: 'โค้ดเดิม การ์ดใหม่',
      components: ['Provider', 'url', 'model', 'apiKey', 'askChat'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
