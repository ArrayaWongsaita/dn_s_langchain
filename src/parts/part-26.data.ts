import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-26.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 26,
  slug: 'tool-result',
  title: 'ส่งผลเครื่องมือกลับไปให้โมเดล',
  language: 'th',
  slideCount: 18,
};

// The Part's one idea: after the model asks for a tool, our code runs it and sends back a ToolMessage carrying the
// call's id; then the model writes the final answer. A Part of one topic has no divider, so its cover names it.
export const topics: Topics = {
  topics: [
    {
      id: 'result',
      section: 'ส่งผลกลับให้โมเดล',
      title: 'ส่งผลกลับให้โมเดล',
      tagline: 'คำขอหนึ่งใบ ผลหนึ่งใบ ต้องมี id เดียวกัน',
      components: ['ToolMessage', 'tool_call_id', 'call.args', '.invoke'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
