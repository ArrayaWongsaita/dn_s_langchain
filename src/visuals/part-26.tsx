// Drawings of Part 26: the five-step loop (Human → AI asks for the tool → our code runs it → ToolMessage → AI answers),
// the messages array that grows to four cards, the id as a ticket that pairs a call with its result, and the
// ToolMessage card with its two fields.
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

type Step = { key: 'human' | 'call' | 'run' | 'result' | 'final'; type: string; value: string; mono?: boolean };

const RUN_STEPS: Step[] = [
  { key: 'human', type: 'Human', value: '12 บวก 30 ได้เท่าไร' },
  { key: 'call', type: 'AI · tool_calls', value: 'add { a: 12, b: 30 }', mono: true },
  { key: 'run', type: 'โค้ดเรารันเครื่องมือ', value: 'addTool.invoke(call.args) → "42"', mono: true },
  { key: 'result', type: 'ToolMessage', value: 'tool_call_id: "stfrr0jk6"', mono: true },
  { key: 'final', type: 'AI · คำตอบสุดท้าย', value: '"ได้ 42 ครับ"', mono: true },
];

/**
 * The topic's one picture: the five steps of the loop, top to bottom, and which one a slide is about.
 * `highlight="call"` the AI asking, `"run"` our code running the tool, `"result"` the ToolMessage, `"final"` the answer.
 */
