// Drawings of Part 19: the review text poured into the schema (a mould) and coming out as an object; the same call
// beside the old one that only gave prose; where the schema travels and what has to pass before we get the object;
// the two watchouts — a field with no `.describe()` and a `maxTokens` cap that cuts the JSON short.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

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

/**
 * The Part's one picture: the review goes in, the schema is the mould it is poured into, and what comes out is an
 * object with the three fields. `highlight` lights the mould or the object.
 */
export function Mold({ highlight }: { highlight?: 'schema' | 'out' }) {
  const accent = roleColour('accent');
  const success = roleColour('success');
  const schemaLit = highlight === 'schema';
  const outLit = highlight === 'out';
  return (
    <Frame name="mold" width={460} height={240} labels="ข้อความรีวิวไหลลงแม่พิมพ์คือ schema แล้วออกมาเป็น object ที่มี sentiment, score, summary">
      <SketchRect seedKey="p19/mold/text" x={24} y={8} w={180} h={48} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={114} y={32} size={16}>
        ข้อความรีวิว
      </Label>

      <SketchArrow seedKey="p19/mold/arrow-1" x1={114} y1={56} x2={114} y2={74} stroke={INK} strokeWidth={1.8} />

      <SketchRect
        seedKey="p19/mold/schema"
        x={16}
        y={78}
        w={196}
        h={140}
        rounded
        stroke={schemaLit ? accent : INK}
        strokeWidth={schemaLit ? 2.8 : 1.8}
        fill={schemaLit ? accent : undefined}
      />
      <Label x={32} y={102} anchor="start" size={15} mono weight={600} fill={schemaLit ? accent : INK}>
        schema
      </Label>
      <Label x={32} y={132} anchor="start" size={14} mono>
        sentiment
      </Label>
      <Label x={32} y={160} anchor="start" size={14} mono>
        score
      </Label>
      <Label x={32} y={188} anchor="start" size={14} mono>
        summary
      </Label>

      <SketchArrow seedKey="p19/mold/arrow-2" x1={216} y1={148} x2={240} y2={148} stroke={INK} strokeWidth={1.8} />

      <SketchRect
        seedKey="p19/mold/object"
        x={246}
        y={78}
        w={198}
        h={140}
        rounded
        stroke={outLit ? success : INK}
        strokeWidth={outLit ? 2.8 : 1.8}
        fill={outLit ? success : undefined}
      />
      <Label x={262} y={102} anchor="start" size={15} mono weight={600} fill={outLit ? success : INK}>
        object
      </Label>
      <Label x={262} y={132} anchor="start" size={13} mono>
        sentiment: &apos;positive&apos;
      </Label>
      <Label x={262} y={160} anchor="start" size={13} mono>
        score: 4
      </Label>
      <Label x={262} y={188} anchor="start" size={13} mono>
        summary: &apos;…&apos;
      </Label>
    </Frame>
  );
}

/**
 * Before and after: `invoke` alone hands back an AIMessage full of prose, the structured one hands back the object we
 * can read a field from. `highlight` lights the object side.
 */
