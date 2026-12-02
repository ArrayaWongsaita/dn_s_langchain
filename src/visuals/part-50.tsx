// Drawings of Part 50: the fixed chain beside the agent that may skip the search; the tool card the agent reads, with
// the pgvector table behind it; the room a tool result takes in the context window; and the course roadmap, 01 to 50.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchRect } from '../components';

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

type Both = 'fixed' | 'agent';

/**
 * The change this Part makes. On the left the chain of Part 48: every question goes through the search, whether or not
 * it is about the documents. On the right the same question reaches an agent that holds the search as a tool, so it
 * either searches or answers by itself. `highlight` lights the side the slide is about.
 */
export function FixedVsAgent({ highlight }: { highlight?: Both }) {
  const accent = roleColour('accent');
  const fixed = highlight === 'fixed';
  const agent = highlight === 'agent';
  return (
    <Frame name="fixed-vs-agent" width={460} height={280} labels="ซ้าย chain คงที่: คำถาม ค้นเอกสาร โมเดลตอบ; ขวา agentic RAG: คำถาม agent แล้วแยกเป็น ค้นเอกสาร หรือ ตอบเลย">
      <Label x={113} y={28} size={18} weight={600} fill={fixed ? accent : INK}>chain คงที่</Label>
      <SketchRect seedKey="fva/q1" x={12} y={50} w={202} h={44} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={113} y={72}>คำถาม</Label>
      <SketchArrow seedKey="fva/a1" x1={113} y1={96} x2={113} y2={124} stroke={fixed ? accent : INK} strokeWidth={fixed ? 2.4 : 1.6} />
      <Label x={124} y={108} anchor="start" fill={fixed ? accent : MUTED} weight={fixed ? 600 : undefined}>ทุกครั้ง</Label>
      <SketchRect seedKey="fva/search" x={12} y={124} w={202} h={44} rounded stroke={fixed ? accent : INK} strokeWidth={fixed ? 2.6 : 1.8} fill={fixed ? accent : undefined} />
      <Label x={113} y={146} weight={fixed ? 600 : undefined}>ค้นเอกสาร</Label>
      <SketchArrow seedKey="fva/a2" x1={113} y1={170} x2={113} y2={198} stroke={INK} strokeWidth={1.6} />
      <SketchRect seedKey="fva/model" x={12} y={198} w={202} h={44} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={113} y={220}>โมเดลตอบ</Label>

      <Label x={346} y={28} size={18} weight={600} fill={agent ? accent : INK}>agentic RAG</Label>
      <SketchRect seedKey="fva/q2" x={244} y={50} w={204} h={44} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={346} y={72}>คำถาม</Label>
      <SketchArrow seedKey="fva/b1" x1={346} y1={96} x2={346} y2={122} stroke={agent ? accent : INK} strokeWidth={agent ? 2.4 : 1.6} />
      <SketchRect seedKey="fva/agent" x={244} y={122} w={204} h={54} rounded stroke={agent ? accent : INK} strokeWidth={agent ? 2.6 : 1.8} fill={agent ? accent : undefined} />
      <Label x={346} y={149} size={18} weight={600}>agent</Label>
      <SketchArrow seedKey="fva/c1" x1={299} y1={178} x2={299} y2={204} stroke={agent ? accent : INK} strokeWidth={agent ? 2.2 : 1.6} />
      <Label x={291} y={191} anchor="end" fill={agent ? accent : MUTED} weight={agent ? 600 : undefined}>ค้น</Label>
      <SketchArrow seedKey="fva/c2" x1={406} y1={178} x2={406} y2={204} stroke={agent ? accent : INK} strokeWidth={agent ? 2.2 : 1.6} />
      <Label x={414} y={191} anchor="start" fill={agent ? accent : MUTED} weight={agent ? 600 : undefined}>ตอบ</Label>
      <SketchRect seedKey="fva/c3" x={244} y={204} w={110} h={44} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={299} y={226}>ค้นเอกสาร</Label>
      <SketchRect seedKey="fva/c4" x={364} y={204} w={84} h={44} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={406} y={226}>ตอบเลย</Label>
    </Frame>
  );
}

type CardPart = 'card' | 'description' | 'schema' | 'store' | 'agent';

/**
 * The topic's one picture: the agent at the top, the tool card it reads in the middle (name, description, schema — the
 * only part of our code the model ever sees), and the pgvector table the card searches, drawn behind it. `highlight`
 * lights one row or box; `vague` is the mistake, where the description says nothing about when to use the tool and the
 * search never happens.
 */
