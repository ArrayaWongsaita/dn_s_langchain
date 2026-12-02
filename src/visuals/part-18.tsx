// Drawings of Part 18: the schema next to a good and a bad sample of data, the three parts of one field, the result
// `safeParse` hands back, the decimal `z.number()` lets through, and where a `.describe()` sentence travels.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchEllipse, SketchRect } from '../components';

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
 * The Part's one picture: one schema, and two samples of data — the one that fits it and the one that does not.
 * `highlight` lights the part under discussion: the schema itself, the good sample or the bad one.
 */
export function ShapeSchema({ highlight }: { highlight?: 'schema' | 'ok' | 'bad' }) {
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const lit = (part: 'schema' | 'ok' | 'bad') => highlight === part;
  return (
    <Frame name="shape-schema" width={480} height={288} labels="schema ที่มีสอง field, ข้อมูลที่ผ่าน schema ✓, ข้อมูลที่ไม่ผ่าน ✗">
      <SketchRect
        seedKey="p18/shape/schema"
        x={12}
        y={76}
        w={208}
        h={124}
        rounded
        stroke={lit('schema') ? accent : INK}
        strokeWidth={lit('schema') ? 2.8 : 1.8}
        fill={lit('schema') ? accent : undefined}
      />
      <Label x={28} y={106} anchor="start" size={16} mono weight={600}>
        schema
      </Label>
      <Label x={28} y={138} anchor="start" size={14} mono>
        name: z.string()
      </Label>
      <Label x={28} y={164} anchor="start" size={14} mono>
        age: z.number()
      </Label>

      <SketchArrow seedKey="p18/shape/to-ok" x1={224} y1={106} x2={246} y2={78} stroke={lit('ok') ? success : INK} strokeWidth={lit('ok') ? 2.4 : 1.6} />
      <SketchArrow seedKey="p18/shape/to-bad" x1={224} y1={164} x2={246} y2={212} stroke={lit('bad') ? danger : INK} strokeWidth={lit('bad') ? 2.4 : 1.6} />

      <SketchRect
        seedKey="p18/shape/ok"
        x={252}
        y={28}
        w={190}
        h={96}
        rounded
        stroke={lit('ok') ? success : INK}
        strokeWidth={lit('ok') ? 2.6 : 1.6}
        fill={lit('ok') ? success : undefined}
      />
      <Label x={268} y={62} anchor="start" size={14} mono>
        {'{ name: "นก",'}
      </Label>
      <Label x={268} y={90} anchor="start" size={14} mono>
        {'  age: 30 }'}
      </Label>
      <Label x={456} y={76} size={22} fill={success} weight={600}>
        ✓
      </Label>

      <SketchRect
        seedKey="p18/shape/bad"
        x={252}
        y={164}
        w={190}
        h={96}
        rounded
        stroke={lit('bad') ? danger : INK}
        strokeWidth={lit('bad') ? 2.6 : 1.6}
        fill={lit('bad') ? danger : undefined}
      />
      <Label x={268} y={198} anchor="start" size={14} mono>
        {'{ name: "นก",'}
      </Label>
      <Label x={268} y={226} anchor="start" size={14} mono>
        {'  age: "ยี่สิบ" }'}
      </Label>
      <Label x={456} y={212} size={22} fill={danger} weight={600}>
        ✗
      </Label>
    </Frame>
  );
}

export type FieldPart = 'type' | 'constraints' | 'describe';

const FIELD_ROWS: { part: FieldPart; title: string; code: string }[] = [
  { part: 'type', title: 'ชนิด (type)', code: 'age: z.number()' },
  { part: 'constraints', title: 'ข้อจำกัด (min, max, int)', code: '.int() .min(18) .max(120)' },
  { part: 'describe', title: 'คำอธิบาย (.describe)', code: '.describe("อายุผู้ใช้ 18 ถึง 120")' },
];

