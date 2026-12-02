import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-29.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 29,
  slug: 'agent-structured-output',
  title: 'agent ตอบเป็น object',
  language: 'th',
  slideCount: 16,
};

// The Part's one idea: give the agent a schema as `responseFormat` and its final answer arrives as an object in
// `structuredResponse`. A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'object',
      section: 'คำตอบสุดท้ายเป็น object',
      title: 'คำตอบสุดท้ายเป็น object',
      tagline: 'schema เติมตอนจบ แล้วอ่านค่าได้ตรงๆ',
      components: ['responseFormat', 'structuredResponse', '.result'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
