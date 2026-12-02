import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-20.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 20,
  slug: 'stream',
  title: 'ตอบทีละคำ',
  language: 'th',
  slideCount: 16,
};

// The Part's one idea: `model.stream` hands the answer over in chunks while the model is still writing, and
// `for await` takes one chunk per pass. A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'stream',
      section: 'ตอบทีละคำ',
      title: 'ตอบทีละคำ',
      tagline: 'คำตอบมาทีละชิ้น อ่านได้ตั้งแต่ชิ้นแรก',
      components: ['model.stream', 'chunk', 'for await'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
