// Drawings of Part 30: the agent over the box that keeps its conversation (`MemoryBox`, with its four states) and the
// two conversations side by side, each with its own stack of messages (`TwoThreads`).
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label({ x, y, children, size = 16, fill = INK, anchor = 'middle', mono = false, weight }: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  fill?: string;
  anchor?: 'start' | 'middle' | 'end';
  mono?: boolean;
  weight?: number;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono)' : 'var(--rs-font)'}>
      {children}
    </text>
  );
}

function Frame({ name, width, height, labels, children }: { name: string; width: number; height: number; labels: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" data-figure={name} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={labels}>
      {children}
    </svg>
  );
}

type MemoryState = 'empty' | 'stored' | 'gone' | 'unkeyed';

const MEMORY: Record<MemoryState, { box: string; sub?: string; dashed: boolean; ask?: string; answer: string; tone: 'muted' | 'success' | 'danger'; label: string }> = {
  empty: {
    box: 'ไม่มีที่เก็บ',
    dashed: true,
    ask: 'รอบ 2: ฉันชื่ออะไร',
    answer: 'ตอบ: ไม่ได้บอกชื่อ',
    tone: 'muted',
    label: 'agent ที่ไม่มีที่เก็บ: กล่องใต้ agent ไม่มี รอบสองจึงตอบว่าไม่ได้บอกชื่อ',
  },
  stored: {
    box: 'checkpointer',
    sub: 'ข้อความหลังจบแต่ละขั้น',
    dashed: false,
    ask: 'รอบ 2: ฉันชื่ออะไร',
    answer: 'ตอบ: มะลิ',
    tone: 'success',
    label: 'agent ที่มี checkpointer: กล่องใต้ agent เก็บข้อความไว้ รอบสองจึงตอบชื่อได้',
  },
  gone: {
    box: 'checkpointer',
    sub: 'ว่างหลังรีสตาร์ท',
    dashed: true,
    ask: 'หลังรีสตาร์ท: ฉันชื่ออะไร',
    answer: 'ตอบ: ไม่ได้บอกชื่อ',
    tone: 'muted',
    label: 'MemorySaver อยู่ใน RAM: ปิดโปรแกรมแล้วกล่องว่าง รอบถัดไปจึงไม่รู้จักชื่อ',
  },
  unkeyed: {
    box: 'checkpointer',
    sub: 'thread ไหน?',
    dashed: false,
    answer: 'error ตอน invoke',
    tone: 'danger',
    label: 'มี checkpointer แต่คำขอบอก thread ไม่ครบ: ไม่มี thread_id กล่องจึงไม่รู้จะเก็บของใคร และ invoke ตอบ error',
  },
};

/**
 * The agent and the box under it that keeps the conversation. `state="empty"` no checkpointer (nothing kept),
 * `"stored"` a checkpointer with the messages in it, `"gone"` the same box emptied by a restart, `"unkeyed"` a
 * checkpointer with no `thread_id` to save under. `highlight` lights the agent, the box or the answer of round 2.
 */
export function MemoryBox({ state = 'stored', highlight }: { state?: MemoryState; highlight?: 'agent' | 'box' | 'answer' }) {
  const accent = roleColour('accent');
  const words = MEMORY[state];
  const boxLit = highlight === 'box';
  const answerLit = highlight === 'answer';
  const agentLit = highlight === 'agent';
  const danger = roleColour('danger');
  const success = roleColour('success');
  const answerColour = words.tone === 'success' ? success : words.tone === 'danger' ? danger : MUTED;
  return (
    <Frame name={`memory-box-${state}`} width={460} height={310} labels={words.label}>
      <SketchRect
        seedKey="p30/memory/agent"
        x={140}
        y={12}
        w={180}
        h={54}
        rounded
        stroke={agentLit ? accent : INK}
        strokeWidth={agentLit ? 2.8 : 1.6}
        fill={agentLit ? accent : undefined}
      />
      <Label x={230} y={39} size={18} weight={agentLit ? 600 : undefined}>
        agent
      </Label>
      <SketchArrow
        seedKey="p30/memory/arrow"
        x1={230}
        y1={66}
        x2={230}
        y2={92}
        head={10}
        stroke={words.tone === 'danger' ? danger : boxLit ? accent : MUTED}
        strokeWidth={words.tone === 'danger' || boxLit ? 2.2 : 1.5}
        dashed={state === 'unkeyed'}
      />
      <SketchRect
        seedKey="p30/memory/box"
        x={60}
        y={96}
        w={340}
        h={104}
        rounded
        dashed={words.dashed}
        stroke={boxLit ? accent : state === 'stored' || state === 'unkeyed' ? INK : MUTED}
        strokeWidth={boxLit ? 2.8 : 1.6}
        fill={boxLit ? accent : undefined}
      />
      <Label x={230} y={128} mono={state !== 'empty'} weight={state === 'stored' || state === 'unkeyed' ? 600 : undefined} fill={state === 'stored' || state === 'unkeyed' ? INK : MUTED}>
        {words.box}
      </Label>
      {words.sub ? (
        <Label x={230} y={160} fill={state === 'unkeyed' ? danger : state === 'stored' ? INK : MUTED} weight={state === 'unkeyed' ? 600 : undefined}>
          {words.sub}
        </Label>
      ) : null}
      <SketchRect
        seedKey="p30/memory/card"
        x={60}
        y={216}
        w={340}
        h={76}
        rounded
        stroke={answerLit ? accent : INK}
        strokeWidth={answerLit ? 2.8 : 1.6}
        fill={answerLit ? accent : undefined}
      />
      {words.ask ? (
        <>
          <Label x={80} y={242} anchor="start" fill={MUTED}>
            {words.ask}
          </Label>
          <Label x={80} y={272} anchor="start" fill={answerColour} weight={words.tone !== 'muted' ? 600 : undefined}>
            {words.answer}
          </Label>
        </>
      ) : (
        <Label x={230} y={254} fill={answerColour} weight={600}>
          {words.answer}
        </Label>
      )}
    </Frame>
  );
}

