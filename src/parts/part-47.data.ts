import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-47.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 47,
  slug: 'retriever',
  title: 'ห่อการค้นไว้เป็น retriever',
  language: 'th',
  slideCount: 16,
};

// The Part's one idea: `store.asRetriever({ k })` wraps the store's search into a runnable that takes a question and
// returns Documents. A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'retriever',
      section: 'ห่อการค้นเป็น retriever',
      title: 'ห่อการค้นเป็น retriever',
      tagline: 'store + asRetriever = runnable ที่รับคำถามแล้วคืน Document[]',
      components: ['store', 'asRetriever', 'k', 'invoke', 'context'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
