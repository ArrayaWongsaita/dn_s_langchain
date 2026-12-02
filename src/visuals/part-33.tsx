// Drawings of Part 33: the message stack that folds into one summary card, the two knobs (trigger, keep),
// the real message counts of example(), and the context size with and without summarization (an illustration).
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchPath, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label({ x, y, children, size = 17, fill = INK, anchor = 'middle', mono = false, weight }: {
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

/** One message card with its role written at the left. The shape every picture of this Part is built from. */
function Message({ seed, x, y, w, h, role, stroke = INK, strokeWidth = 1.6, fill }: {
  seed: string;
  x: number;
  y: number;
  w: number;
  h: number;
  role: string;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
}) {
  return (
    <g>
      <SketchRect seedKey={seed} x={x} y={y} w={w} h={h} rounded stroke={stroke} strokeWidth={strokeWidth} fill={fill} />
      <Label x={x + 14} y={y + h / 2} anchor="start" size={13}>
        {role}
      </Label>
    </g>
  );
}

/**
 * The message stack of one long conversation: old cards on the left, and on the right what the state keeps —
 * one summary card plus the last three cards. Props: the old cards (`highlight="old"`), the summary card
 * (`"summary"`), the model that writes the summary (`"model"`, or `"cost"` for the watchout about the extra call),
 * or a summary that lost a detail (`"lossy"`).
 */
export function MessageFold({ highlight }: { highlight?: 'old' | 'summary' | 'model' | 'lossy' | 'cost' }) {
  const accent = roleColour('accent');
  const warning = roleColour('warning');
  const danger = roleColour('danger');
  const litOld = highlight === 'old';
  const litSummary = highlight === 'summary';
  const litModel = highlight === 'model';
  const litCost = highlight === 'cost';
  const lossy = highlight === 'lossy';

  const olds = [
    { y: 42, role: 'ผู้ใช้' },
    { y: 78, role: 'AI' },
    { y: 114, role: 'ผู้ใช้' },
    { y: 150, role: 'AI' },
    { y: 186, role: 'ผู้ใช้' },
  ];
  const kepts = [
    { y: 130, role: 'ผู้ใช้' },
    { y: 174, role: 'AI' },
    { y: 218, role: 'ผู้ใช้' },
  ];

  return (
    <Frame name="message-fold" width={460} height={300} labels="กองข้อความเก่าทั้งหมดถูกย่อเป็นข้อความสรุปหนึ่งใบ ส่วนใบล่าสุดยังอยู่ใน state">
      <Label x={87} y={22} size={13} fill={litOld ? accent : MUTED}>
        ทุกเทิร์น +2
      </Label>
      {olds.map((card, index) => (
        <Message
          key={card.y}
          seed={`p33/fold/old/${index}`}
          x={12}
          y={card.y}
          w={150}
          h={30}
          role={card.role}
          stroke={litOld ? accent : INK}
          strokeWidth={litOld ? 2.4 : 1.4}
          fill={litOld ? accent : undefined}
        />
      ))}
      <Label x={87} y={238} size={13} fill={litOld ? accent : MUTED}>
        ข้อความเก่า
      </Label>

      <SketchArrow seedKey="p33/fold/arrow" x1={172} y1={134} x2={266} y2={134} stroke={INK} strokeWidth={2} />
      <Label x={219} y={104} size={15}>
        ย่อ
      </Label>
      <SketchRect
        seedKey="p33/fold/model"
        x={186}
        y={150}
        w={66}
        h={26}
        rounded
        stroke={litModel ? accent : litCost ? warning : MUTED}
        strokeWidth={litModel || litCost ? 2.4 : 1.4}
        fill={litModel ? accent : litCost ? warning : undefined}
      />
      <Label x={219} y={163} size={13} fill={litModel ? accent : litCost ? warning : MUTED} weight={litModel || litCost ? 600 : undefined}>
        โมเดล
      </Label>

      <SketchRect
        seedKey="p33/fold/summary"
        x={276}
        y={42}
        w={172}
        h={70}
        rounded
        stroke={lossy ? danger : litSummary ? accent : INK}
        strokeWidth={lossy || litSummary ? 2.4 : 1.6}
        fill={lossy ? danger : litSummary ? accent : undefined}
      />
      <Label x={362} y={68} size={17}>
        สรุป
      </Label>
      <Label x={362} y={96} size={13} fill={lossy ? danger : MUTED}>
        {lossy ? 'เก็บไม่ครบ' : '1 ใบ'}
      </Label>

      {kepts.map((card, index) => (
        <Message key={card.y} seed={`p33/fold/kept/${index}`} x={276} y={card.y} w={172} h={40} role={card.role} />
      ))}
      <Label x={362} y={278} size={13} fill={MUTED}>
        ล่าสุด 3 ใบ
      </Label>
    </Frame>
  );
}

/**
 * The two knobs of the middleware as sliders: `trigger` (when summarization starts) and `keep` (how many of the
 * latest messages stay untouched). `highlight` lights the one a slide is about.
 */
export function Knobs({ highlight }: { highlight?: 'trigger' | 'keep' }) {
  const accent = roleColour('accent');
  const litTrigger = highlight === 'trigger';
  const litKeep = highlight === 'keep';
  const trackFrom = 132;
  const step = 26.5;
  const rows = [
    { name: 'trigger', value: 4, y: 70, note: 'เริ่มย่อเมื่อถึง', lit: litTrigger },
    { name: 'keep', value: 3, y: 170, note: 'เก็บใบล่าสุด', lit: litKeep },
  ];

  return (
    <Frame name="knobs" width={460} height={230} labels="สไลเดอร์สองตัว: trigger ตั้งไว้ที่ 4 และ keep ตั้งไว้ที่ 3">
      <Label x={444} y={24} anchor="end" size={13} fill={MUTED}>
        จำนวนข้อความ
      </Label>
      {rows.map((row) => {
        const thumb = trackFrom + row.value * step;
        return (
          <g key={row.name}>
            <Label x={16} y={row.y} anchor="start" size={17} mono>
              {row.name}
            </Label>
            <SketchPath
              seedKey={`p33/knobs/track/${row.name}`}
              d={`M${trackFrom},${row.y} L${trackFrom + 8 * step},${row.y}`}
              stroke={row.lit ? accent : INK}
              strokeWidth={row.lit ? 3 : 2}
            />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((tick) => (
              <SketchPath
                key={tick}
                seedKey={`p33/knobs/tick/${row.name}/${tick}`}
                d={`M${trackFrom + tick * step},${row.y + 6} L${trackFrom + tick * step},${row.y + 12}`}
                stroke={MUTED}
                strokeWidth={1.2}
              />
            ))}
            <SketchRect
              seedKey={`p33/knobs/thumb/${row.name}`}
              x={thumb - 12}
              y={row.y - 13}
              w={24}
              h={26}
              rounded
              stroke={row.lit ? accent : INK}
              strokeWidth={row.lit ? 2.6 : 2}
              fill={row.lit ? accent : undefined}
            />
            <SketchRect seedKey={`p33/knobs/value/${row.name}`} x={358} y={row.y - 14} w={40} h={28} rounded stroke={row.lit ? accent : INK} strokeWidth={row.lit ? 2.4 : 1.4} />
            <Label x={378} y={row.y} size={17} mono fill={row.lit ? accent : INK} weight={row.lit ? 600 : undefined}>
              {row.value}
            </Label>
            <Label x={trackFrom} y={row.y + 32} anchor="start" size={12} fill={row.lit ? accent : MUTED}>
              {row.note}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

/** The real counts of `example()`: 8 messages sent, 5 in the state, and one of those five is the summary. */
export function CountBars() {
  const accent = roleColour('accent');
  const unit = 35;
  const from = 108;
  return (
    <Frame name="count-bars" width={460} height={240} labels="แท่งนับ: ส่งไป 8 ข้อความ, ใน state 5 ข้อความ ซึ่งหนึ่งในนั้นเป็นข้อความสรุป">
      <Label x={444} y={22} anchor="end" size={13} fill={MUTED}>
        จำนวนข้อความ
      </Label>

      <Label x={94} y={66} anchor="end" size={15}>
        ส่งไป
      </Label>
      <SketchRect seedKey="p33/bars/sent" x={from} y={48} w={8 * unit} h={36} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={from + 8 * unit + 14} y={66} anchor="start" size={18} mono>
        8
      </Label>

      <Label x={94} y={156} anchor="end" size={15}>
        ใน state
      </Label>
      <SketchRect seedKey="p33/bars/kept" x={from} y={138} w={5 * unit} h={36} rounded stroke={INK} strokeWidth={1.6} />
      <SketchRect seedKey="p33/bars/summary" x={from} y={138} w={unit} h={36} rounded stroke={accent} strokeWidth={2.2} fill={accent} />
      <Label x={from + 5 * unit + 14} y={156} anchor="start" size={18} mono>
        5
      </Label>

      <SketchRect seedKey="p33/bars/legend-summary" x={from} y={204} w={16} h={16} rounded stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={from + 26} y={212} anchor="start" size={13}>
        สรุป
      </Label>
      <SketchRect seedKey="p33/bars/legend-kept" x={from + 90} y={204} w={16} h={16} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={from + 116} y={212} anchor="start" size={13}>
        ล่าสุด
      </Label>
    </Frame>
  );
}

/**
 * How much context a long conversation carries: without summarization it grows at every turn, with it the curve
 * comes back down each time the history is folded. An illustration, not a measurement.
 */
export function TokenCurve() {
  const accent = roleColour('accent');
  return (
    <Frame name="token-curve" width={460} height={300} labels="กราฟภาพประกอบ: เส้นประคือไม่มี summarization โตขึ้นทุกเทิร์น เส้นทึบคือมี summarization ขึ้นแล้วถูกตัดลงเป็นช่วงๆ">
      <SketchArrow seedKey="p33/curve/y" x1={56} y1={248} x2={56} y2={26} stroke={MUTED} strokeWidth={1.4} head={9} />
      <SketchArrow seedKey="p33/curve/x" x1={56} y1={248} x2={438} y2={248} stroke={MUTED} strokeWidth={1.4} head={9} />
      <Label x={64} y={20} anchor="start" size={13} fill={MUTED}>
        token
      </Label>
      <Label x={430} y={274} anchor="end" size={13} fill={MUTED}>
        รอบที่คุย
      </Label>
      <Label x={438} y={20} anchor="end" size={13} fill={MUTED}>
        ภาพประกอบ
      </Label>

      <SketchPath seedKey="p33/curve/plain" d="M56,244 L420,44" stroke={MUTED} strokeWidth={1.8} dashed />
      <SketchPath
        seedKey="p33/curve/summarized"
        d="M56,240 L110,196 L134,212 L188,158 L212,176 L266,124 L290,142 L344,92 L368,112 L420,72"
        stroke={accent}
        strokeWidth={2.2}
      />

      <SketchPath seedKey="p33/curve/legend-plain" d="M64,52 L92,52" stroke={MUTED} strokeWidth={1.8} dashed />
      <Label x={100} y={52} anchor="start" size={13} fill={MUTED}>
        ไม่มีย่อ
      </Label>
      <SketchPath seedKey="p33/curve/legend-summarized" d="M64,80 L92,80" stroke={accent} strokeWidth={2.2} />
      <Label x={100} y={80} anchor="start" size={13} fill={INK}>
        มีย่อ
      </Label>
    </Frame>
  );
}
