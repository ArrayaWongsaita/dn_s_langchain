import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-17.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 17,
  slug: 'chain-pipe',
  title: 'ต่อเป็น chain',
  language: 'th',
  slideCount: 17,
};

// The Part's one idea: `.pipe` joins the prompt, the model and the parser into one chain, invoked once with the
// template's values. A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'chain',
      section: 'ต่อเป็น chain',
      title: 'ต่อเป็น chain',
      tagline: 'สามขั้นต่อกันเป็นสายเดียว เรียกครั้งเดียว',
      components: ['prompt', 'model', 'parser', '.pipe', 'invoke'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
