// Drawings of Part 36: the sentence that goes through an embedding model and comes back as a row of numbers,
// the 2-D map of meanings, the chat model next to the embedding model, the real first numbers of example(),
// two models that cannot be compared, and the vector length meeting a database column.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchEllipse, SketchPath, SketchRect } from '../components';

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

/** The heights of the small bars that stand for numbers; the same on every slide, so the picture does not move. */
const BARS = [10, 16, 7, 22, 12, 28, 9, 18, 13, 24, 8, 20, 11, 26, 14, 19];

/**
 * The Part's one picture: a sentence goes into the embedding model, and a row of little bars comes out, 768 of them.
 * `highlight` lights the box or the row a slide is about: `"text"`, `"model"`, `"numbers"` or `"length"`.
 */
export function TextToNumbers({ highlight }: { highlight?: 'text' | 'model' | 'numbers' | 'length' }) {
  const accent = roleColour('accent');
  const litText = highlight === 'text';
  const litModel = highlight === 'model';
  const litNumbers = highlight === 'numbers';
  const litLength = highlight === 'length';
  const barY = 232;
  const barFrom = 57;
  const barW = 16;
  const barGap = 6;

  return (
    <Frame name="text-to-numbers" width={460} height={290} labels="ประโยค แมวนั่งบนโซฟา เข้าโมเดล embedding แล้วออกมาเป็นแท่งตัวเลข 768 ตัว">
      <SketchRect
        seedKey="p36/t2n/text"
        x={60}
        y={14}
        w={340}
        h={48}
        rounded
        stroke={litText ? accent : INK}
        strokeWidth={litText ? 2.4 : 1.6}
        fill={litText ? accent : undefined}
      />
      <Label x={230} y={38} size={17} fill={litText ? accent : INK} weight={litText ? 600 : undefined}>
        แมวนั่งบนโซฟา
      </Label>

      <SketchArrow seedKey="p36/t2n/arrow-in" x1={230} y1={68} x2={230} y2={96} stroke={MUTED} strokeWidth={1.6} head={9} />
      <Label x={246} y={82} anchor="start" size={13} fill={MUTED}>
        ส่งเข้า
      </Label>

      <SketchRect
        seedKey="p36/t2n/model"
        x={110}
        y={102}
        w={240}
        h={52}
        rounded
        stroke={litModel ? accent : INK}
        strokeWidth={litModel ? 2.4 : 1.7}
        fill={litModel ? accent : undefined}
      />
      <Label x={230} y={128} size={16} fill={litModel ? accent : INK} weight={litModel ? 600 : undefined}>
        โมเดล embedding
      </Label>

      <SketchArrow seedKey="p36/t2n/arrow-out" x1={230} y1={158} x2={230} y2={186} stroke={MUTED} strokeWidth={1.6} head={9} />
      <Label x={246} y={172} anchor="start" size={13} fill={MUTED}>
        ได้
      </Label>

      {BARS.map((height, index) => (
        <SketchRect
          key={index}
          seedKey={`p36/t2n/bar/${index}`}
          x={barFrom + index * (barW + barGap)}
          y={barY - height}
          w={barW}
          h={height}
          stroke={litNumbers ? accent : INK}
          strokeWidth={1.3}
          fill={litNumbers ? accent : undefined}
        />
      ))}
      <Label x={414} y={barY - 10} size={18} fill={MUTED}>
        ⋯
      </Label>
      <Label x={230} y={262} size={15} fill={litLength ? accent : MUTED} weight={litLength ? 600 : undefined}>
        ตัวเลข 768 ตัว
      </Label>
    </Frame>
  );
}

/**
 * The map metaphor: แมว and หมา sit close together, รถยนต์ sits far away. An illustration — the real vectors have
 * 768 dimensions. `highlight="pair"` lights the two words that mean the same kind of thing.
 */
export function MeaningMap({ highlight }: { highlight?: 'pair' }) {
  const accent = roleColour('accent');
  const pair = highlight === 'pair';
  const dot = (seed: string, x: number, y: number, lit: boolean) => (
    <SketchEllipse seedKey={seed} cx={x} cy={y} w={13} h={13} stroke={lit ? accent : INK} strokeWidth={lit ? 2.2 : 1.6} fill={lit ? accent : INK} fillOpacity={lit ? 0.9 : 0.7} />
  );

  return (
    <Frame name="meaning-map" width={460} height={300} labels="แผนที่สองแกน: จุด แมว กับ หมา อยู่ใกล้กัน จุด รถยนต์ อยู่ไกลออกไป เป็นภาพประกอบ ของจริงมี 768 มิติ">
      <SketchArrow seedKey="p36/map/y" x1={58} y1={262} x2={58} y2={30} stroke={MUTED} strokeWidth={1.4} head={9} />
      <SketchArrow seedKey="p36/map/x" x1={58} y1={262} x2={440} y2={262} stroke={MUTED} strokeWidth={1.4} head={9} />

      {dot('p36/map/dot/cat', 150, 110, pair)}
      <Label x={150} y={82} size={17} fill={pair ? accent : INK} weight={pair ? 600 : undefined}>
        แมว
      </Label>
      {dot('p36/map/dot/dog', 208, 152, pair)}
      <Label x={208} y={124} size={17} fill={pair ? accent : INK} weight={pair ? 600 : undefined}>
        หมา
      </Label>
      {dot('p36/map/dot/car', 372, 216, false)}
      <Label x={372} y={188} size={17}>
        รถยนต์
      </Label>

      <Label x={440} y={286} anchor="end" size={13} fill={MUTED}>
        768 มิติ · ภาพประกอบ
      </Label>
    </Frame>
  );
}

