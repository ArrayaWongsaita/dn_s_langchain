// Drawings of Part 14: the template card with holes and the values that drop into them, the same idea against a
// string that is built once, and the doubled braces that print a literal brace.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchRect } from '../components';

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

/** One `{name}` slot of a template: a pale tint with the name in it, so it reads as a hole waiting for a value. */
function Hole({ x, y, w, name, colour, thick }: { x: number; y: number; w: number; name: string; colour: string; thick?: boolean }) {
  return (
    <g>
      <SketchRect seedKey={`p14/hole/${name}`} x={x} y={y} w={w} h={26} rounded stroke={colour} strokeWidth={thick ? 3 : 1.3} fill={colour} fillOpacity={thick ? 0.45 : undefined} />
      <Label x={x + w / 2} y={y + 13} size={15} mono fill={colour} weight={thick ? 700 : undefined}>
        {name}
      </Label>
    </g>
  );
}

/**
 * The Part's one picture: a template of two messages with holes `{subject}` and `{question}`, the values passed at
 * call time, and the two messages that come out filled. `highlight` lights the part under discussion; `wrong="name"`
 * colours the hole `{question}` and a typo of its key, which is the mistake of the first watchout.
 */
export function TemplateHoles({ highlight, wrong }: { highlight?: 'template' | 'hole' | 'values' | 'out'; wrong?: 'name' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const lit = (part: 'template' | 'hole' | 'values' | 'out') => highlight === part;
  const questionHole = wrong === 'name' ? danger : accent;
  const blocked = wrong === 'name';
  return (
    <Frame name="template-holes" width={460} height={340} labels="แม่แบบสองข้อความที่มีช่อง subject กับ question, ค่าที่ส่งตอนเรียก, และข้อความสองใบที่เติมค่าแล้ว">
      <SketchRect seedKey="p14/template" x={12} y={14} w={436} h={98} rounded stroke={lit('template') ? accent : INK} strokeWidth={lit('template') ? 2.8 : 1.8} fill={lit('template') ? accent : undefined} />
      <Label x={28} y={34} size={13} fill={MUTED} anchor="start">
        แม่แบบ
      </Label>
      <Label x={28} y={66} size={13} mono fill={MUTED} anchor="start">
        system ·
      </Label>
      <Label x={100} y={66} size={15} anchor="start">
        คุณเป็นครูสอน
      </Label>
      <Hole x={206} y={53} w={86} name="{subject}" colour={accent} thick={lit('hole')} />
      <Label x={302} y={66} size={15} anchor="start">
        ตอบสั้นๆ
      </Label>
      <Label x={28} y={96} size={13} mono fill={MUTED} anchor="start">
        human ·
      </Label>
      <Hole x={100} y={83} w={94} name="{question}" colour={questionHole} thick={lit('hole') || wrong === 'name'} />

      <SketchArrow seedKey="p14/arrow-fill" x1={230} y1={114} x2={230} y2={140} stroke={INK} strokeWidth={1.8} />
      <Label x={244} y={127} size={13} fill={MUTED} anchor="start">
        เติมค่า
      </Label>

      <SketchRect seedKey="p14/values" x={12} y={144} w={436} h={86} rounded stroke={lit('values') ? accent : INK} strokeWidth={lit('values') ? 2.8 : 1.8} fill={lit('values') ? accent : undefined} />
      <Label x={28} y={164} size={13} fill={MUTED} anchor="start">
        ค่าที่ส่งตอนเรียก
      </Label>
      {wrong === 'name' ? (
        <Label x={436} y={164} size={13} fill={danger} anchor="end">
          ชื่อไม่ตรงกัน
        </Label>
      ) : null}
      <Label x={28} y={196} size={14} mono anchor="start">
        subject
      </Label>
      <Label x={96} y={196} size={15} fill={accent} anchor="start">
        &quot;ดาราศาสตร์&quot;
      </Label>
      <Label x={214} y={196} size={14} mono fill={wrong === 'name' ? danger : INK} anchor="start">
        {wrong === 'name' ? 'questionn' : 'question'}
      </Label>
      {wrong === 'name' ? null : (
        <Label x={290} y={196} size={15} fill={accent} anchor="start">
          &quot;ดาวอังคารสีอะไร&quot;
        </Label>
      )}

      <SketchArrow seedKey="p14/arrow-out" x1={230} y1={232} x2={230} y2={256} stroke={blocked ? MUTED : INK} strokeWidth={1.8} />
      <Label x={244} y={244} size={13} fill={MUTED} anchor="start">
        ได้
      </Label>

      <SketchRect seedKey="p14/out" x={12} y={262} w={436} h={66} rounded stroke={lit('out') ? accent : blocked ? MUTED : INK} strokeWidth={lit('out') ? 2.8 : 1.8} fill={lit('out') ? accent : undefined} dashed={blocked} />
      <Label x={28} y={286} size={13} mono fill={MUTED} anchor="start">
        SystemMessage →
      </Label>
      <Label x={160} y={286} size={14} fill={blocked ? MUTED : INK} anchor="start">
        คุณเป็นครูสอน
      </Label>
      <Label x={268} y={286} size={14} fill={blocked ? MUTED : accent} anchor="start">
        ดาราศาสตร์
      </Label>
      <Label x={28} y={314} size={13} mono fill={MUTED} anchor="start">
        HumanMessage →
      </Label>
      <Label x={152} y={314} size={14} fill={blocked ? MUTED : accent} anchor="start">
        ดาวอังคารสีอะไร
      </Label>
    </Frame>
  );
}

/**
 * Why the template is an object: a string built by hand gives one finished string, while the template keeps its hole
 * and can be filled again. The slide's text says what that buys; the drawing only puts the two shapes side by side.
 */
export function TemplateVsString() {
  const accent = roleColour('accent');
  return (
    <Frame name="template-vs-string" width={460} height={232} labels="string ที่ประกอบเองได้ string หนึ่งก้อน ส่วนแม่แบบเก็บช่องไว้และเติมซ้ำได้">
      <Label x={115} y={16} size={13} fill={MUTED}>
        string ประกอบเอง
      </Label>
      <Label x={345} y={16} size={13} fill={MUTED}>
        ChatPromptTemplate
      </Label>

      <SketchRect seedKey="p14/vs/string-in" x={12} y={28} w={206} h={62} rounded stroke={MUTED} strokeWidth={1.6} />
      <Label x={115} y={59} size={14} mono fill={MUTED}>
        {'`…${subject}…`'}
      </Label>

      <SketchRect seedKey="p14/vs/template-in" x={242} y={28} w={206} h={62} rounded stroke={accent} strokeWidth={2.2} />
      <SketchRect seedKey="p14/vs/template-hole" x={300} y={45} w={90} h={26} rounded stroke={accent} strokeWidth={1.3} fill={accent} />
      <Label x={345} y={58} size={14} mono fill={accent}>
        {'{subject}'}
      </Label>

      <SketchArrow seedKey="p14/vs/arrow-a" x1={115} y1={92} x2={115} y2={116} stroke={MUTED} strokeWidth={1.6} />
      <SketchArrow seedKey="p14/vs/arrow-b" x1={345} y1={92} x2={345} y2={116} stroke={INK} strokeWidth={1.8} />

      <SketchRect seedKey="p14/vs/string-out" x={12} y={120} w={206} h={62} rounded stroke={MUTED} strokeWidth={1.6} />
      <Label x={115} y={151} size={14} fill={MUTED}>
        string หนึ่งก้อน
      </Label>

      <SketchRect seedKey="p14/vs/template-out" x={242} y={120} w={206} h={62} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={345} y={151} size={14}>
        ข้อความสองใบ
      </Label>

      <Label x={115} y={206} size={13} fill={MUTED}>
        จบในครั้งเดียว
      </Label>
      <Label x={345} y={206} size={13} fill={accent}>
        เติมซ้ำได้
      </Label>
    </Frame>
  );
}

/** A literal brace: written once it opens a hole, written twice it prints. The mistake of the second watchout. */
export function BraceEscape() {
  const danger = roleColour('danger');
  const success = roleColour('success');
  return (
    <Frame name="brace-escape" width={460} height={210} labels="วงเล็บปีกกาเดี่ยวถูกอ่านเป็นช่อง ต้องเขียนคู่จึงจะพิมพ์ออกมาตามที่เขียน">
      <SketchRect seedKey="p14/braces/one" x={12} y={12} w={436} h={84} rounded stroke={danger} strokeWidth={1.8} />
      <Label x={28} y={44} size={15} mono anchor="start">
        <>ใส่ JSON <tspan fill={danger}>{'{"a": 1}'}</tspan></>
      </Label>
      <Label x={28} y={76} size={13} fill={danger} anchor="start">
        ระบบอ่านว่าเป็นช่อง
      </Label>

      <SketchRect seedKey="p14/braces/two" x={12} y={112} w={436} h={84} rounded stroke={success} strokeWidth={1.8} />
      <Label x={28} y={144} size={15} mono anchor="start">
        <>ใส่ JSON <tspan fill={success}>{'{{"a": 1}}'}</tspan></>
      </Label>
      <Label x={28} y={176} size={13} fill={success} anchor="start">
        {'ได้ { } ตามที่พิมพ์'}
      </Label>
    </Frame>
  );
}
