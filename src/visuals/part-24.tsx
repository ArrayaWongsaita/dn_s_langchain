// Drawings of Part 24: a function wrapped into a tool "card" with three labels, the JSON the model receives instead of
// code, a call by hand, a description that says when to use the tool, two tools with the same vague description, and a
// return value that is not text.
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
    <text x={x} y={y} xmlSpace="preserve" textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono)' : 'var(--rs-font)'}>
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

const ROWS = [
  { key: 'name', value: '"add"', y: 120 },
  { key: 'description', value: '"บวกเลขสองจำนวน"', y: 186 },
  { key: 'schema', value: 'z.object({ a, b })', y: 252 },
];

/**
 * The topic's one picture: a plain function above, wrapped by `tool()`, and the card it becomes with its three labels.
 * `highlight="wrap"` lights the function and the arrow, `highlight="name" | "description" | "schema"` lights one row.
 */
export function ToolCard({ highlight }: { highlight?: 'function' | 'wrap' | 'name' | 'description' | 'schema' }) {
  const accent = roleColour('accent');
  const litFunction = highlight === 'function' || highlight === 'wrap';
  const litWrap = highlight === 'wrap';
  return (
    <Frame name="tool-card" width={460} height={330} labels="ฟังก์ชันของเราเดินผ่าน tool() แล้วกลายเป็นการ์ดที่มี name, description และ schema ให้โมเดลอ่าน">
      <SketchRect
        seedKey="p24/card/function"
        x={110}
        y={12}
        w={240}
        h={68}
        rounded
        stroke={litFunction ? accent : INK}
        strokeWidth={litFunction ? 2.8 : 1.6}
      />
      <Label x={230} y={33}>
        ฟังก์ชันของเรา
      </Label>
      <Label x={230} y={59} mono>
        (a, b) =&gt; …
      </Label>

      <SketchArrow seedKey="p24/card/arrow" x1={230} y1={84} x2={230} y2={112} stroke={litWrap ? accent : INK} strokeWidth={litWrap ? 2.8 : 1.6} />
      <Label x={244} y={98} anchor="start" mono fill={litWrap ? accent : INK} weight={litWrap ? 600 : undefined}>
        tool()
      </Label>
      <Label x={446} y={98} anchor="end" fill={MUTED}>
        โมเดลอ่าน
      </Label>

      {ROWS.map((row) => {
        const lit = highlight === row.key;
        const whole = litWrap;
        return (
          <g key={row.key}>
            <SketchRect
              seedKey={`p24/card/row/${row.key}`}
              x={14}
              y={row.y}
              w={432}
              h={64}
              rounded
              stroke={lit || whole ? accent : INK}
              strokeWidth={lit ? 2.8 : whole ? 2.2 : 1.6}
              fill={lit ? accent : undefined}
            />
            <Label x={30} y={row.y + 32} anchor="start" mono fill={lit ? INK : MUTED} weight={lit ? 600 : undefined}>
              {row.key}
            </Label>
            <Label x={186} y={row.y + 32} anchor="start" mono>
              {row.value}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

/** What the library sends instead of the code: name, description and the zod schema turned into a JSON schema. */
export function ModelSees() {
  const lines = [
    '{',
    '  "name": "add",',
    '  "description": "บวกเลขสองจำนวน",',
    '  "parameters": {',
    '    "a": { "type": "number" },',
    '    "b": { "type": "number" }',
    '  }',
    '}',
  ];
  return (
    <Frame name="model-sees" width={460} height={288} labels="ก้อน JSON ที่โมเดลได้รับ มี name, description และ parameters ที่บอกชนิดของ a กับ b">
      <Label x={14} y={14} anchor="start" fill={MUTED}>
        สิ่งที่โมเดลได้รับ
      </Label>
      <SketchRect seedKey="p24/sees/block" x={14} y={28} w={432} h={236} rounded stroke={INK} />
      {lines.map((line, index) => (
        <Label key={line} x={30} y={56 + index * 26} anchor="start" mono>
          {line}
        </Label>
      ))}
    </Frame>
  );
}

/** The call we make ourselves in this chapter: one object in, the function runs, a string comes back. */
export function CallByHand() {
  const accent = roleColour('accent');
  const success = roleColour('success');
  return (
    <Frame name="call-by-hand" width={460} height={300} labels="addTool.invoke รับ object ที่มี a กับ b, schema ตรวจก่อน, ฟังก์ชันรัน แล้วคืนข้อความ">
      <SketchRect seedKey="p24/call/invoke" x={50} y={10} w={360} h={56} rounded stroke={accent} strokeWidth={2.4} />
      <Label x={230} y={38} mono>
        addTool.invoke({'{ a: 2, b: 3 }'})
      </Label>

      <SketchArrow seedKey="p24/call/check" x1={230} y1={70} x2={230} y2={104} stroke={INK} />
      <Label x={244} y={84} anchor="start">
        schema ตรวจก่อน
      </Label>

      <SketchRect seedKey="p24/call/function" x={110} y={112} w={240} h={64} rounded stroke={INK} />
      <Label x={230} y={144}>
        ฟังก์ชันของเรา
      </Label>

      <SketchArrow seedKey="p24/call/back" x1={230} y1={180} x2={230} y2={214} stroke={success} />
      <Label x={244} y={194} anchor="start" fill={success}>
        คืนข้อความ
      </Label>

      <SketchRect seedKey="p24/call/result" x={170} y={220} w={120} h={64} rounded stroke={success} strokeWidth={2.2} />
      <Label x={230} y={252} mono>
        &quot;5&quot;
      </Label>
    </Frame>
  );
}

/** One description as one string: the line that says what it does, and the line that says when to use it. */
export function WhenToUse() {
  const success = roleColour('success');
  return (
    <Frame name="when-to-use" width={460} height={270} labels="คำอธิบายหนึ่งข้อความสองบรรทัด: ทำอะไร และเมื่อไรใช้ ซึ่งเป็นบรรทัดที่ช่วยให้เลือกถูก">
      <Label x={14} y={24} anchor="start" mono fill={MUTED}>
        description
      </Label>
      <SketchRect seedKey="p24/when/field" x={14} y={48} w={324} h={164} rounded stroke={INK} />
      <Label x={32} y={92} anchor="start" mono>
        &quot;บวกเลขสองจำนวน
      </Label>
      <SketchRect seedKey="p24/when/tint" x={18} y={136} w={316} h={60} rounded stroke={success} strokeWidth={0.8} fill={success} />
      <Label x={32} y={166} anchor="start" mono fill={success} weight={600}>
        ใช้เมื่อผู้ใช้ถามผลรวม&quot;
      </Label>
      <Label x={352} y={92} anchor="start">
        ทำอะไร
      </Label>
      <Label x={352} y={166} anchor="start" fill={success} weight={600}>
        เมื่อไรใช้
      </Label>
    </Frame>
  );
}

/** The mistake: two tools whose descriptions are the same, so a question points at both of them. */
export function TwoVague() {
  const danger = roleColour('danger');
  return (
    <Frame name="two-vague" width={460} height={300} labels="สองเครื่องมือ check_stock กับ check_price มีคำอธิบายเดียวกันว่าดูข้อมูลสินค้า คำถามหนึ่งข้อจึงชี้ไปได้ทั้งสองใบ">
      <SketchRect seedKey="p24/vague/question" x={14} y={104} w={150} h={84} rounded stroke={INK} />
      <Label x={89} y={146} mono>
        &quot;มีสต็อกไหม&quot;
      </Label>

      <SketchArrow seedKey="p24/vague/arrow-a" x1={168} y1={124} x2={196} y2={58} stroke={danger} dashed />
      <SketchArrow seedKey="p24/vague/arrow-b" x1={168} y1={168} x2={196} y2={214} stroke={danger} dashed />

      <SketchRect seedKey="p24/vague/card-a" x={200} y={12} w={240} h={76} rounded stroke={INK} />
      <Label x={320} y={37} mono weight={600}>
        check_stock
      </Label>
      <Label x={320} y={63} mono fill={danger}>
        &quot;ดูข้อมูลสินค้า&quot;
      </Label>

      <SketchRect seedKey="p24/vague/card-b" x={200} y={176} w={240} h={76} rounded stroke={INK} />
      <Label x={320} y={201} mono weight={600}>
        check_price
      </Label>
      <Label x={320} y={227} mono fill={danger}>
        &quot;ดูข้อมูลสินค้า&quot;
      </Label>

      <Label x={320} y={278} anchor="middle" fill={danger} weight={600}>
        เลือกไม่ถูก
      </Label>
    </Frame>
  );
}

/** The second mistake: a Date object cannot become the text that goes back to the model. */
export function ReturnShape() {
  const danger = roleColour('danger');
  const success = roleColour('success');
  return (
    <Frame name="return-shape" width={460} height={280} labels="คืน new Date() ได้ object ที่ไม่ใช่ข้อความ เทียบกับ toISOString ที่ได้ข้อความที่ส่งต่อได้">
      <SketchRect seedKey="p24/return/date" x={14} y={44} w={266} h={76} rounded stroke={danger} strokeWidth={2.2} />
      <Label x={147} y={82} mono>
        new Date()
      </Label>
      <Label x={294} y={70} anchor="start" mono fill={danger}>
        Date object
      </Label>
      <Label x={294} y={96} anchor="start" fill={danger}>
        ไม่ใช่ข้อความ
      </Label>

      <SketchRect seedKey="p24/return/iso" x={14} y={182} w={266} h={76} rounded stroke={success} strokeWidth={2.2} />
      <Label x={147} y={220} mono>
        new Date().toISOString()
      </Label>
      <Label x={294} y={208} anchor="start" mono fill={success}>
        string
      </Label>
      <Label x={294} y={234} anchor="start" fill={success}>
        ส่งต่อได้
      </Label>
    </Frame>
  );
}