export function PlainVsStructured({ highlight }: { highlight?: 'structured' }) {
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const lit = highlight === 'structured';
  return (
    <Frame name="plain-vs-structured" width={460} height={250} labels="ซ้าย: invoke ธรรมดาได้ AIMessage ที่เป็นข้อความต้องแกะเอง · ขวา: withStructuredOutput ได้ object ที่อ่านค่าได้เลย">
      <Label x={115} y={22} size={14} mono>
        invoke
      </Label>
      <Label x={345} y={22} size={14} mono>
        withStructuredOutput
      </Label>

      <SketchRect seedKey="p19/vs/plain" x={12} y={36} w={206} h={168} rounded stroke={INK} strokeWidth={1.8} />
      <SketchLine seedKey="p19/vs/line-1" x1={28} y1={68} x2={196} y2={68} stroke={MUTED} strokeWidth={1.6} />
      <SketchLine seedKey="p19/vs/line-2" x1={28} y1={94} x2={168} y2={94} stroke={MUTED} strokeWidth={1.6} />
      <SketchLine seedKey="p19/vs/line-3" x1={28} y1={120} x2={186} y2={120} stroke={MUTED} strokeWidth={1.6} />
      <SketchLine seedKey="p19/vs/line-4" x1={28} y1={146} x2={140} y2={146} stroke={MUTED} strokeWidth={1.6} />
      <Label x={188} y={182} size={18} fill={danger} weight={600}>
        ✗
      </Label>
      <Label x={115} y={228} size={15} fill={danger}>
        ต้องแกะเอง
      </Label>

      <SketchRect
        seedKey="p19/vs/structured"
        x={242}
        y={36}
        w={206}
        h={168}
        rounded
        stroke={lit ? accent : INK}
        strokeWidth={lit ? 2.8 : 1.8}
        fill={lit ? accent : undefined}
      />
      <Label x={256} y={68} anchor="start" size={13} mono>
        sentiment: &apos;positive&apos;
      </Label>
      <Label x={256} y={96} anchor="start" size={13} mono>
        score: 4
      </Label>
      <Label x={256} y={124} anchor="start" size={13} mono>
        summary: &apos;…&apos;
      </Label>
      <Label x={256} y={152} anchor="start" size={13} mono fill={success}>
        score: number
      </Label>
      <Label x={420} y={182} size={18} fill={success} weight={600}>
        ✓
      </Label>
      <Label x={345} y={228} size={15} fill={success}>
        อ่านค่าได้เลย
      </Label>
    </Frame>
  );
}

/** What happens under the call: the schema travels with the request, and the answer has to pass zod before we get it. */
export function SchemaTrip() {
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  return (
    <Frame name="schema-trip" width={440} height={330} labels="schema ไปกับคำขอ → โมเดล → คำตอบเป็น JSON → ตรวจกับ schema แล้วได้ object หรือ error">
      <SketchRect seedKey="p19/trip/ask" x={40} y={12} w={360} h={52} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={220} y={38} size={16}>
        schema + คำขอ
      </Label>

      <SketchArrow seedKey="p19/trip/arrow-1" x1={220} y1={64} x2={220} y2={82} stroke={INK} strokeWidth={1.8} />

      <SketchRect seedKey="p19/trip/model" x={40} y={84} w={360} h={52} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={220} y={110} size={16}>
        โมเดล
      </Label>

      <SketchArrow seedKey="p19/trip/arrow-2" x1={220} y1={136} x2={220} y2={154} stroke={INK} strokeWidth={1.8} />

      <SketchRect seedKey="p19/trip/json" x={40} y={156} w={360} h={52} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={220} y={182} size={16}>
        คำตอบเป็น JSON
      </Label>

      <SketchArrow seedKey="p19/trip/arrow-3" x1={220} y1={208} x2={220} y2={226} stroke={INK} strokeWidth={1.8} />

      <SketchRect seedKey="p19/trip/check" x={40} y={228} w={360} h={92} rounded stroke={accent} strokeWidth={2.4} />
      <Label x={56} y={250} anchor="start" size={16} weight={600}>
        ตรวจกับ schema
      </Label>
      <SketchRect seedKey="p19/trip/ok" x={56} y={262} w={150} h={42} rounded stroke={success} strokeWidth={2.2} />
      <Label x={131} y={283} size={15} mono fill={success}>
        ✓ object
      </Label>
      <SketchRect seedKey="p19/trip/bad" x={224} y={262} w={150} h={42} rounded stroke={danger} strokeWidth={2.2} />
      <Label x={299} y={283} size={15} mono fill={danger}>
        ✗ error
      </Label>
    </Frame>
  );
}

