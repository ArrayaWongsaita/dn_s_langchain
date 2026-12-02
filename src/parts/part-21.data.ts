import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-21.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 21,
  slug: 'swap-provider',
  title: 'สลับผู้ให้บริการใน LangChain',
  language: 'th',
  slideCount: 18,
};

// The Part's one idea: a provider is the model object we hand to the code that calls it, so swapping the provider is
// building another card with the same `invoke` — `ChatOpenAI` with TokenMe's base URL fits where `ChatGroq` was.
// A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'swap',
      section: 'สลับผู้ให้บริการ',
      title: 'สลับผู้ให้บริการ',
      tagline: 'การ์ดอีกใบเข้าไปในช่องเดิม',
      components: ['ChatGroq', 'ChatOpenAI', 'invoke', 'baseURL', 'model', 'apiKey', 'maxTokens'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
