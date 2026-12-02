import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-32.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 32,
  slug: 'first-middleware',
  title: 'middleware ตัวแรก',
  language: 'th',
  slideCount: 18,
};

// The Part's one idea: a middleware is a hook the agent calls at a point of its loop. A Part of one topic has no
// divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'middleware',
      section: 'middleware',
      title: 'middleware',
      tagline: 'hook ที่จังหวะต่าง ๆ ของ agent loop',
      components: ['createMiddleware', 'name', 'beforeModel', 'state', 'middleware: [...]'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