type Note = { type: string; value: string; tone?: 'success' | 'danger' };

const T1: Note[] = [
  { type: 'ผู้ใช้', value: 'ฉันชื่อมะลิ' },
  { type: 'agent', value: 'ยินดีที่ได้รู้จัก' },
  { type: 'ผู้ใช้', value: 'ฉันชื่ออะไร' },
  { type: 'agent', value: 'มะลิ', tone: 'success' },
];

const T2: Note[] = [
  { type: 'ผู้ใช้', value: 'ฉันชื่ออะไร' },
  { type: 'agent', value: 'ไม่ได้บอกชื่อ' },
];

const MIXED: Note[] = [
  { type: 'ผู้ใช้ A', value: 'ฉันชื่อมะลิ' },
  { type: 'agent', value: 'มะลิ' },
  { type: 'ผู้ใช้ B', value: 'ฉันชื่ออะไร' },
  { type: 'agent', value: 'มะลิ', tone: 'danger' },
];

function NoteCard({ note, x, y, w, h, lit }: { note: Note; x: number; y: number; w: number; h: number; lit?: boolean }) {
  const tone = note.tone ? roleColour(note.tone) : undefined;
  const accent = roleColour('accent');
  return (
    <g>
      <SketchRect seedKey={`p30/thread/${x}/${y}`} x={x} y={y} w={w} h={h} rounded roughness={0.9} stroke={tone ?? (lit ? accent : INK)} strokeWidth={tone || lit ? 2.4 : 1.6} fill={lit ? accent : undefined} />
      <Label x={x + 14} y={y + 22} anchor="start" fill={MUTED}>
        {note.type}
      </Label>
      <Label x={x + 14} y={y + 52} anchor="start" fill={tone ?? INK} weight={tone ? 600 : undefined}>
        {note.value}
      </Label>
    </g>
  );
}

/**
 * Two conversations side by side, each with its own stack of messages. `highlight` lights one thread (the one a slide
 * is about). `mode="mixed"` is the mistake: two people in one thread, so the second one gets the first one's answer.
 */
export function TwoThreads({ mode = 'two', highlight }: { mode?: 'two' | 'mixed'; highlight?: 't1' | 't2' }) {
  const accent = roleColour('accent');
  if (mode === 'mixed') {
    return (
      <Frame name="two-threads-mixed" width={460} height={376} labels="สองคนคุยใน thread เดียวกัน: ผู้ใช้ B ถามชื่อ แล้ว agent ตอบชื่อของผู้ใช้ A">
        <Label x={230} y={16} mono weight={600}>
          thread t1 · A + B
        </Label>
        {MIXED.map((note, index) => (
          <NoteCard key={note.type + index} note={note} x={70} y={36 + index * 82} w={320} h={70} />
        ))}
      </Frame>
    );
  }
  return (
    <Frame name="two-threads" width={460} height={376} labels="สอง thread แยกกัน: t1 มีสี่ข้อความจนจำชื่อได้ t2 มีสองข้อความและไม่รู้จักชื่อ">
      {[
        { key: 't1' as const, notes: T1, x: 6, title: 'thread t1' },
        { key: 't2' as const, notes: T2, x: 244, title: 'thread t2' },
      ].map((column) => (
        <g key={column.key}>
          <Label x={column.x + 105} y={16} mono weight={highlight === column.key ? 600 : undefined} fill={highlight === column.key ? accent : INK}>
            {column.title}
          </Label>
          {column.notes.map((note, index) => (
            <NoteCard key={note.type + index} note={note} x={column.x} y={36 + index * 82} w={210} h={70} lit={highlight === column.key} />
          ))}
        </g>
      ))}
    </Frame>
  );
}
