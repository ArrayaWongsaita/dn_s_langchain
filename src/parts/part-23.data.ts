import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-23.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 23,
  slug: 'init-chat-model',
  title: 'เลือกโมเดลจากชื่อ',
  language: 'th',
  slideCount: 16,
};

// The Part's one idea: `initChatModel("provider:model")` builds a chat model from a string id, so the provider is data
// in the code instead of a line of import. A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'pick',
      section: 'เลือกโมเดลจากชื่อ',
      title: 'เลือกโมเดลจากชื่อ',
      tagline: 'ค่ายอยู่ในข้อความ ไม่ใช่ใน import',
      components: ['initChatModel', '"ค่าย:ชื่อโมเดล"', 'ChatGroq', '@langchain/groq', 'maxTokens', 'process.env'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
