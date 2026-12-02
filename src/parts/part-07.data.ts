import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-07.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 7,
  slug: 'first-invoke',
  title: 'เรียกโมเดลครั้งแรกด้วย LangChain',
  language: 'th',
  slideCount: 17,
};

// The Part's one topic: LangChain's first call. A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'invoke',
      section: 'ChatGroq กับ invoke',
      title: 'ChatGroq กับ invoke',
      tagline: 'หนึ่งบรรทัดแทนคำขอทั้งก้อน',
      components: ['model', 'invoke', 'aimessage'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
