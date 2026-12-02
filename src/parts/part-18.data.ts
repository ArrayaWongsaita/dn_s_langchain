import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-18.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 18,
  slug: 'zod-schema',
  title: 'บอกรูปร่างข้อมูลด้วย zod',
  language: 'th',
  slideCount: 17,
};

// The Part's one idea: a zod schema states the shape we want and checks data against it. A Part of one topic has no
// divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'schema',
      section: 'บอกรูปร่างข้อมูลด้วย zod',
      title: 'บอกรูปร่างข้อมูลด้วย zod',
      tagline: 'รูปร่างที่เขียนบอกไว้ แล้วให้มันตรวจให้',
      components: ['z.object', 'z.string', 'z.number', 'z.enum', '.int() .min() .max()', '.describe()', 'safeParse'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
