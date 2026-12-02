import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-03.playground';

export const meta: PartMeta = {
  course: 'langchain-ts',
  part: 3,
  slug: 'axios-roles',
  title: 'role ใน JSON ที่ส่งไป',
  language: 'th',
  slideCount: 17,
};

// The Part's one topic: one message is a role and a content, and the list has an order.
export const topics: Topics = {
  topics: [
    {
      id: 'roles',
      section: 'ข้อความกับ role',
      title: 'ข้อความกับ role',
      tagline: 'การ์ดหนึ่งใบมี role กับ content',
      components: ['role', 'content', 'user', 'system', 'messages'],
    },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
