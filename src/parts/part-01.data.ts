import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-01.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 1,
  slug: 'axios-call',
  title: 'เรียกโมเดลด้วย HTTP ธรรมดา',
  language: 'th',
  slideCount: 19,
};

// The Part's two topics, in the order they run: the request and the reply.
export const topics: Topics = {
  topics: [
    { id: 'request', section: 'คำขอที่ส่งไป', title: 'คำขอที่ส่งไป', tagline: 'หนึ่งคำขอมีสามส่วน', components: ['url', 'header', 'body'] },
    { id: 'reply', section: 'คำตอบที่ได้กลับมา', title: 'คำตอบที่ได้กลับมา', tagline: 'ได้ JSON ก้อนหนึ่ง ไม่ใช่ข้อความ', components: ['object'] },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
