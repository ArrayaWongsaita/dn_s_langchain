import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-39.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 39,
  slug: 'load-documents',
  title: 'โหลดเอกสารจากไฟล์',
  language: 'th',
  slideCount: 17,
};

// The Part's one idea: a file becomes a Document, and a Document holds two fields, pageContent and metadata.
// A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'documents',
      section: 'เอกสารของ LangChain',
      title: 'เอกสารของ LangChain',
      tagline: 'ไฟล์หนึ่งกลายเป็น Document หนึ่งอันที่มีสองช่อง',
      components: ['pageContent', 'metadata', 'metadata.source'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
