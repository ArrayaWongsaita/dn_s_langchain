// Drawings of Part 12: one sentence cut into the pieces a model counts, Thai beside English, the tokens going in and
// coming out, the sum of the two counts, the free plan's two kinds of ceiling, and the history resent every turn.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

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

/** The Thai sentence of the Part, cut into the pieces a model would count: the widths do not follow the words. */
const SENTENCE = 'ฉันไปตลาดมาแต่เช้า';
const CUT = [
  { text: 'ฉัน', x: 58, w: 56 },
  { text: 'ไป', x: 122, w: 40 },
  { text: 'ตลา', x: 170, w: 56 },
  { text: 'ด', x: 234, w: 26 },
  { text: 'มาแต่', x: 268, w: 76 },
  { text: 'เช้า', x: 352, w: 50 },
];

/**
 * One sentence cut into pieces: the shape every explanation of this Part starts from. Props: the piece a slide is about
 * (`highlight`), or the beginner's mistake of counting words, marked on the cut that falls inside a word (`wrong="word"`).
 */
export function TokenPieces({ highlight, wrong }: { highlight?: number; wrong?: 'word' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  return (
    <Frame name="token-pieces" width={460} height={220} labels="ประโยคไทยหนึ่งประโยคถูกตัดเป็นชิ้นหกชิ้น แต่ละชิ้นคือหนึ่ง token">
      <SketchRect seedKey="p12/pieces/sentence" x={8} y={8} w={444} h={52} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={230} y={34} size={17} mono>
        “{SENTENCE}”
      </Label>

      <SketchArrow seedKey="p12/pieces/arrow" x1={230} y1={64} x2={230} y2={86} stroke={INK} strokeWidth={2} />
      <Label x={246} y={75} anchor="start" size={13} fill={MUTED}>
        ตัดเป็นชิ้น
      </Label>

      {CUT.map((piece, index) => {
        const on = highlight === index;
        return (
          <g key={piece.text}>
            <SketchRect
              seedKey={`p12/pieces/${piece.text}`}
              x={piece.x}
              y={92}
              w={piece.w}
              h={48}
              rounded
              stroke={on ? accent : INK}
              strokeWidth={on ? 2.6 : 1.6}
              fill={on ? accent : undefined}
            />
            <Label x={piece.x + piece.w / 2} y={116} size={17} mono weight={on ? 600 : undefined}>
              {piece.text}
            </Label>
          </g>
        );
      })}

      {wrong === 'word' ? (
        <g>
          <SketchLine seedKey="p12/pieces/midcut" x1={226} y1={86} x2={226} y2={146} stroke={danger} strokeWidth={2.2} dashed />
          <Label x={226} y={162} size={13} fill={danger} weight={600}>
            ตัดกลางคำได้
          </Label>
        </g>
      ) : (
        <Label x={198} y={162} size={14} fill={accent} weight={600} mono>
          1 token
        </Label>
      )}

      <Label x={230} y={196} size={13} fill={MUTED}>
        ภาพประกอบ การตัดจริงขึ้นกับรุ่นของโมเดล
      </Label>
    </Frame>
  );
}

const THAI_PIECES = [
  { text: 'วันนี้', x: 72, w: 50 },
  { text: 'ฉัน', x: 128, w: 42 },
  { text: 'ไป', x: 176, w: 34 },
  { text: 'ตลา', x: 216, w: 46 },
  { text: 'ด', x: 268, w: 24 },
  { text: 'แต่', x: 298, w: 42 },
  { text: 'เช้า', x: 346, w: 46 },
];
const ENGLISH_PIECES = [
  { text: 'Today I', x: 72, w: 92 },
  { text: 'went to', x: 170, w: 96 },
  { text: 'the market', x: 272, w: 124 },
];

/** The same meaning in two languages: Thai becomes many small pieces, English a few big ones. Illustration, not a measurement. */
export function TwoLanguages() {
  return (
    <Frame name="two-languages" width={460} height={290} labels="ประโยคไทยความหมายเดียวกันถูกตัดเป็นชิ้นเล็กเจ็ดชิ้น ประโยคอังกฤษตัดเป็นชิ้นใหญ่สามชิ้น">
      <Label x={8} y={46} anchor="start" size={16} weight={600}>
        ไทย
      </Label>
      {THAI_PIECES.map((piece) => (
        <g key={piece.text}>
          <SketchRect seedKey={`p12/th/${piece.text}`} x={piece.x} y={26} w={piece.w} h={40} rounded stroke={INK} strokeWidth={1.6} />
          <Label x={piece.x + piece.w / 2} y={46} size={15} mono>
            {piece.text}
          </Label>
        </g>
      ))}
      <Label x={72} y={86} anchor="start" size={13} fill={MUTED}>
        ชิ้นเล็ก หลายชิ้น
      </Label>

      <Label x={8} y={178} anchor="start" size={16} weight={600}>
        อังกฤษ
      </Label>
      {ENGLISH_PIECES.map((piece) => (
        <g key={piece.text}>
          <SketchRect seedKey={`p12/en/${piece.text}`} x={piece.x} y={158} w={piece.w} h={40} rounded stroke={INK} strokeWidth={1.6} />
          <Label x={piece.x + piece.w / 2} y={178} size={15} mono>
            {piece.text}
          </Label>
        </g>
      ))}
      <Label x={72} y={218} anchor="start" size={13} fill={MUTED}>
        ชิ้นใหญ่ ไม่กี่ชิ้น
      </Label>

      <Label x={230} y={262} size={13} fill={MUTED}>
        ภาพประกอบ การตัดจริงขึ้นกับรุ่นของโมเดล
      </Label>
    </Frame>
  );
}

/** What goes to the model and what comes back, with the count that belongs to each side. */
export function TokenFlow({ highlight }: { highlight?: 'input' | 'output' }) {
  const accent = roleColour('accent');
  const lit = (side: 'input' | 'output') => highlight === side;
  return (
    <Frame name="token-flow" width={460} height={300} labels="messages ถูกส่งเข้าโมเดล นับเป็น input_tokens แล้วโมเดลเขียนคำตอบออกมา นับเป็น output_tokens">
      <SketchRect
        seedKey="p12/flow/messages"
        x={8}
        y={8}
        w={444}
        h={72}
        rounded
        stroke={lit('input') ? accent : INK}
        strokeWidth={lit('input') ? 2.6 : 1.6}
        fill={lit('input') ? accent : undefined}
      />
      <Label x={230} y={34} size={16} mono weight={lit('input') ? 600 : undefined}>
        messages
      </Label>
      <Label x={230} y={60} size={12} fill={MUTED}>
        system + ประวัติ + คำถาม
      </Label>

      <SketchArrow seedKey="p12/flow/in" x1={230} y1={82} x2={230} y2={116} stroke={lit('input') ? accent : INK} strokeWidth={lit('input') ? 2.6 : 2} />
      <Label x={246} y={99} anchor="start" size={14} fill={lit('input') ? accent : INK} mono weight={lit('input') ? 600 : undefined}>
        input_tokens
      </Label>

      <SketchRect seedKey="p12/flow/model" x={150} y={120} w={160} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={230} y={152} size={16}>
        โมเดล
      </Label>

      <SketchArrow seedKey="p12/flow/out" x1={230} y1={188} x2={230} y2={222} stroke={lit('output') ? accent : INK} strokeWidth={lit('output') ? 2.6 : 2} />
      <Label x={246} y={205} anchor="start" size={14} fill={lit('output') ? accent : INK} mono weight={lit('output') ? 600 : undefined}>
        output_tokens
      </Label>

      <SketchRect
        seedKey="p12/flow/answer"
        x={8}
        y={226}
        w={444}
        h={64}
        rounded
        stroke={lit('output') ? accent : INK}
        strokeWidth={lit('output') ? 2.6 : 1.6}
        fill={lit('output') ? accent : undefined}
      />
      <Label x={230} y={248} size={16} weight={lit('output') ? 600 : undefined}>
        คำตอบ
      </Label>
      <Label x={230} y={276} size={12} fill={MUTED}>
        ทุกอย่างที่โมเดลเขียนกลับมา
      </Label>
    </Frame>
  );
}

const CHIPS = [
  { label: 'input_tokens', value: '22', x: 8, w: 132 },
  { label: 'output_tokens', value: '10', x: 170, w: 132 },
  { label: 'total_tokens', value: '32', x: 332, w: 120 },
];

/** The two counts added up: `total_tokens` is the sum, not a third thing to read. */
export function TokenSum() {
  const accent = roleColour('accent');
  return (
    <Frame name="token-sum" width={460} height={190} labels="input_tokens 22 บวก output_tokens 10 เท่ากับ total_tokens 32">
      {CHIPS.map((chip) => {
        const total = chip.label === 'total_tokens';
        return (
          <g key={chip.label}>
            <SketchRect
              seedKey={`p12/sum/${chip.label}`}
              x={chip.x}
              y={36}
              w={chip.w}
              h={76}
              rounded
              stroke={total ? accent : INK}
              strokeWidth={total ? 2.4 : 1.6}
              fill={total ? accent : undefined}
            />
            <Label x={chip.x + chip.w / 2} y={60} size={12} mono>
              {chip.label}
            </Label>
            <Label x={chip.x + chip.w / 2} y={98} size={24} mono weight={600} fill={total ? accent : INK}>
              {chip.value}
            </Label>
          </g>
        );
      })}
      <Label x={152} y={74} size={26}>
        +
      </Label>
      <Label x={314} y={74} size={26}>
        =
      </Label>
      <Label x={230} y={148} size={12} fill={MUTED}>
        ผลรันจริงบท 08
      </Label>
    </Frame>
  );
}

const LIMITS = [
  { value: '30 คำขอ/นาที', tag: 'นับคำขอ' },
  { value: '1,000 คำขอ/วัน', tag: 'นับคำขอ' },
  { value: '8,000 token/นาที', tag: 'นับ token' },
];

/** The free plan's ceiling, counted two ways at once; the token row is the one this chapter is about. */
export function FreeLimits() {
  const accent = roleColour('accent');
  return (
    <Frame name="free-limits" width={460} height={280} labels="เพดานแพลนฟรี: 30 คำขอต่อนาที 1,000 คำขอต่อวัน 8,000 token ต่อนาที แบ่งแล้วได้ประมาณ 266 token ต่อคำขอ">
      {LIMITS.map((limit, index) => {
        const y = 8 + index * 60;
        const on = limit.tag === 'นับ token';
        return (
          <g key={limit.value}>
            <SketchRect
              seedKey={`p12/limits/${index}`}
              x={8}
              y={y}
              w={444}
              h={52}
              rounded
              stroke={on ? accent : INK}
              strokeWidth={on ? 2.4 : 1.6}
              fill={on ? accent : undefined}
            />
            <Label x={26} y={y + 26} anchor="start" size={15} mono weight={on ? 600 : undefined}>
              {limit.value}
            </Label>
            <Label x={434} y={y + 26} anchor="end" size={13} fill={on ? accent : MUTED} weight={on ? 600 : undefined}>
              {limit.tag}
            </Label>
          </g>
        );
      })}

      <Label x={230} y={214} size={22} mono weight={600}>
        8,000 ÷ 30 ≈ 266
      </Label>
      <Label x={230} y={242} size={13} fill={MUTED}>
        token ต่อคำขอ
      </Label>
    </Frame>
  );
}

const TURN_THREE = [32, 60, 88, 116, 144];

/** Turn one sends one message; turn three sends five, and all of them count as input again. */
export function HistoryResent() {
  const accent = roleColour('accent');
  return (
    <Frame name="history-resent" width={460} height={280} labels="เทิร์นแรกส่งหนึ่งข้อความ เทิร์นที่สามส่งห้าข้อความ ทั้งสองเทิร์นนับเป็น input_tokens ใหม่">
      <Label x={118} y={18} size={14} fill={MUTED}>
        เทิร์น 1 · 1 ข้อความ
      </Label>
      <Label x={342} y={18} size={14} fill={MUTED}>
        เทิร์น 3 · 5 ข้อความ
      </Label>

      <SketchRect seedKey="p12/history/one" x={36} y={32} w={164} h={34} rounded stroke={INK} strokeWidth={1.6} />
      {TURN_THREE.map((y) => (
        <SketchRect key={y} seedKey={`p12/history/${y}`} x={260} y={y} w={164} h={22} rounded stroke={INK} strokeWidth={1.4} />
      ))}

      <SketchArrow seedKey="p12/history/a" x1={118} y1={70} x2={118} y2={196} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="p12/history/b" x1={342} y1={170} x2={342} y2={196} stroke={INK} strokeWidth={1.8} />

      <SketchRect seedKey="p12/history/input" x={8} y={200} w={444} h={64} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
      <Label x={230} y={224} size={16} mono weight={600}>
        input_tokens
      </Label>
      <Label x={230} y={250} size={12} fill={MUTED}>
        นับทั้งก้อนใหม่ทุกเทิร์น
      </Label>
    </Frame>
  );
}
