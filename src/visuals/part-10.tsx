// Drawings of Part 10: two separate calls that share nothing, the conversation as a stack of message cards that
// grows every turn, and the two ways to add a turn — pushing into the old array, or building a new one.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label({ x, y, children, size = 15, fill = INK, anchor = 'middle', mono = false, weight }: {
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

/** One message: a badge with its class (H for the person, AI for the model) and the text beside it. */
function Card({ seed, x, y, w, h, role, content, stroke = INK, strokeWidth = 1.6, fill, dashed, contentFill = INK }: {
  seed: string;
  x: number;
  y: number;
  w: number;
  h: number;
  role: string;
  content: string;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
  dashed?: boolean;
  contentFill?: string;
}) {
  const badgeW = 24 + role.length * 8;
  const badgeH = 26;
  const badgeY = y + (h - badgeH) / 2;
  const textX = x + 14 + badgeW + 10;
  return (
    <g>
      <SketchRect seedKey={`${seed}/card`} x={x} y={y} w={w} h={h} rounded stroke={stroke} strokeWidth={strokeWidth} fill={fill} dashed={dashed} />
      <SketchRect seedKey={`${seed}/badge`} x={x + 14} y={badgeY} w={badgeW} h={badgeH} rounded stroke={stroke} strokeWidth={1.2} dashed={dashed} />
      <Label x={x + 14 + badgeW / 2} y={y + h / 2} size={12} mono fill={stroke}>
        {role}
      </Label>
      <Label x={textX} y={y + h / 2} anchor="start" size={14} fill={contentFill}>
        {content}
      </Label>
    </g>
  );
}

/**
 * Two calls with nothing between them: each one sends its own single card, so the second has no way to know the name
 * of the first. `highlight="second"` lights the second request and its answer.
 */