/** Watchout 1: the sentence `.describe()` adds is what tells the model what the field means. */
export function DescribeSteers() {
  const success = roleColour('success');
  const danger = roleColour('danger');
  return (
    <Frame name="describe-steers" width={460} height={252} labels="บน: field ที่ไม่มีคำอธิบาย โมเดลไม่รู้ว่าคะแนนอะไร · ล่าง: เติม .describe() แล้วโมเดลรู้ว่าคือคะแนนความพอใจ 1 ถึง 5">
      <Label x={18} y={20} size={16} fill={danger} weight={600}>
        ✗
      </Label>
      <Label x={38} y={20} anchor="start" size={15} fill={MUTED}>
        ไม่มีคำอธิบาย
      </Label>
      <SketchRect seedKey="p19/desc/field-1" x={12} y={38} w={200} h={56} rounded stroke={INK} strokeWidth={1.8} fill={danger} />
      <Label x={26} y={66} anchor="start" size={13} mono>
        score: z.number()
      </Label>
      <SketchArrow seedKey="p19/desc/arrow-1" x1={216} y1={66} x2={242} y2={66} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="p19/desc/lost" x={246} y={38} w={200} h={56} rounded dashed stroke={danger} strokeWidth={1.8} />
      <Label x={258} y={66} anchor="start" size={15} fill={danger}>
        ไม่รู้ว่าคะแนนอะไร
      </Label>

      <Label x={18} y={146} size={16} fill={success} weight={600}>
        ✓
      </Label>
      <Label x={38} y={146} anchor="start" size={15} fill={MUTED}>
        มีคำอธิบาย
      </Label>
      <SketchRect seedKey="p19/desc/field-2" x={12} y={164} w={200} h={72} rounded stroke={INK} strokeWidth={1.8} fill={success} />
      <Label x={26} y={190} anchor="start" size={13} mono>
        score: z.number()
      </Label>
      <Label x={26} y={214} anchor="start" size={13} mono>
        .describe(&quot;1 ถึง 5&quot;)
      </Label>
      <SketchArrow seedKey="p19/desc/arrow-2" x1={216} y1={200} x2={242} y2={200} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="p19/desc/known" x={246} y={164} w={200} h={72} rounded dashed stroke={success} strokeWidth={1.8} />
      <Label x={258} y={200} anchor="start" size={15} fill={success}>
        คะแนนพอใจ 1 ถึง 5
      </Label>
    </Frame>
  );
}

/** Watchout 2: a low `maxTokens` is a wall the JSON hits before it ends, so the parse has nothing whole to read. */
export function CutJson() {
  const success = roleColour('success');
  const danger = roleColour('danger');
  return (
    <Frame name="cut-json" width={460} height={236} labels="บน: maxTokens 20 เป็นกำแพงที่ตัด JSON ขาดกลาง · ล่าง: maxTokens 200 เขียน JSON จบ แล้วได้ object">
      <SketchRect seedKey="p19/cut/low" x={16} y={44} w={200} h={52} rounded stroke={danger} strokeWidth={2.2} />
      <Label x={30} y={70} anchor="start" size={13} mono fill={danger}>
        {'{ "sentiment": "posi'}
      </Label>
      <SketchLine seedKey="p19/cut/wall-1" x1={220} y1={30} x2={220} y2={110} stroke={INK} strokeWidth={3} />
      <Label x={220} y={18} size={15}>
        maxTokens 20
      </Label>
      <Label x={240} y={70} size={18} fill={danger} weight={600}>
        ✗
      </Label>
      <Label x={258} y={70} anchor="start" size={15} fill={danger}>
        JSON ไม่ครบ
      </Label>

      <SketchRect seedKey="p19/cut/enough" x={16} y={150} w={330} h={52} rounded stroke={success} strokeWidth={2.2} />
      <Label x={30} y={176} anchor="start" size={13} mono fill={success}>
        {'{ "sentiment": "positive" }'}
      </Label>
      <SketchLine seedKey="p19/cut/wall-2" x1={352} y1={136} x2={352} y2={216} stroke={INK} strokeWidth={3} />
      <Label x={352} y={124} size={15}>
        maxTokens 200
      </Label>
      <Label x={366} y={176} size={18} fill={success} weight={600}>
        ✓
      </Label>
    </Frame>
  );
}
