import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-36.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 36,
  slug: 'embed-text',
  title: 'ข้อความเป็นตัวเลข',
  language: 'th',
  slideCount: 16,
};

// The Part's one idea: an embedding model turns a sentence into a vector of numbers that stands for its meaning.
// A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'embed',
      section: 'เวกเตอร์ของความหมาย',
      title: 'เวกเตอร์ของความหมาย',
      tagline: 'ประโยคหนึ่งกลายเป็นเลข 768 ตัวที่แทนความหมายของมัน',
      components: ['GoogleGenerativeAIEmbeddings', 'outputDimensionality', 'embedQuery'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