/**
 * The two jobs side by side: a chat model answers with text, an embedding model answers with numbers — another class,
 * another provider and another key. `highlight` lights the column a slide is about.
 */
export function ChatVsEmbedding({ highlight }: { highlight?: 'chat' | 'embed' }) {
  const accent = roleColour('accent');
  const litChat = highlight === 'chat';
  const litEmbed = highlight === 'embed';

  const column = (side: 'chat' | 'embed', x: number) => {
    const lit = side === 'chat' ? litChat : litEmbed;
    const centre = x + 105;
    return (
      <g>
        <SketchRect
          seedKey={`p36/cve/panel/${side}`}
          x={x}
          y={12}
          w={210}
          h={250}
          rounded
          stroke={lit ? accent : INK}
          strokeWidth={lit ? 2.6 : 1.6}
          fill={lit ? accent : undefined}
        />
        <Label x={centre} y={44} size={side === 'chat' ? 17 : 16} fill={lit ? accent : INK} weight={lit ? 600 : undefined}>
          {side === 'chat' ? 'โมเดลแชท' : 'โมเดล embedding'}
        </Label>
        <SketchRect seedKey={`p36/cve/in/${side}`} x={x + 20} y={70} w={170} h={40} rounded stroke={INK} strokeWidth={1.5} />
        <Label x={centre} y={90} size={15}>
          ข้อความถาม
        </Label>
        <SketchArrow seedKey={`p36/cve/arrow/${side}`} x1={centre} y1={114} x2={centre} y2={144} stroke={MUTED} strokeWidth={1.6} head={9} />
        <SketchRect seedKey={`p36/cve/out/${side}`} x={x + 20} y={148} w={170} h={40} rounded stroke={INK} strokeWidth={1.5} />
        <Label x={centre} y={168} size={15}>
          {side === 'chat' ? 'ข้อความตอบ' : 'ตัวเลข 768 ตัว'}
        </Label>
        <Label x={centre} y={228} size={14} fill={MUTED}>
          {side === 'chat' ? 'Groq · ฟรี' : 'Google · ฟรี'}
        </Label>
      </g>
    );
  };

  return (
    <Frame name="chat-vs-embedding" width={460} height={280} labels="สองคอลัมน์: โมเดลแชทของ Groq รับข้อความถามตอบเป็นข้อความ และโมเดล embedding ของ Google รับข้อความถามตอบเป็นตัวเลข 768 ตัว">
      {column('chat', 12)}
      {column('embed', 238)}
    </Frame>
  );
}

const FIRST = [
  { value: '-0.0078', height: 9 },
  { value: '-0.0128', height: 15 },
  { value: '0.006', height: 7 },
  { value: '-0.0842', height: 96 },
  { value: '-0.0276', height: 31 },
];

/**
 * The real numbers of `example()`: the first five as bars around a zero line, and a strip of marks for the rest of the
 * vector, 768 in all. `highlight` lights the five bars (`"first"`) or the length (`"length"`).
 */
export function VectorBars({ highlight }: { highlight?: 'first' | 'length' }) {
  const accent = roleColour('accent');
  const litFirst = highlight === 'first';
  const litLength = highlight === 'length';
  const zero = 150;
  const barW = 58;
  const firstFrom = 56;
  const step = barW + 14;

  return (
    <Frame name="vector-bars" width={460} height={300} labels="ห้าแท่งของตัวเลขจริง -0.0078 -0.0128 0.006 -0.0842 -0.0276 รอบเส้นศูนย์ และแถวเครื่องหมายเล็กๆ แทนอีก 763 ตัว รวมเป็น 768 ตัว">
      <SketchPath seedKey="p36/vec/zero" d={`M24,${zero} L436,${zero}`} stroke={MUTED} strokeWidth={1.3} />
      <Label x={28} y={zero - 16} anchor="start" size={13} fill={MUTED}>
        0
      </Label>

      {FIRST.map((bar, index) => {
        const x = firstFrom + index * step;
        const negative = bar.value.startsWith('-');
        return (
          <g key={bar.value}>
            <SketchRect
              seedKey={`p36/vec/bar/${index}`}
              x={x}
              y={negative ? zero - bar.height : zero}
              w={barW}
              h={bar.height}
              stroke={litFirst ? accent : INK}
              strokeWidth={litFirst ? 1.8 : 1.3}
              fill={litFirst ? accent : INK}
              fillOpacity={0.55}
            />
            <Label x={x + barW / 2} y={negative ? zero - bar.height - 16 : zero + bar.height + 18} size={13} mono>
              {bar.value}
            </Label>
          </g>
        );
      })}
      <Label x={229} y={205} size={15} fill={litFirst ? accent : MUTED} weight={litFirst ? 600 : undefined}>
        5 ตัวแรก
      </Label>

      {Array.from({ length: 36 }, (_, index) => (
        <SketchRect key={index} seedKey={`p36/vec/rest/${index}`} x={32 + index * 11} y={230} w={4} h={10} stroke={MUTED} strokeWidth={1} />
      ))}
      <Label x={230} y={270} size={15} fill={litLength ? accent : MUTED} weight={litLength ? 600 : undefined}>
        ทั้งเวกเตอร์ 768 ตัว
      </Label>
    </Frame>
  );
}

