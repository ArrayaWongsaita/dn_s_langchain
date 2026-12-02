import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-38.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 38,
  slug: 'semantic-rank',
  title: 'ค้นด้วยความหมาย',
  language: 'th',
  slideCount: 17,
};

// The Part's one idea: search by meaning — embed the documents once, embed the question, score every document with
// cosine similarity, sort and keep the first k. A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'rank',
      section: 'ค้นด้วยความหมาย',
      title: 'ค้นด้วยความหมาย',
      tagline: 'embed เอกสารครั้งเดียว แล้วจัดอันดับด้วย cosine similarity',
      components: ['embedDocuments', 'embedQuery', 'cosineSimilarity', 'top k'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
