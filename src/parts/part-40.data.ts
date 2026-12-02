import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-40.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 40,
  slug: 'split-text',
  title: 'ตัดเอกสารเป็นชิ้น',
  language: 'th',
  slideCount: 18,
};

// The Part's one idea: a long text is cut into chunks of a size we choose. A Part of one topic has no divider,
// so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'split',
      section: 'ตัดข้อความยาวเป็นชิ้น',
      title: 'ตัดข้อความยาวเป็นชิ้น',
      tagline: 'ข้อความยาวหนึ่งก้อนกลายเป็นชิ้นพอดีๆ ที่ส่งให้โมเดลทีละชิ้นได้',
      components: ['chunkSize', 'splitText', 'splitDocuments'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
