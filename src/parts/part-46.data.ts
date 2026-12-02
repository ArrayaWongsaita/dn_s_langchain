import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-46.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 46,
  slug: 'grounded-prompt',
  title: 'ให้โมเดลตอบจากเอกสารที่เราวางให้',
  language: 'th',
  slideCount: 17,
};

// The Part's one idea: the text of our document travels in the request as the context, with a rule that answers come
// from it only. A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'context',
      section: 'บริบทในคำขอ',
      title: 'บริบทในคำขอ',
      tagline: 'ประโยคจากเอกสารของเราที่วางลงในคำขอ พร้อมกฎว่าตอบจากมันเท่านั้น',
      components: ['system', 'บริบท', 'คำถาม', 'ไม่ทราบ'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
