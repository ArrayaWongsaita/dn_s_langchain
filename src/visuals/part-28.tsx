// Drawings of Part 28: the trace an agent returns — the four messages in the order they happened, each card showing
// its `type` and its fields, plus the ways beginners misread a trace: a tool that threw came back as a `tool`
// message, and the `ai` message that asked for the tool has an empty `content`.
import type { ReactNode } from 'react';
import { roleColour, SketchEllipse, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';
/** The text a slide is not about: pale enough that the lit field is the only dark thing on the picture. */
const DIM = '#a9a9a9';

/** The part of the trace a slide is about: the answer, a field, or one of the two mistakes. `all` lights nothing. */
type Mode = 'all' | 'answer' | 'type' | 'content' | 'calls' | 'error' | 'empty';

type Kind = 'human' | 'ai' | 'tool';
type Line = { key: string; text: string };
type Card = { key: 'human' | 'call' | 'tool' | 'answer'; kind: Kind; lines: Line[] };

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

function Frame({ name, height, labels, children }: { name: string; height: number; labels: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" data-figure={name} viewBox={`0 0 460 ${height}`} role="img" aria-label={labels}>
      {children}
    </svg>
  );
}

/** The four messages of one run, as `example()` prints them. `error` and `empty` change the one card a slide is about. */
function cards(mode: Mode): Card[] {
  const tool: Card = mode === 'error'
    ? { key: 'tool', kind: 'tool', lines: [{ key: 'status', text: 'status: "error"' }, { key: 'content', text: 'content: "Error: …"' }] }
    : { key: 'tool', kind: 'tool', lines: [{ key: 'content', text: 'content: "42"' }] };
  const answer: Card = mode === 'error'
    ? { key: 'answer', kind: 'ai', lines: [{ key: 'content', text: 'content: "…"' }] }
    : { key: 'answer', kind: 'ai', lines: [{ key: 'content', text: 'content: "12 บวก 30 เท่ากับ 42 ครับ"' }] };
  return [
    { key: 'human', kind: 'human', lines: [{ key: 'content', text: 'content: "12 บวก 30 ได้เท่าไร"' }] },
    {
      key: 'call',
      kind: 'ai',
      lines: [
        { key: 'content', text: 'content: ""' },
        { key: 'tool_calls', text: 'tool_calls: add { a: 12, b: 30 }' },
      ],
    },
    tool,
    answer,
  ];
}

/** The card a slide lights up: the answer in `answer`, the tool message in `error`, the AI request in `empty`. */
function litKey(mode: Mode): Card['key'] | null {
  if (mode === 'answer') return 'answer';
  if (mode === 'error') return 'tool';
  if (mode === 'empty') return 'call';
  return null;
}

/**
 * The Part's one picture: four messages down a timeline, in the order they happened. `mode` lights the part the slide
 * is about; `all` shows the whole chain. `answer` lights the last message, `type`/`content`/`calls` one field of every
 * card, `error` the tool message that carries an error and `empty` the AI message whose `content` is empty because its
 * request sits in `tool_calls`.
 */
export function Trace({ mode = 'all' }: { mode?: Mode }) {
  const colours: Record<Kind, string> = { human: roleColour('primary'), ai: roleColour('secondary'), tool: roleColour('success') };
  const danger = roleColour('danger');
  const accent = roleColour('accent');
  const list = cards(mode);
  const lit = litKey(mode);
  const litColour = mode === 'answer' ? accent : danger;
  const heights = list.map((card) => (card.lines.length > 1 ? 88 : 60));
  const gap = 16;
  const top = 12;
  const total = heights.reduce((sum, h) => sum + h, 0) + gap * (list.length - 1);
  const first = top + heights[0] / 2;
  const last = top + total - heights[heights.length - 1] / 2;

  const isLit = (card: Card) => lit !== null && card.key === lit;

  const typeFill = (card: Card): string => {
    if (mode === 'all' || mode === 'type') return colours[card.kind];
    if (isLit(card)) return mode === 'answer' ? colours[card.kind] : litColour;
    return DIM;
  };

  const lineFill = (card: Card, line: Line): string => {
    if (mode === 'all') return INK;
    if (mode === 'content') return line.key === 'content' ? INK : DIM;
    if (mode === 'calls') return line.key === 'tool_calls' ? accent : DIM;
    if (!isLit(card)) return DIM;
    if (mode === 'answer') return INK;
    if (mode === 'empty') return line.key === 'content' ? litColour : INK;
    return litColour;
  };

  const lineWeight = (card: Card, line: Line): number | undefined => {
    if (mode === 'all') return undefined;
    if (mode === 'content') return line.key === 'content' ? 600 : undefined;
    if (mode === 'calls') return line.key === 'tool_calls' ? 600 : undefined;
    if (!isLit(card)) return undefined;
    if (mode === 'empty' && line.key !== 'content') return undefined;
    return 600;
  };

  return (
    <Frame
      name={`trace-${mode}`}
      height={total + top * 2}
      labels={mode === 'error'
        ? 'เส้นเวลาสี่ข้อความ: human ถาม, ai ขอเรียก add, tool ที่ status เป็น error, ai ตอบต่อ'
        : 'เส้นเวลาสี่ข้อความ: human ถาม, ai ขอเรียก add พร้อม args, tool ตอบ 42, ai ตอบเป็นคำตอบสุดท้าย'}
    >
      <SketchLine seedKey="p28/trace/rail" x1={20} y1={first} x2={20} y2={last} stroke={MUTED} strokeWidth={1.4} />
      {list.map((card, index) => {
        const y = top + heights.slice(0, index).reduce((sum, h) => sum + h, 0) + index * gap;
        const marked = isLit(card);
        const colour = marked ? litColour : colours[card.kind];
        return (
          <g key={card.key}>
            <SketchEllipse
              seedKey={`p28/trace/dot/${card.key}`}
              cx={20}
              cy={y + 17}
              w={9}
              h={9}
              stroke={colour}
              fill={colour}
              fillStyle="solid"
              fillOpacity={1}
            />
            <SketchRect
              seedKey={`p28/trace/card/${card.key}`}
              x={36}
              y={y}
              w={412}
              h={heights[index]}
              rounded
              stroke={marked ? litColour : INK}
              strokeWidth={marked ? 2.6 : 1.6}
              fill={marked ? litColour : undefined}
            />
            <Label
              x={52}
              y={y + 17}
              anchor="start"
              mono
              fill={typeFill(card)}
              weight={marked || mode === 'type' ? 600 : undefined}
            >
              {card.kind}
            </Label>
            {card.lines.map((line, at) => (
              <Label
                key={line.key}
                x={52}
                y={y + 45 + at * 28}
                anchor="start"
                mono
                fill={lineFill(card, line)}
                weight={lineWeight(card, line)}
              >
                {line.text}
              </Label>
            ))}
          </g>
        );
      })}
    </Frame>
  );
}