export function Loop({ highlight }: { highlight?: Step['key'] }) {
  const accent = roleColour('accent');
  return (
    <Frame name="tool-loop" width={460} height={404} labels="วงจรห้าขั้น: Human ถาม, AI ขอเรียก add, โค้ดเรารันเครื่องมือ, ToolMessage พกผลกับ tool_call_id, AI ตอบ">
      {RUN_STEPS.map((step, index) => {
        const y = 14 + index * 80;
        const lit = highlight === step.key;
        return (
          <g key={step.key}>
            {index > 0 ? (
              <SketchArrow seedKey={`p26/loop/arrow/${step.key}`} x1={230} y1={y - 19} x2={230} y2={y - 6} head={10} stroke={lit ? accent : MUTED} strokeWidth={lit ? 2.4 : 1.4} />
            ) : null}
            <SketchRect
              seedKey={`p26/loop/card/${step.key}`}
              x={8}
              y={y}
              w={444}
              h={58}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.8 : 1.6}
              fill={lit ? accent : undefined}
            />
            <Label x={26} y={y + 17} anchor="start" fill={lit ? INK : MUTED} weight={lit ? 600 : undefined}>
              {step.type}
            </Label>
            <Label x={26} y={y + 45} anchor="start" mono={step.mono} weight={lit ? 600 : undefined}>
              {step.value}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

type ThreadCard = { key: string; type: string; value: string; mono?: boolean };

const THREAD_CARDS: ThreadCard[] = [
  { key: 'human', type: 'Human', value: '12 บวก 30 ได้เท่าไร' },
  { key: 'call', type: 'AI · tool_calls', value: 'add { a: 12, b: 30 }', mono: true },
  { key: 'tool', type: 'ToolMessage', value: 'tool_call_id: "stfrr0jk6"', mono: true },
  { key: 'final', type: 'AI · คำตอบสุดท้าย', value: '"ได้ 42 ครับ"', mono: true },
];

/**
 * The messages array as cards with their position: [0] the question, [1] the AI asking for the tool, [2] the tool's
 * result, [3] the answer the model adds. `highlight` lights one position; `missing` is the mistake of sending the
 * result with no AI card in front of it.
 */
export function Thread({ highlight, missing }: { highlight?: number; missing?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const rows: ({ card: ThreadCard; at: number } | null)[] = missing
    ? [{ card: THREAD_CARDS[0], at: 0 }, null, { card: THREAD_CARDS[2], at: 1 }]
    : THREAD_CARDS.map((card, at) => ({ card, at }));
  const gap = 76;
  return (
    <Frame
      name={missing ? 'messages-missing' : 'messages-array'}
      width={460}
      height={missing ? 248 : 320}
      labels={missing
        ? 'อาเรย์ messages ที่มี Human กับ ToolMessage แต่ไม่มีใบ AI ที่ขอเครื่องมือ'
        : 'อาเรย์ messages สี่ใบ: Human, AI ที่ขอเครื่องมือ, ToolMessage, AI ที่ตอบ'}
    >
      {rows.map((row, index) => {
        const y = 16 + index * gap;
        if (!row) {
          return (
            <g key="hole">
              <SketchRect seedKey="p26/thread/hole" x={56} y={y} w={396} h={60} rounded stroke={danger} strokeWidth={2.4} dashed />
              <Label x={254} y={y + 30} fill={danger} weight={600}>
                ไม่มีใบ AI ที่ขอเครื่องมือ
              </Label>
            </g>
          );
        }
        const { card, at } = row;
        const lit = highlight === at;
        return (
          <g key={card.key}>
            <Label x={40} y={y + 30} anchor="end" mono fill={MUTED}>
              [{at}]
            </Label>
            <SketchRect
              seedKey={`p26/thread/card/${card.key}`}
              x={56}
              y={y}
              w={396}
              h={60}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.8 : 1.6}
              fill={lit ? accent : undefined}
            />
            <Label x={72} y={y + 19} anchor="start" fill={lit ? INK : MUTED} weight={lit ? 600 : undefined}>
              {card.type}
            </Label>
            <Label x={72} y={y + 47} anchor="start" mono={card.mono} weight={lit ? 600 : undefined}>
              {card.value}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

/**
 * The id as a ticket number: the call and its result carry the same number and pair up. `mode="mismatch"` is the
 * mistake, where the result carries another call's number.
 */
export function Ticket({ mode = 'match' }: { mode?: 'match' | 'mismatch' }) {
  const success = roleColour('success');
  const danger = roleColour('danger');
  const match = mode === 'match';
  const colour = match ? success : danger;
  const left = 'stfrr0jk6';
  const right = match ? 'stfrr0jk6' : 'k9x2m4p7';
  const halves = [
    { key: 'call', label: 'คำขอ', x: 8, value: left },
    { key: 'result', label: 'ผลของเครื่องมือ', x: 256, value: right },
  ];
  return (
    <Frame name="ticket" width={460} height={212} labels={match ? 'คำขอกับผลพกเลข stfrr0jk6 เท่ากัน จึงจับคู่กัน' : 'คำขอมีเลข stfrr0jk6 แต่ผลมีเลข k9x2m4p7 ไม่ตรงกัน'}>
      {halves.map((half) => (
        <g key={half.key}>
          <Label x={half.x} y={16} anchor="start" fill={MUTED}>
            {half.label}
          </Label>
          <SketchRect seedKey={`p26/ticket/${half.key}`} x={half.x} y={30} w={196} h={112} rounded stroke={colour} strokeWidth={2.2} />
          <Label x={half.x + 16} y={60} anchor="start" mono fill={MUTED}>
            id
          </Label>
          <Label x={half.x + 16} y={104} anchor="start" mono weight={600}>
            {half.value}
          </Label>
        </g>
      ))}
      <Label x={230} y={86} size={24} fill={colour} weight={600}>
        {match ? '=' : '≠'}
      </Label>
      <Label x={230} y={184} fill={colour} weight={600}>
        {match ? 'จับคู่ด้วยเลขนี้' : 'ไม่ตรงกัน'}
      </Label>
    </Frame>
  );
}

/** The ToolMessage on its own: a message of type tool with the tool's result in `content` and the call's id. */
export function ResultCard() {
  const rows = [
    { key: 'type', value: '"tool"' },
    { key: 'content', value: '"42"' },
    { key: 'tool_call_id', value: '"stfrr0jk6"' },
  ];
  return (
    <Frame name="tool-message" width={460} height={240} labels="ToolMessage ชนิด tool มี content เป็นผลของเครื่องมือ 42 และ tool_call_id เป็นเลขของคำขอ">
      <SketchRect seedKey="p26/toolmsg/card" x={8} y={18} w={444} h={204} rounded stroke={INK} />
      {rows.map((row, index) => (
        <g key={row.key}>
          <Label x={28} y={62 + index * 58} anchor="start" mono fill={MUTED}>
            {row.key}
          </Label>
          <Label x={190} y={62 + index * 58} anchor="start" mono>
            {row.value}
          </Label>
        </g>
      ))}
    </Frame>
  );
}
