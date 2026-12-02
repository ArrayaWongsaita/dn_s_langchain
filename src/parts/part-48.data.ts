import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-48.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 48,
  slug: 'rag-chain',
  title: 'ถามตอบจากเอกสาร (RAG)',
  language: 'th',
  slideCount: 17,
};

// The Part's one idea: the RAG chain — question -> retriever -> context -> grounded prompt -> model -> parser — plus the
// one new mechanic that makes it a fork instead of a straight line: the question has to travel two ways. A Part of one
// topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'rag-chain',
      section: 'ต่อ retriever เข้ากับแม่แบบ',
      title: 'ต่อ retriever เข้ากับแม่แบบ',
      tagline: 'คำถาม → retriever → context → แม่แบบ → โมเดล → parser',
      components: ['retriever', 'joinDocs', 'pass-through', 'ragPrompt', 'parser'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