export function ForgetCalls({ highlight }: { highlight?: 'second' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const lit = highlight === 'second';
  const rows = [
    { key: 'first', label: 'ครั้งที่ 1', question: 'ฉันชื่อมะลิ จำไว้นะ', answer: 'ได้เลย มะลิ' },
    { key: 'second', label: 'ครั้งที่ 2', question: 'ฉันชื่ออะไร', answer: 'ไม่ทราบชื่อ' },
  ];
  return (
    <Frame name="forget-calls" width={460} height={232} labels="สองคำขอแยกกัน: ครั้งที่หนึ่งบอกชื่อ ได้คำตอบรับ ครั้งที่สองถามชื่อ ได้คำตอบว่าไม่ทราบ">
      {rows.map((row, index) => {
        const y = 28 + index * 118;
        const on = lit && row.key === 'second';
        return (
          <g key={row.key}>
            <Label x={12} y={y - 12} size={14} fill={MUTED} anchor="start">
              {row.label}
            </Label>
            <SketchRect
              seedKey={`p10/calls/${row.key}/array`}
              x={10}
              y={y}
              w={286}
              h={66}
              rounded
              stroke={on ? accent : INK}
              strokeWidth={on ? 2.6 : 1.6}
            />
            <Card
              seed={`p10/calls/${row.key}/msg`}
              x={20}
              y={y + 10}
              w={266}
              h={46}
              role="H"
              content={row.question}
            />
            <SketchArrow seedKey={`p10/calls/${row.key}/arrow`} x1={300} y1={y + 33} x2={316} y2={y + 33} stroke={on ? accent : INK} strokeWidth={on ? 2.4 : 1.8} />
            <SketchRect
              seedKey={`p10/calls/${row.key}/reply`}
              x={318}
              y={y}
              w={132}
              h={66}
              rounded
              stroke={on && row.key === 'second' ? danger : INK}
              strokeWidth={on ? 2.4 : 1.6}
            />
            <Label x={384} y={y + 33} size={15} fill={on ? danger : INK} weight={on ? 600 : undefined}>
              {row.answer}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

/**
 * The conversation as it grows: the first call sends one card, the second sends three, so the model sees the whole
 * history. `highlight="sent"` lights the second request (everything goes out again); `missing="ai"` leaves the
 * model's own reply out of the stack, which is the mistake the chapter warns about.
 */
export function HistoryStack({ highlight, missing }: { highlight?: 'sent'; missing?: 'ai' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const sent = highlight === 'sent';
  const without = missing === 'ai';
  const cards = [
    { role: 'H', text: 'ฉันชื่อมะลิ จำไว้นะ' },
    { role: 'AI', text: without ? 'ไม่ได้ต่อ' : 'ได้เลย มะลิ' },
    { role: 'H', text: 'ฉันชื่ออะไร' },
  ];
  return (
    <Frame name="history-stack" width={460} height={320} labels="ครั้งที่หนึ่งส่งการ์ดใบเดียว ครั้งที่สองส่งสามใบ: คำถาม คำตอบของโมเดล และคำถามใหม่">
      <Label x={12} y={16} size={14} fill={MUTED} anchor="start">
        ครั้งที่ 1
      </Label>
      <SketchRect seedKey="p10/stack/first/array" x={10} y={28} w={300} h={64} rounded stroke={INK} strokeWidth={1.6} />
      <Card seed="p10/stack/first/msg" x={20} y={37} w={280} h={46} role="H" content="ฉันชื่อมะลิ จำไว้นะ" />
      <SketchArrow seedKey="p10/stack/first/arrow" x1={312} y1={60} x2={330} y2={60} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="p10/stack/first/reply" x={332} y={28} w={118} h={64} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={391} y={60} size={15}>
        ได้เลย มะลิ
      </Label>

      <Label x={12} y={108} size={14} fill={MUTED} anchor="start">
        ครั้งที่ 2
      </Label>
      <SketchRect
        seedKey="p10/stack/second/array"
        x={10}
        y={120}
        w={300}
        h={176}
        rounded
        stroke={sent ? accent : INK}
        strokeWidth={sent ? 2.8 : 1.6}
      />
      {cards.map((card, index) => (
        <Card
          key={card.role + index}
          seed={`p10/stack/second/msg/${index}`}
          x={20}
          y={130 + index * 56}
          w={280}
          h={48}
          role={card.role}
          content={card.text}
          stroke={without && index === 1 ? danger : INK}
          strokeWidth={without && index === 1 ? 2.4 : 1.6}
          dashed={without && index === 1}
          contentFill={without && index === 1 ? danger : INK}
        />
      ))}
      <SketchArrow seedKey="p10/stack/second/arrow" x1={312} y1={208} x2={330} y2={208} stroke={sent ? accent : INK} strokeWidth={sent ? 2.4 : 1.8} />
      <SketchRect
        seedKey="p10/stack/second/reply"
        x={332}
        y={176}
        w={118}
        h={64}
        rounded
        stroke={without ? danger : INK}
        strokeWidth={without ? 2.4 : 1.6}
      />
      <Label x={391} y={208} size={15} fill={without ? danger : INK}>
        {without ? 'ไม่ทราบชื่อ' : 'คุณชื่อมะลิ'}
      </Label>
    </Frame>
  );
}

/** The message cards inside one array box: `count` of them, `row` apart. */
function Stack({ seed, x, y, w, count, stroke, fill, row = 32, height = 20 }: {
  seed: string;
  x: number;
  y: number;
  w: number;
  count: number;
  stroke: string;
  fill?: string;
  row?: number;
  height?: number;
}) {
  return (
    <g>
      {Array.from({ length: count }, (_, index) => (
        <SketchRect key={index} seedKey={`${seed}/card/${index}`} x={x} y={y + index * row} w={w} h={height} rounded stroke={stroke} strokeWidth={1.4} fill={fill} />
      ))}
    </g>
  );
}

/**
 * The same history extended two ways: `push` grows the array the caller already holds (red), while a spread builds a
 * new array and leaves the old one alone (green).
 */
export function CopyVsMutate() {
  const danger = roleColour('danger');
  const success = roleColour('success');
  const accent = roleColour('accent');
  return (
    <Frame name="copy-vs-mutate" width={460} height={300} labels="ซ้าย: push ต่อใน array เดิมจนเป็นสี่ใบ ขวา: spread สร้าง array ใหม่สี่ใบ ของเดิมยังสองใบ">
      <Label x={116} y={16} size={15} fill={danger}>
        แก้ของเดิม
      </Label>
      <Label x={344} y={16} size={15} fill={success}>
        สร้างใหม่
      </Label>
      <SketchLine seedKey="p10/copy/divider" x1={230} y1={8} x2={230} y2={292} stroke={MUTED} strokeWidth={1.2} dashed />

      <Label x={116} y={38} size={13} mono anchor="middle" fill={danger}>
        history.push(...)
      </Label>
      <SketchRect seedKey="p10/copy/left/array" x={20} y={54} w={192} h={132} rounded stroke={danger} strokeWidth={2.2} />
      <Stack seed="p10/copy/left" x={32} y={66} w={168} count={4} stroke={danger} fill={danger} />
      <Label x={116} y={204} size={14} fill={danger}>
        array เดิม · 4 ใบ
      </Label>

      <Label x={344} y={38} size={13} mono anchor="middle" fill={success}>
        [...history, ...]
      </Label>
      <SketchRect seedKey="p10/copy/right/old" x={248} y={54} w={192} h={72} rounded stroke={success} strokeWidth={2.2} />
      <Stack seed="p10/copy/right/oldstack" x={260} y={64} w={168} count={2} stroke={success} fill={success} />
      <Label x={344} y={142} size={14} fill={success}>
        เดิม · 2 ใบ
      </Label>
      <SketchArrow seedKey="p10/copy/right/arrow" x1={344} y1={156} x2={344} y2={174} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="p10/copy/right/new" x={248} y={182} w={192} h={72} rounded stroke={accent} strokeWidth={2.2} />
      <Stack seed="p10/copy/right/newstack" x={260} y={190} w={168} count={4} stroke={accent} fill={accent} row={16} height={12} />
      <Label x={344} y={270} size={14} fill={accent}>
        ใหม่ · 4 ใบ
      </Label>
    </Frame>
  );
}