export function ToolIntoAgent({ highlight, vague }: { highlight?: CardPart; vague?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const cardLit = highlight === 'card';
  const descriptionLit = highlight === 'description';
  const schemaLit = highlight === 'schema';
  const storeLit = highlight === 'store';
  const agentLit = highlight === 'agent';
  return (
    <Frame name="tool-into-agent" width={460} height={330} labels="คำถาม, agent, การ์ดเครื่องมือ search_policy ที่มีชื่อ คำอธิบาย และ schema, ตารางเอกสาร pgvector, คำตอบ">
      <SketchRect seedKey="tia/q" x={12} y={26} w={104} h={40} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={64} y={46}>คำถาม</Label>
      <SketchArrow seedKey="tia/in" x1={118} y1={46} x2={146} y2={46} stroke={INK} strokeWidth={1.6} />

      <SketchRect seedKey="tia/agent" x={148} y={14} w={152} h={72} rounded stroke={agentLit ? accent : INK} strokeWidth={agentLit ? 2.6 : 1.8} fill={agentLit ? accent : undefined} />
      <Label x={224} y={40} size={18} weight={600}>agent</Label>
      <Label x={224} y={64} fill={MUTED}>ตัดสินใจ</Label>

      <SketchArrow seedKey="tia/out" x1={302} y1={36} x2={340} y2={36} stroke={vague ? accent : INK} strokeWidth={vague ? 2.2 : 1.6} />
      <Label x={322} y={56} fill={vague ? accent : MUTED} weight={vague ? 600 : undefined}>ตอบ</Label>
      <SketchRect seedKey="tia/answer" x={344} y={14} w={104} h={42} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={396} y={35}>คำตอบ</Label>

      <SketchArrow seedKey="tia/down" x1={200} y1={88} x2={200} y2={104} stroke={vague ? danger : INK} strokeWidth={1.8} dashed={vague} />
      {vague ? (
        <>
          <SketchLine seedKey="tia/x1" x1={193} y1={89} x2={207} y2={103} stroke={danger} strokeWidth={2.4} />
          <SketchLine seedKey="tia/x2" x1={207} y1={89} x2={193} y2={103} stroke={danger} strokeWidth={2.4} />
        </>
      ) : (
        <Label x={214} y={96} anchor="start" fill={MUTED}>ค้น</Label>
      )}

      <SketchRect seedKey="tia/card" x={72} y={106} w={316} h={122} rounded stroke={cardLit ? accent : INK} strokeWidth={cardLit ? 2.8 : 1.8} fill={cardLit ? accent : undefined} />
      <Label x={86} y={132} anchor="start" fill={cardLit ? INK : MUTED}>ชื่อ</Label>
      <SketchRect seedKey="tia/name" x={176} y={118} w={198} h={28} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={275} y={132} mono weight={600}>search_policy</Label>

      <Label x={86} y={168} anchor="start" fill={cardLit ? INK : MUTED}>คำอธิบาย</Label>
      <SketchRect
        seedKey="tia/desc"
        x={176}
        y={154}
        w={198}
        h={28}
        rounded
        stroke={vague ? danger : descriptionLit ? accent : INK}
        strokeWidth={vague || descriptionLit ? 2.4 : 1.6}
        fill={vague ? danger : descriptionLit ? accent : undefined}
      />
      <Label x={275} y={168} weight={vague || descriptionLit ? 600 : undefined}>{vague ? 'ค้นข้อมูล' : 'ใช้เมื่อ: เรื่องนโยบาย'}</Label>

      <Label x={86} y={204} anchor="start" fill={cardLit ? INK : MUTED}>schema</Label>
      <SketchRect seedKey="tia/schema" x={176} y={190} w={198} h={28} rounded stroke={schemaLit ? accent : INK} strokeWidth={schemaLit ? 2.4 : 1.6} fill={schemaLit ? accent : undefined} />
      <Label x={275} y={204} mono>question: string</Label>

      <SketchArrow seedKey="tia/search" x1={180} y1={230} x2={180} y2={244} stroke={INK} strokeWidth={1.6} />
      <Label x={172} y={237} anchor="end" fill={MUTED}>ค้น</Label>
      <SketchArrow seedKey="tia/back" x1={300} y1={244} x2={300} y2={230} stroke={INK} strokeWidth={1.4} dashed />
      <Label x={308} y={237} anchor="start" fill={MUTED}>ผลค้น</Label>

      <SketchRect seedKey="tia/store" x={72} y={246} w={316} h={56} rounded stroke={storeLit ? accent : INK} strokeWidth={storeLit ? 2.6 : 1.8} fill={storeLit ? accent : undefined} />
      <Label x={230} y={264}>ตารางเอกสาร</Label>
      <Label x={230} y={292} mono fill={MUTED}>pgvector</Label>
    </Frame>
  );
}

/**
 * The second mistake: a fat tool result takes room in the context window that the question needs, and the agent sends
 * that text again on every turn of its loop. Two windows, one with room left, one filled to the edge.
 */
export function ResultSize() {
  const success = roleColour('success');
  const danger = roleColour('danger');
  return (
    <Frame name="result-size" width={460} height={260} labels="ซ้าย หน้าต่างบริบทที่ผลค้น 2 ชิ้นไม่เต็ม; ขวา ผลค้น 8 ชิ้นเต็มหน้าต่างไม่มีที่ให้คำถาม">
      <SketchRect seedKey="rsz/win1" x={14} y={30} w={204} h={176} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={116} y={54} fill={MUTED}>หน้าต่างบริบท</Label>
      <SketchRect seedKey="rsz/ok" x={26} y={70} w={180} h={58} rounded stroke={success} strokeWidth={1.8} />
      <Label x={116} y={99}>ผลค้น 2 ชิ้น</Label>
      <SketchRect seedKey="rsz/free" x={26} y={140} w={180} h={56} rounded stroke={MUTED} strokeWidth={1.4} dashed />
      <Label x={116} y={168} fill={MUTED}>ที่เหลือ</Label>
      <Label x={116} y={232} fill={MUTED}>พอดี</Label>

      <SketchRect seedKey="rsz/win2" x={242} y={30} w={204} h={176} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={344} y={54} fill={MUTED}>หน้าต่างบริบท</Label>
      <SketchRect seedKey="rsz/fat" x={254} y={70} w={180} h={130} rounded stroke={danger} strokeWidth={1.8} />
      <Label x={344} y={130}>ผลค้น 8 ชิ้น</Label>
      <Label x={344} y={232} fill={danger} weight={600}>ไม่มีที่ให้คำถาม</Label>
    </Frame>
  );
}

const STAGES = [
  '01–06 axios',
  '07–10 LangChain',
  '11–13 token',
  '14–17 prompt + chain',
  '18–20 structured',
  '21–23 สลับค่าย',
  '24–29 tools + agent',
  '30–35 ความจำ',
  '36–38 embedding',
  '39–41 ตัดเอกสาร',
  '42–45 pgvector',
  '46–50 RAG + agent',
];
const ROWS = [46, 82, 118, 154, 190, 226];

/** The closing map: the course's twelve stages, in two columns of six, from the first axios call to this Part. `highlight` is the stage (1–12) to light. */
export function Roadmap({ highlight }: { highlight?: number }) {
  const accent = roleColour('accent');
  return (
    <Frame name="roadmap" width={460} height={250} labels="แผนที่คอร์ส 12 ช่วง: 01–06 axios, 07–10 LangChain, 11–13 token, 14–17 prompt + chain, 18–20 structured, 21–23 สลับค่าย, 24–29 tools + agent, 30–35 ความจำ, 36–38 embedding, 39–41 ตัดเอกสาร, 42–45 pgvector, 46–50 RAG + agent">
      <Label x={24} y={20} anchor="start" fill={MUTED}>ช่วง 1–6</Label>
      <Label x={252} y={20} anchor="start" fill={MUTED}>ช่วง 7–12</Label>
      {[0, 1].map((column) => (
        <SketchLine key={`line-${column}`} seedKey={`road/line${column}`} x1={24 + column * 228} y1={ROWS[0]} x2={24 + column * 228} y2={ROWS[5]} stroke={MUTED} strokeWidth={1.4} />
      ))}
      {STAGES.map((stage, index) => {
        const column = index < 6 ? 0 : 1;
        const y = ROWS[index % 6];
        const x = 24 + column * 228;
        const n = index + 1;
        const lit = highlight === n;
        return (
          <g key={stage}>
            <SketchEllipse seedKey={`road/dot${n}`} cx={x} cy={y} w={12} h={12} stroke={lit ? accent : INK} strokeWidth={lit ? 2.4 : 1.6} fill={lit ? accent : undefined} />
            <Label x={x + 16} y={y} anchor="start" fill={lit ? accent : INK} weight={lit ? 600 : undefined}>{stage}</Label>
          </g>
        );
      })}
    </Frame>
  );
}
