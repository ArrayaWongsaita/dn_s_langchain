import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-04.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 4,
  slug: 'axios-error',
  title: 'เมื่อเรียกไม่สำเร็จ',
  language: 'th',
  slideCount: 17,
};

// The Part's one topic: a call can end four ways, axios throws on the bad ones, and try/catch takes what it throws.
export const topics: Topics = {
  topics: [
    {
      id: 'failure',
      section: 'เมื่อเรียกไม่สำเร็จ',
      title: 'เมื่อเรียกไม่สำเร็จ',
      tagline: 'สี่ทางที่คำขอไปถึง และวิธีรับ error ที่ถูกโยนออกมา',
      components: ['2xx', 'error.response', 'status', 'undefined', 'try/catch'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
