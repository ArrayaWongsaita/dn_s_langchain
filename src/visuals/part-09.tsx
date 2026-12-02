// Drawings of Part 9: the role → class table, the array of message objects against the JSON it becomes,
// one message opened into its type and content, a bare string becoming one HumanMessage, and the two ways
// to write a message (an object or a class).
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

type Row = { role: string; cls: string; dim?: boolean };

const ROWS: Row[] = [
  { role: '"system"', cls: 'SystemMessage' },
  { role: '"user"', cls: 'HumanMessage' },
  { role: '"assistant"', cls: 'AIMessage', dim: true },
];

/**
 * The chapter 03 role next to the class of the same message: `"system"` ↔ `SystemMessage`, `"user"` ↔ `HumanMessage`,
 * and `"assistant"` ↔ `AIMessage`, greyed because chapter 10 sends it. `highlight` lights one class.
 */
export function MessageClasses({ highlight }: { highlight?: 'system' | 'user' }) {
  const accent = roleColour('accent');
  const lit = (cls: string) => (highlight === 'system' && cls === 'SystemMessage') || (highlight === 'user' && cls === 'HumanMessage');
  return (
    <Frame name="message-classes" width={460} height={310} labels="role system คือ SystemMessage, role user คือ HumanMessage, role assistant คือ AIMessage">
      <Label x={81} y={26} size={14} fill={MUTED}>
        role ในบท 03
      </Label>
      <Label x={370} y={26} size={14} fill={MUTED}>
        คลาสในบทนี้
      </Label>

      {ROWS.map((row, index) => {
        const y = 48 + index * 86;
        const grey = row.dim;
        return (
          <g key={row.cls}>
            <SketchRect seedKey={`p9/classes/${row.cls}/role`} x={8} y={y} w={146} h={66} rounded stroke={grey ? MUTED : INK} strokeWidth={1.6} />
            <Label x={81} y={y + 33} size={15} mono fill={grey ? MUTED : INK}>
              {row.role}
            </Label>

            {grey ? (
              <Label x={221} y={y + 33} size={14} fill={MUTED}>
                บท 10
              </Label>
            ) : (
              <SketchArrow seedKey={`p9/classes/${row.cls}/arrow`} x1={162} y1={y + 33} x2={278} y2={y + 33} stroke={lit(row.cls) ? accent : INK} strokeWidth={1.8} />
            )}

            <SketchRect
              seedKey={`p9/classes/${row.cls}/cls`}
              x={286}
              y={y}
              w={166}
              h={66}
              rounded
              stroke={lit(row.cls) ? accent : grey ? MUTED : INK}
              strokeWidth={lit(row.cls) ? 2.8 : 1.6}
              fill={lit(row.cls) ? accent : undefined}
            />
            <Label x={369} y={y + 33} size={16} mono fill={grey ? MUTED : INK} weight={lit(row.cls) ? 600 : undefined}>
              {row.cls}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

// One entry per line of a box: its x (the indent), its y, and the text. SVG drops leading spaces, so the indent is an x.
const CODE_LINES: [number, string][] = [
  [30, 'model.invoke(['],
  [42, 'new SystemMessage("…"),'],
  [42, 'new HumanMessage("…"),'],
  [30, '])'],
];
const WRONG_CODE_LINES: [number, string][] = [
  [30, 'model.invoke(['],
  [42, 'new HumanMessage("…"),'],
  [42, 'new SystemMessage("…"),'],
  [30, '])'],
];
const JSON_LINES: [number, string][] = [
  [30, '{ "messages": ['],
  [42, '{ "role": "system", "content": "…" },'],
  [42, '{ "role": "user", "content": "…" }'],
  [36, '] }'],
];
const WRONG_JSON_LINES: [number, string][] = [
  [30, '{ "messages": ['],
  [42, '{ "role": "user", "content": "…" },'],
  [42, '{ "role": "system", "content": "…" }'],
  [36, '] }'],
];

/**
 * What we write into `invoke` and the JSON `ChatGroq` sends: two objects with a `role` and a `content`.
 * `highlight="in"` lights the array we write; `wrong="order"` puts the system message second, in red.
 */
export function RequestShape({ highlight, wrong }: { highlight?: 'in'; wrong?: 'order' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const code = wrong === 'order' ? WRONG_CODE_LINES : CODE_LINES;
  const json = wrong === 'order' ? WRONG_JSON_LINES : JSON_LINES;
  const systemLine = 1; // the system message: second line of the array, third row of the JSON
  const jsonSystemRow = 2;
  return (
    <Frame name="request-shape" width={460} height={330} labels="array ของข้อความที่เขียนในโค้ด และ JSON ที่ส่งไปจริง ซึ่งเป็น role กับ content สองใบ">
      <Label x={22} y={18} size={14} fill={MUTED} anchor="start">
        ในโค้ด
      </Label>
      <SketchRect
        seedKey="p9/request/code"
        x={12}
        y={36}
        w={436}
        h={104}
        rounded
        stroke={highlight === 'in' ? accent : INK}
        strokeWidth={highlight === 'in' ? 2.8 : 1.6}
      />
      {code.map(([x, line], index) => (
        <Label key={line} x={x} y={62 + index * 22} size={15} mono anchor="start" fill={wrong === 'order' && index === systemLine ? danger : INK}>
          {line}
        </Label>
      ))}

      <SketchArrow seedKey="p9/request/arrow" x1={190} y1={146} x2={190} y2={176} stroke={INK} strokeWidth={1.8} />
      <Label x={204} y={161} size={14} fill={MUTED} anchor="start">
        แปลงเป็น JSON
      </Label>

      <Label x={22} y={186} size={14} fill={MUTED} anchor="start">
        ที่ส่งไปจริง (JSON)
      </Label>
      <SketchRect seedKey="p9/request/json" x={12} y={204} w={436} h={104} rounded stroke={INK} strokeWidth={1.6} />
      {json.map(([x, line], index) => (
        <Label key={line} x={x} y={230 + index * 22} size={14} mono anchor="start" fill={wrong === 'order' && index === jsonSystemRow ? danger : INK}>
          {line}
        </Label>
      ))}
    </Frame>
  );
}

/** One message opened up: the class on top, then its two fields — `type` (which the class sets) and `content`. */
export function MessageInside({ highlight }: { highlight?: 'type' | 'content' }) {
  const accent = roleColour('accent');
  const lit = (field: 'type' | 'content') => highlight === field;
  const rows: { field: 'type' | 'content'; value: string; y: number }[] = [
    { field: 'type', value: '"human"', y: 110 },
    { field: 'content', value: '"ฟ้าสีอะไร"', y: 158 },
  ];
  return (
    <Frame name="message-inside" width={460} height={200} labels="ข้อความหนึ่งใบ: คลาส HumanMessage, type คือ human, content คือฟ้าสีอะไร">
      <SketchRect seedKey="p9/inside/card" x={12} y={12} w={436} h={168} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={30} y={44} size={17} mono anchor="start">
        HumanMessage
      </Label>
      <SketchLine seedKey="p9/inside/divider" x1={30} y1={74} x2={430} y2={74} stroke={MUTED} strokeWidth={1.2} dashed />
      {rows.map((row) => (
        <g key={row.field}>
          {lit(row.field) ? (
            <SketchRect seedKey={`p9/inside/${row.field}/tint`} x={24} y={row.y - 20} w={412} h={40} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
          ) : null}
          <Label x={30} y={row.y} size={14} mono anchor="start" fill={lit(row.field) ? accent : MUTED} weight={lit(row.field) ? 600 : undefined}>
            {row.field}
          </Label>
          <Label x={140} y={row.y} size={17} mono anchor="start" weight={lit(row.field) ? 600 : undefined}>
            {row.value}
          </Label>
        </g>
      ))}
    </Frame>
  );
}

/** A bare string sent to `invoke` is one `HumanMessage`: the shortcut of chapter 07. */
export function BareString() {
  return (
    <Frame name="bare-string" width={460} height={250} labels="model.invoke กับ string เดี่ยว เท่ากับ new HumanMessage หนึ่งใบ">
      <Label x={22} y={18} size={14} fill={MUTED} anchor="start">
        ที่เราส่ง
      </Label>
      <SketchRect seedKey="p9/string/call" x={12} y={36} w={436} h={66} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={230} y={69} size={17} mono>
        model.invoke(&quot;ฟ้าสีอะไร&quot;)
      </Label>

      <SketchArrow seedKey="p9/string/arrow" x1={230} y1={110} x2={230} y2={142} stroke={INK} strokeWidth={1.8} />
      <Label x={246} y={126} size={15} anchor="start">
        เท่ากับ
      </Label>

      <SketchRect seedKey="p9/string/message" x={12} y={150} w={436} h={66} rounded stroke={roleColour('accent')} strokeWidth={2.4} />
      <Label x={230} y={183} size={17} mono>
        new HumanMessage(&quot;ฟ้าสีอะไร&quot;)
      </Label>
      <Label x={230} y={234} size={14} fill={MUTED}>
        ข้อความหนึ่งใบ
      </Label>
    </Frame>
  );
}

/** The two ways to write the same message: an object with a role (it works) and the class the course uses. */
export function PlainVsClass() {
  const success = roleColour('success');
  const accent = roleColour('accent');
  return (
    <Frame name="plain-vs-class" width={460} height={240} labels="object ที่มี role กับ content ใช้ได้ และ new HumanMessage คือแบบที่คอร์สใช้">
      <SketchRect seedKey="p9/plain/object" x={12} y={16} w={436} h={84} rounded stroke={MUTED} strokeWidth={1.6} />
      <Label x={28} y={48} size={15} mono anchor="start">
        {'{ role: "user",'}
      </Label>
      <Label x={28} y={80} size={15} mono anchor="start">
        {'  content: "ฟ้าสีอะไร" }'}
      </Label>
      <Label x={430} y={48} size={14} fill={success} anchor="end">
        ใช้ได้
      </Label>

      <Label x={230} y={122} size={15} fill={MUTED}>
        หรือ
      </Label>

      <SketchRect seedKey="p9/plain/class" x={12} y={136} w={436} h={84} rounded stroke={accent} strokeWidth={2.4} />
      <Label x={28} y={168} size={15} mono anchor="start">
        new HumanMessage(&quot;ฟ้าสีอะไร&quot;)
      </Label>
      <Label x={28} y={198} size={14} fill={accent} anchor="start">
        คอร์สใช้แบบนี้
      </Label>
    </Frame>
  );
}
