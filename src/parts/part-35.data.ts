import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-35.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 35,
  slug: 'fake-model-test',
  title: 'เทสต์ agent โดยไม่เรียก API',
  language: 'th',
  slideCount: 17,
};

// The Part's one idea: a fake chat model answers from a script we write, so testing the agent needs no network,
// no key and no money — the same script every run. A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'fake',
      section: 'โมเดลปลอม',
      title: 'โมเดลปลอม',
      tagline: 'ตอบตามสคริปต์ ไม่มีการเรียกเครือข่าย',
      components: ['fakeModel', 'respond', 'tool_calls'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
