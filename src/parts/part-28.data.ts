import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-28.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 28,
  slug: 'agent-trace',
  title: 'อ่านขั้นตอนที่ agent ทำ',
  language: 'th',
  slideCount: 16,
};

// The Part's one idea: the `messages` an agent returns are the trace of the whole run, and reading `type`, `content`
// and `tool_calls` says what happened. A Part of one topic has no divider, so its cover names the topic.
export const topics: Topics = {
  topics: [
    {
      id: 'trace',
      section: 'trace ของ agent',
      title: 'trace ของ agent',
      tagline: 'messages ที่ agent คืนมาคือลำดับที่มันทำ',
      components: ['type', 'content', 'tool_calls'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