/** One field opened: its type, the constraints on the value, and the sentence `.describe()` keeps next to it. */
export function FieldParts({ highlight }: { highlight?: FieldPart }) {
  const accent = roleColour('accent');
  return (
    <Frame name="field-parts" width={480} height={330} labels="ส่วนของ field หนึ่งตัว: ชนิด, ข้อจำกัด, คำอธิบาย">
      {FIELD_ROWS.map((row, index) => {
        const y = 24 + index * 100;
        const lit = highlight === row.part;
        return (
          <g key={row.part}>
            <SketchEllipse seedKey={`p18/field/n/${row.part}`} cx={38} cy={y + 40} w={30} h={30} stroke={lit ? accent : INK} strokeWidth={lit ? 2.4 : 1.6} fill={lit ? accent : undefined} />
            <Label x={38} y={y + 40} size={16} weight={600}>
              {index + 1}
            </Label>
            <SketchRect
              seedKey={`p18/field/row/${row.part}`}
              x={64}
              y={y}
              w={404}
              h={80}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.6 : 1.6}
              fill={lit ? accent : undefined}
            />
            <Label x={80} y={y + 28} anchor="start" weight={lit ? 600 : undefined}>
              {row.title}
            </Label>
            <Label x={80} y={y + 58} anchor="start" size={14} mono fill={lit ? INK : MUTED} weight={lit ? 600 : undefined}>
              {row.code}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

/** What `safeParse` hands back: never an error thrown, but one object with `success` and either `data` or `error`. */
export function SafeParseResult() {
  const success = roleColour('success');
  const danger = roleColour('danger');
  return (
    <Frame name="safe-parse" width={460} height={300} labels="safeParse คืน object เดียว: success true กับ data, หรือ success false กับ error.issues">
      <SketchRect seedKey="p18/parse/call" x={12} y={112} w={140} h={68} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={82} y={146} mono size={15}>
        safeParse
      </Label>

      <SketchArrow seedKey="p18/parse/to-ok" x1={156} y1={132} x2={192} y2={80} stroke={success} strokeWidth={2} />
      <SketchArrow seedKey="p18/parse/to-bad" x1={156} y1={160} x2={192} y2={214} stroke={danger} strokeWidth={2} />

      <SketchRect seedKey="p18/parse/ok" x={200} y={28} w={248} h={96} rounded stroke={success} strokeWidth={2.2} />
      <Label x={216} y={62} anchor="start" size={15} mono fill={success} weight={600}>
        success: true
      </Label>
      <Label x={216} y={92} anchor="start" size={13} mono fill={MUTED}>
        data: {'{ name, age }'}
      </Label>
      <Label x={436} y={62} size={20} fill={success} weight={600}>
        ✓
      </Label>

      <SketchRect seedKey="p18/parse/bad" x={200} y={176} w={248} h={96} rounded stroke={danger} strokeWidth={2.2} />
      <Label x={216} y={210} anchor="start" size={15} mono fill={danger} weight={600}>
        success: false
      </Label>
      <Label x={216} y={240} anchor="start" size={13} mono fill={MUTED}>
        error.issues[0]
      </Label>
      <Label x={436} y={210} size={20} fill={danger} weight={600}>
        ✗
      </Label>
    </Frame>
  );
}

/** The first watchout: `z.number()` takes 3.5 as it is; `.int()` is the word that refuses it. */
export function NumberInt() {
  const success = roleColour('success');
  const danger = roleColour('danger');
  return (
    <Frame name="number-int" width={460} height={250} labels="3.5 ผ่าน z.number(), แต่ 3.5 ไม่ผ่าน z.number().int()">
      <SketchRect seedKey="p18/int/value-1" x={12} y={30} w={104} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={64} y={62} size={18} mono>
        3.5
      </Label>
      <SketchArrow seedKey="p18/int/arrow-1" x1={118} y1={62} x2={148} y2={62} stroke={success} strokeWidth={2} />
      <SketchRect seedKey="p18/int/plain" x={152} y={30} w={170} h={64} rounded stroke={success} strokeWidth={2.2} />
      <Label x={237} y={62} size={15} mono fill={success}>
        z.number()
      </Label>
      <Label x={342} y={62} size={20} fill={success} weight={600}>
        ✓
      </Label>
      <Label x={378} y={62} anchor="start" size={15} fill={success}>
        ผ่าน
      </Label>

      <Label x={230} y={124} size={14} fill={MUTED}>
        ต่างกันคำเดียว
      </Label>

      <SketchRect seedKey="p18/int/value-2" x={12} y={156} w={104} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={64} y={188} size={18} mono>
        3.5
      </Label>
      <SketchArrow seedKey="p18/int/arrow-2" x1={118} y1={188} x2={148} y2={188} stroke={danger} strokeWidth={2} />
      <SketchRect seedKey="p18/int/int" x={152} y={156} w={200} h={64} rounded stroke={danger} strokeWidth={2.2} />
      <Label x={252} y={188} size={15} mono fill={danger}>
        z.number().int()
      </Label>
      <Label x={372} y={188} size={20} fill={danger} weight={600}>
        ✗
      </Label>
      <Label x={408} y={188} anchor="start" size={15} fill={danger}>
        ไม่ผ่าน
      </Label>
    </Frame>
  );
}

/** The second watchout: the sentence in `.describe()` is the sentence the model gets to read (chapter 19). */
export function DescribeToModel() {
  const accent = roleColour('accent');
  const muted = roleColour('neutral');
  return (
    <Frame name="describe-to-model" width={460} height={290} labels=".describe() ที่ field, ถ้อยคำเดียวกันไปอยู่ใน JSON Schema, แล้วโมเดลอ่านในบท 19">
      <SketchRect seedKey="p18/describe/field" x={12} y={40} w={170} h={72} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
      <Label x={26} y={76} anchor="start" size={15} mono fill={accent} weight={600}>
        .describe(&quot;…&quot;)
      </Label>

      <SketchArrow seedKey="p18/describe/arrow-1" x1={186} y1={76} x2={218} y2={76} stroke={INK} strokeWidth={1.8} />

      <SketchRect seedKey="p18/describe/schema" x={226} y={28} w={222} h={96} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={240} y={58} anchor="start" size={14} mono weight={600}>
        &quot;description&quot;
      </Label>
      <Label x={240} y={88} anchor="start" size={13} mono fill={MUTED}>
        &quot;อายุ 18 ถึง 120&quot;
      </Label>

      <SketchArrow seedKey="p18/describe/arrow-2" x1={300} y1={128} x2={300} y2={172} stroke={muted} strokeWidth={1.8} dashed />
      <Label x={312} y={150} anchor="start" size={14} fill={MUTED}>
        โมเดลอ่าน
      </Label>

      <SketchRect seedKey="p18/describe/model" x={226} y={176} w={222} h={88} rounded stroke={muted} strokeWidth={1.8} dashed />
      <Label x={337} y={206} size={16} fill={MUTED}>
        โมเดล
      </Label>
      <Label x={337} y={234} size={14} fill={MUTED}>
        บท 19
      </Label>
    </Frame>
  );
}
