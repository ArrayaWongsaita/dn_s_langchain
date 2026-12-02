import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-24.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 24,
  slug: 'tool-define',
  title: 'นิยามเครื่องมือ',
  language: 'th',
  slideCount: 18,
};

// The Part's one idea: a tool is an ordinary function plus a name, a description and a zod schema, wrapped by `tool()`.
// A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'tool',
      section: 'นิยามเครื่องมือ',
      title: 'นิยามเครื่องมือ',
      tagline: 'ฟังก์ชันหนึ่งตัว บวกป้ายสามใบ',
      components: ['tool()', 'name', 'description', 'schema', '.invoke'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