const MODEL_A = [14, 22, 9, 26, 12, 18, 7, 24, 15, 20, 10, 28];
const MODEL_B = [26, 8, 19, 13, 27, 11, 22, 16, 9, 25, 14, 20];

/** Two models, the same text, two rows of numbers of the same length — and no way to compare them. */
export function OtherModels() {
  const danger = roleColour('danger');
  const strip = (seed: string, from: number, heights: number[], up: boolean) =>
    heights.map((height, index) => (
      <SketchRect
        key={index}
        seedKey={`${seed}/${index}`}
        x={from + index * 16}
        y={up ? 112 - height : 112}
        w={10}
        h={height}
        stroke={INK}
        strokeWidth={1.2}
        fill={INK}
        fillOpacity={0.45}
      />
    ));

  return (
    <Frame name="other-models" width={460} height={190} labels="แถวตัวเลขของโมเดล A ที่ชี้ขึ้น และแถวตัวเลขของโมเดล B ที่ชี้ลง หน้าตาต่างกัน คั่นด้วยเครื่องหมายไม่เท่ากับ ทั้งคู่ยาว 768 ตัว">
      <Label x={112} y={24} size={16}>
        โมเดล A
      </Label>
      {strip('p36/other/a', 24, MODEL_A, true)}
      <Label x={112} y={136} size={13} mono fill={MUTED}>
        768
      </Label>

      <Label x={230} y={112} size={34} fill={danger}>
        ≠
      </Label>

      <Label x={350} y={24} size={16}>
        โมเดล B
      </Label>
      {strip('p36/other/b', 262, MODEL_B, false)}
      <Label x={350} y={162} size={13} mono fill={MUTED}>
        768
      </Label>

      <Label x={24} y={176} anchor="start" size={13} fill={MUTED}>
        ภาพประกอบ
      </Label>
    </Frame>
  );
}

/** The vector length written into the table: 768 fits the column, 1536 does not. */
export function DimensionLock() {
  const success = roleColour('success');
  const danger = roleColour('danger');

  return (
    <Frame name="dimension-lock" width={460} height={260} labels="แถบเวกเตอร์ 768 ตัวเข้ากับคอลัมน์ 768 ได้ และแถบเวกเตอร์ 1536 ตัวที่ยาวกว่าไม่พอดีกับคอลัมน์เดียวกัน">
      <SketchRect seedKey="p36/dim/v768" x={20} y={34} w={129} h={56} stroke={INK} strokeWidth={1.6} fillStyle="hachure" fill={INK} fillOpacity={0.35} />
      <Label x={84} y={108} size={15} mono>
        768
      </Label>
      <SketchArrow seedKey="p36/dim/arrow/v768" x1={159} y1={62} x2={294} y2={62} stroke={MUTED} strokeWidth={1.5} head={9} />
      <Label x={226} y={40} size={18} fill={success}>
        ✓
      </Label>
      <SketchRect seedKey="p36/dim/col/1" x={300} y={34} w={120} h={56} rounded stroke={success} strokeWidth={2} />
      <Label x={360} y={62} size={15}>
        คอลัมน์ 768
      </Label>

      <SketchRect seedKey="p36/dim/v1536" x={20} y={150} w={217} h={56} stroke={INK} strokeWidth={1.6} fillStyle="hachure" fill={INK} fillOpacity={0.35} />
      <Label x={128} y={224} size={15} mono>
        1536
      </Label>
      <SketchArrow seedKey="p36/dim/arrow/v1536" x1={247} y1={178} x2={294} y2={178} stroke={MUTED} strokeWidth={1.5} head={9} />
      <Label x={270} y={156} size={18} fill={danger}>
        ✗
      </Label>
      <SketchRect seedKey="p36/dim/col/2" x={300} y={150} w={120} h={56} rounded stroke={danger} strokeWidth={2} />
      <Label x={360} y={178} size={15}>
        คอลัมน์ 768
      </Label>
    </Frame>
  );
}
