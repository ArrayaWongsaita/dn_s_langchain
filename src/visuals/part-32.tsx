// Drawings of Part 32: the agent loop with the gates a middleware hangs its hooks on, the state a hook receives, the
// middleware layers around a model call, the two model calls of one request, the two mistakes (a middleware without a
// name, a hook that edits state instead of returning the change) and the jobs middleware is used for.
import type { ReactNode } from 'react';
import { roleColour, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';
/** The text a slide is not about: pale enough that the lit part is the only dark thing on the picture. */
const DIM = '#a9a9a9';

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

function Frame({ name, height = 330, labels, children }: { name: string; height?: number; labels: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" data-figure={name} viewBox={`0 0 460 ${height}`} role="img" aria-label={labels}>
      {children}
    </svg>
  );
}

/** A hand-drawn tick or cross, for the right and the wrong way of doing something. */
function Mark({ at, colour, good }: { at: [number, number]; colour: string; good: boolean }) {
  const [x, y] = at;
  return good ? (
    <g>
      <SketchLine seedKey={`p32/mark/ok/${x}`} x1={x - 7} y1={y} x2={x - 2} y2={y + 6} stroke={colour} strokeWidth={2.6} />
      <SketchLine seedKey={`p32/mark/ok2/${x}`} x1={x - 2} y1={y + 6} x2={x + 8} y2={y - 7} stroke={colour} strokeWidth={2.6} />
    </g>
  ) : (
    <g>
      <SketchLine seedKey={`p32/mark/no/${x}`} x1={x - 7} y1={y - 7} x2={x + 7} y2={y + 7} stroke={colour} strokeWidth={2.6} />
      <SketchLine seedKey={`p32/mark/no2/${x}`} x1={x + 7} y1={y - 7} x2={x - 7} y2={y + 7} stroke={colour} strokeWidth={2.6} />
    </g>
  );
}

type Hook = 'beforeModel' | 'afterModel' | 'wrapModelCall' | 'wrapToolCall';

/**
 * The Part's one picture: the agent loop with the gates a middleware hangs its hooks on. The model sits above the tools,
 * and each call site has a gate on the arrow that enters or leaves it (`beforeModel`, `afterModel`) and a dashed frame
 * around the call itself (`wrapModelCall`, `wrapToolCall`). `highlight` lights the one hook a slide is about and pales
 * the rest; with no highlight every gate is drawn in ink.
 */
export function AgentGates({ highlight }: { highlight?: Hook }) {
  const accent = roleColour('accent');
  const on = (hook: Hook) => highlight === hook;
  const faded = (hook: Hook) => highlight !== undefined && highlight !== hook;
  const tint = (hook: Hook) => (on(hook) ? accent : faded(hook) ? DIM : INK);
  const text = (hook: Hook) => (faded(hook) ? DIM : on(hook) ? accent : INK);
  const weight = (hook: Hook) => (on(hook) ? 600 : undefined);
  return (
    <Frame
      name={`agent-gates-${highlight ?? 'all'}`}
      labels="ลูปของ agent: โมเดลอยู่บน เครื่องมืออยู่ล่าง ประตู beforeModel กับ afterModel อยู่บนลูกศร และมีกรอบเส้นประ wrapModelCall กับ wrapToolCall รอบการเรียกแต่ละอัน"
    >
      <SketchRect seedKey="p32/gates/model-frame" x={120} y={46} w={220} h={80} rounded dashed stroke={tint('wrapModelCall')} strokeWidth={on('wrapModelCall') ? 2.6 : 1.4} />
      <Label x={230} y={32} mono fill={text('wrapModelCall')} weight={weight('wrapModelCall')}>
        wrapModelCall
      </Label>
      <SketchRect seedKey="p32/gates/model" x={136} y={60} w={188} h={52} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={230} y={86} size={19}>
        โมเดล
      </Label>

      <SketchRect seedKey="p32/gates/tools-frame" x={120} y={204} w={220} h={80} rounded dashed stroke={tint('wrapToolCall')} strokeWidth={on('wrapToolCall') ? 2.6 : 1.4} />
      <Label x={230} y={298} mono fill={text('wrapToolCall')} weight={weight('wrapToolCall')}>
        wrapToolCall
      </Label>
      <SketchRect seedKey="p32/gates/tools" x={136} y={218} w={188} h={52} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={230} y={244} size={19}>
        เครื่องมือ
      </Label>

      <SketchLine seedKey="p32/gates/up" x1={170} y1={204} x2={170} y2={130} stroke={MUTED} strokeWidth={1.6} />
      <SketchLine seedKey="p32/gates/up-head-a" x1={170} y1={126} x2={162} y2={140} stroke={MUTED} strokeWidth={1.6} />
      <SketchLine seedKey="p32/gates/up-head-b" x1={170} y1={126} x2={178} y2={140} stroke={MUTED} strokeWidth={1.6} />
      <SketchLine seedKey="p32/gates/down" x1={290} y1={126} x2={290} y2={200} stroke={MUTED} strokeWidth={1.6} />
      <SketchLine seedKey="p32/gates/down-head-a" x1={290} y1={204} x2={282} y2={190} stroke={MUTED} strokeWidth={1.6} />
      <SketchLine seedKey="p32/gates/down-head-b" x1={290} y1={204} x2={298} y2={190} stroke={MUTED} strokeWidth={1.6} />

      <SketchRect seedKey="p32/gates/before" x={161} y={157} w={18} h={18} rounded stroke={tint('beforeModel')} strokeWidth={on('beforeModel') ? 2.6 : 1.6} fill={on('beforeModel') ? accent : undefined} />
      <Label x={152} y={166} anchor="end" mono fill={text('beforeModel')} weight={weight('beforeModel')}>
        beforeModel
      </Label>
      <SketchRect seedKey="p32/gates/after" x={281} y={157} w={18} h={18} rounded stroke={tint('afterModel')} strokeWidth={on('afterModel') ? 2.6 : 1.6} fill={on('afterModel') ? accent : undefined} />
      <Label x={308} y={166} anchor="start" mono fill={text('afterModel')} weight={weight('afterModel')}>
        afterModel
      </Label>
    </Frame>
  );
}

const STATE_CARDS = [
  { type: 'Human', body: '12 บวก 30' },
  { type: 'AI', body: 'tool_calls: add' },
  { type: 'Tool', body: '"42"' },
];

/** What one hook call receives: `state`, with `messages` inside it — three messages by the second model call. */
export function StateCards() {
  return (
    <Frame name="state-cards" height={300} labels="state มี messages ข้างใน เป็นการ์ดสามใบ Human ถาม, AI ขอเรียก add, Tool คืน 42 และ length เท่ากับ 3">
      <SketchRect seedKey="p32/state/box" x={12} y={12} w={436} h={262} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={28} y={36} anchor="start" mono>
        state
      </Label>
      <Label x={28} y={66} anchor="start" mono fill={MUTED}>
        messages
      </Label>
      {STATE_CARDS.map((card, index) => {
        const y = 84 + index * 52;
        return (
          <g key={card.type}>
            <SketchRect seedKey={`p32/state/card/${index}`} x={28} y={y} w={404} h={44} rounded stroke={MUTED} strokeWidth={1.4} />
            <Label x={44} y={y + 22} anchor="start" mono fill={MUTED}>
              {`[${index}]`}
            </Label>
            <Label x={92} y={y + 22} anchor="start">
              {card.type}
            </Label>
            <Label x={188} y={y + 22} anchor="start" mono>
              {card.body}
            </Label>
          </g>
        );
      })}
      <Label x={230} y={252} mono fill={MUTED}>
        length = 3
      </Label>
    </Frame>
  );
}

/** Several middleware wrapping one model call: the first in the array is the outermost layer. */
export function Onion() {
  return (
    <Frame name="middleware-onion" height={330} labels="middleware สองตัวห่อการเรียกโมเดลซ้อนกันเป็นชั้น โดย middleware ตัวแรกใน array อยู่ชั้นนอกสุด">
      <SketchRect seedKey="p32/onion/outer" x={12} y={24} w={436} h={268} rounded stroke={roleColour('accent')} strokeWidth={2} />
      <Label x={32} y={54} anchor="start" mono>
        middleware[0]
      </Label>
      <SketchRect seedKey="p32/onion/inner" x={56} y={76} w={348} h={172} rounded stroke={roleColour('accent')} strokeWidth={1.6} />
      <Label x={76} y={104} anchor="start" mono>
        middleware[1]
      </Label>
      <SketchRect seedKey="p32/onion/call" x={104} y={132} w={252} h={72} rounded stroke={INK} strokeWidth={1.8} fill={roleColour('neutral')} />
      <Label x={230} y={168} size={19}>
        เรียกโมเดล
      </Label>
    </Frame>
  );
}

const CALLS = [
  {
    title: 'เรียกโมเดลครั้งที่ 1',
    log: '→ เรียกโมเดล (มี 1 ข้อความ)',
    note: 'messages ยังมีแค่คำถาม',
  },
  {
    title: 'ระหว่างสองครั้ง',
    log: 'โมเดลขอเรียก add · เครื่องมือคืน "42"',
    note: 'เพิ่มเข้ามาอีก 2 ใบ',
  },
  {
    title: 'เรียกโมเดลครั้งที่ 2',
    log: '→ เรียกโมเดล (มี 3 ข้อความ)',
    note: 'คำถาม + คำขอเรียก + ผล',
  },
];

/** The two model calls of one request, each with the line the logger printed at it and what was in `messages`. */
export function CallTrace() {
  return (
    <Frame name="call-trace" height={356} labels="คำขอเดียวมีการเรียกโมเดลสองครั้ง: ครั้งแรก messages มี 1 ข้อความ ครั้งที่สองมี 3 ข้อความ เพราะโมเดลขอเรียก add แล้วเครื่องมือคืน 42 ระหว่างนั้น">
      {CALLS.map((call, index) => {
        const y = 12 + index * 116;
        const middle = index === 1;
        return (
          <g key={call.title}>
            <SketchRect
              seedKey={`p32/trace/card/${index}`}
              x={16}
              y={y}
              w={428}
              h={100}
              rounded
              stroke={middle ? MUTED : INK}
              strokeWidth={middle ? 1.4 : 1.8}
              fill={middle ? undefined : roleColour('accent')}
            />
            <Label x={36} y={y + 24} anchor="start" size={17} fill={middle ? MUTED : INK} weight={middle ? undefined : 600}>
              {call.title}
            </Label>
            <Label x={36} y={y + 54} anchor="start" mono fill={middle ? INK : roleColour('accent')}>
              {call.log}
            </Label>
            <Label x={36} y={y + 80} anchor="start" fill={MUTED}>
              {call.note}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

const NO_NAME = ['createMiddleware({', '  beforeModel: (state) => { … }', '})'];
const WITH_NAME = ['createMiddleware({', '  name: "TimingMiddleware",', '  beforeModel: (state) => { … }'];

/** The mistake of a middleware without a `name`: the config TypeScript demands, drawn next to the one that has it. */
export function NameGate() {
  const success = roleColour('success');
  const danger = roleColour('danger');
  return (
    <Frame name="name-gate" height={300} labels="บน: createMiddleware ที่มี name ผ่าน; ล่าง: createMiddleware ที่ไม่มี name ถูกฟ้องว่าผิด">
      <SketchRect seedKey="p32/name/with" x={16} y={10} w={428} h={128} rounded stroke={success} strokeWidth={2} fill={success} />
      <Label x={36} y={36} anchor="start" size={17} fill={success} weight={600}>
        มี name
      </Label>
      {WITH_NAME.map((line, index) => (
        <Label key={line} x={36} y={64 + index * 26} anchor="start" mono>
          {line}
        </Label>
      ))}
      <Mark at={[408, 36]} colour={success} good />

      <SketchRect seedKey="p32/name/without" x={16} y={156} w={428} h={128} rounded stroke={danger} strokeWidth={2} fill={danger} />
      <Label x={36} y={182} anchor="start" size={17} fill={danger} weight={600}>
        ไม่มี name
      </Label>
      {NO_NAME.map((line, index) => (
        <Label key={line} x={36} y={210 + index * 26} anchor="start" mono>
          {line}
        </Label>
      ))}
      <Mark at={[408, 182]} colour={danger} good={false} />
    </Frame>
  );
}

/** The right way a hook changes state (it returns the new value) beside the wrong one (it edits state in place). */
export function ReturnGate() {
  const success = roleColour('success');
  const danger = roleColour('danger');
  return (
    <Frame name="return-gate" height={310} labels="บน: hook คืนค่าใหม่กลับเข้า state; ล่าง: hook แก้ state ตรง ๆ จึงไม่มีอะไรถูกบันทึก">
      <Mark at={[230, 26]} colour={success} good />
      <SketchRect seedKey="p32/return/hook-ok" x={16} y={48} w={92} h={56} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={62} y={76} mono>
        hook
      </Label>
      <SketchRect seedKey="p32/return/chip-ok" x={128} y={40} w={124} h={72} rounded stroke={success} strokeWidth={2.2} fill={success} />
      <Label x={190} y={76} fill={INK}>
        คืนค่าใหม่
      </Label>
      <SketchRect seedKey="p32/return/state-ok" x={272} y={48} w={172} h={56} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={358} y={76} mono>
        state
      </Label>
      <SketchLine seedKey="p32/return/arrow-ok-a" x1={110} y1={76} x2={124} y2={76} stroke={MUTED} strokeWidth={1.6} />
      <SketchLine seedKey="p32/return/arrow-ok-b" x1={254} y1={76} x2={268} y2={76} stroke={MUTED} strokeWidth={1.6} />

      <Mark at={[230, 176]} colour={danger} good={false} />
      <SketchRect seedKey="p32/return/hook-no" x={16} y={198} w={92} h={56} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={62} y={226} mono>
        hook
      </Label>
      <SketchRect seedKey="p32/return/chip-no" x={128} y={190} w={124} h={72} rounded stroke={danger} strokeWidth={2.2} fill={danger} />
      <Label x={190} y={226} fill={INK}>
        แก้ตรง ๆ
      </Label>
      <SketchRect seedKey="p32/return/state-no" x={272} y={198} w={172} h={56} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={358} y={226} mono>
        state
      </Label>
      <SketchLine seedKey="p32/return/arrow-no-a" x1={110} y1={226} x2={124} y2={226} stroke={MUTED} strokeWidth={1.6} />
      <SketchLine seedKey="p32/return/arrow-no-b" x1={254} y1={226} x2={268} y2={226} stroke={MUTED} strokeWidth={1.6} />
    </Frame>
  );
}

const USES = [
  { title: 'log', note: 'บันทึกทุกครั้ง' },
  { title: 'จำกัดจำนวนครั้ง', note: 'กันใช้เกิน' },
  { title: 'ย่อประวัติ', note: 'บท 33' },
  { title: 'รอคนอนุมัติ', note: 'บท 34' },
];

/** The jobs middleware is used for, four cards: logging, a call limit, summarising history, waiting for a person. */
export function Uses() {
  return (
    <Frame name="middleware-uses" height={300} labels="สี่งานที่ middleware ใช้ทำ: log ทุกครั้ง, จำกัดจำนวนครั้ง, ย่อประวัติในบท 33, รอคนอนุมัติในบท 34">
      {USES.map((use, index) => {
        const x = 16 + (index % 2) * 224;
        const y = 16 + Math.floor(index / 2) * 140;
        return (
          <g key={use.title}>
            <SketchRect seedKey={`p32/uses/${index}`} x={x} y={y} w={204} h={124} rounded stroke={INK} strokeWidth={1.6} />
            <Label x={x + 24} y={y + 40} anchor="start" weight={600}>
              {use.title}
            </Label>
            <Label x={x + 24} y={y + 82} anchor="start" fill={MUTED}>
              {use.note}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}
