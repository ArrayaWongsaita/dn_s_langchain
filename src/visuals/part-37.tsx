// Drawings of Part 37: two arrows from one origin with the angle between them, the three cases of the value,
// the formula in its three pieces, a 3-4-5 triangle for the length, why the division matters, a zero vector, and two vectors of different length.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchPath, SketchRect } from '../components';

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

/** The angle between the two arrows, drawn as a small polyline: a quarter circle at radius 74 from (70, 236), -35° to -5°. */
const ARC = 'M130.6,193.6 L135.3,201.3 L139.1,209.5 L141.8,218.1 L143.7,229.5';

/**
 * The Part's one picture: two vectors out of the same origin, with the angle between them.
 * `highlight="angle"` lights the arc and its label; without it the picture is whole.
 */
export function TwoVectors({ highlight }: { highlight?: 'angle' }) {
  const accent = roleColour('accent');
  const lit = highlight === 'angle';

  return (
    <Frame name="two-vectors" width={460} height={290} labels="ลูกศร a กับลูกศร b ออกจากจุดกำเนิดเดียวกัน มีส่วนโค้งบอกมุมระหว่างกัน">
      <SketchLine seedKey="p37/two/x" x1={70} y1={236} x2={440} y2={236} stroke={MUTED} strokeWidth={1.2} dashed />
      <SketchLine seedKey="p37/two/y" x1={70} y1={236} x2={70} y2={52} stroke={MUTED} strokeWidth={1.2} dashed />

      <SketchArrow seedKey="p37/two/a" x1={70} y1={236} x2={283} y2={91} stroke={INK} strokeWidth={2} head={12} />
      <SketchArrow seedKey="p37/two/b" x1={70} y1={236} x2={369} y2={214} stroke={INK} strokeWidth={2} head={12} />
      <Label x={296} y={82} anchor="start" size={19} mono>
        a
      </Label>
      <Label x={382} y={222} anchor="start" size={19} mono>
        b
      </Label>

      <SketchPath seedKey="p37/two/arc" d={ARC} stroke={lit ? accent : INK} strokeWidth={lit ? 2.6 : 1.6} />
      <Label x={160} y={206} anchor="start" size={16} fill={lit ? accent : MUTED} weight={lit ? 600 : undefined}>
        มุม
      </Label>
    </Frame>
  );
}

const CASES = [
  { x: 81, value: '1', degrees: '≈0°', caption: 'ทางเดียวกัน' },
  { x: 233, value: '0', degrees: '90°', caption: 'ตั้งฉาก' },
  { x: 384, value: '-1', degrees: '180°', caption: 'สวนทาง' },
];

/** The three values a slide can get: the same direction (1), a right angle (0), the opposite direction (-1). `b` is dashed, so two arrows on nearly the same line stay two arrows. */
export function ThreeCases() {
  const accent = roleColour('accent');

  return (
    <Frame name="three-cases" width={460} height={250} labels="สามกรณี: มุมใกล้ศูนย์องศาได้ 1 ทางเดียวกัน, 90 องศาได้ 0 ตั้งฉาก, 180 องศาได้ -1 สวนทาง">
      <SketchLine seedKey="p37/cases/sep1" x1={150} y1={92} x2={150} y2={236} stroke="#d5d5d5" strokeWidth={1.2} />
      <SketchLine seedKey="p37/cases/sep2" x1={305} y1={92} x2={305} y2={236} stroke="#d5d5d5" strokeWidth={1.2} />

      {/* case 1: nearly the same direction, b longer */}
      <SketchArrow seedKey="p37/cases/a1" x1={60} y1={168} x2={114} y2={168} stroke={INK} strokeWidth={2} head={11} />
      <SketchArrow seedKey="p37/cases/b1" x1={60} y1={168} x2={128} y2={151} stroke={INK} strokeWidth={2} head={11} dashed />
      {/* case 2: a right angle */}
      <SketchArrow seedKey="p37/cases/a2" x1={212} y1={168} x2={266} y2={168} stroke={INK} strokeWidth={2} head={11} />
      <SketchArrow seedKey="p37/cases/b2" x1={212} y1={168} x2={212} y2={114} stroke={INK} strokeWidth={2} head={11} dashed />
      {/* case 3: the opposite direction on the same line */}
      <SketchArrow seedKey="p37/cases/a3" x1={384} y1={168} x2={438} y2={168} stroke={INK} strokeWidth={2} head={11} />
      <SketchArrow seedKey="p37/cases/b3" x1={384} y1={168} x2={330} y2={168} stroke={INK} strokeWidth={2} head={11} dashed />

      {CASES.map((item) => (
        <g key={item.value}>
          <Label x={item.x} y={34} size={30} fill={accent} weight={600} mono>
            {item.value}
          </Label>
          <Label x={item.x} y={68} size={16} fill={MUTED} mono>
            {item.degrees}
          </Label>
          <Label x={item.x} y={218} size={16}>
            {item.caption}
          </Label>
        </g>
      ))}
    </Frame>
  );
}

/**
 * The formula in its three pieces: the numerator (the dot product), the denominator (both lengths) and the division.
 * `highlight` names the piece a slide talks about.
 */
export function FormulaPieces({ highlight }: { highlight?: 'dot' | 'lengths' | 'divide' }) {
  const accent = roleColour('accent');
  const litDot = highlight === 'dot';
  const litLengths = highlight === 'lengths';
  const litDivide = highlight === 'divide';

  return (
    <Frame name="formula-pieces" width={460} height={200} labels="สูตร cosine similarity: cos เท่ากับ dot ของ a กับ b หารด้วยความยาวของ a คูณความยาวของ b">
      <Label x={14} y={64} anchor="start" size={18} mono>
        cos
      </Label>
      <Label x={62} y={64} anchor="start" size={18} mono>
        =
      </Label>

      <SketchRect
        seedKey="p37/formula/top"
        x={120}
        y={40}
        w={200}
        h={52}
        rounded
        stroke={litDot ? accent : INK}
        strokeWidth={litDot ? 2.4 : 1.5}
        fill={litDot ? accent : undefined}
      />
      <Label x={220} y={66} size={19} mono fill={litDot ? accent : INK} weight={litDot ? 600 : undefined}>
        dot(a, b)
      </Label>
      <Label x={220} y={20} size={16} fill={litDot ? accent : MUTED} weight={litDot ? 600 : undefined}>
        ตัวเศษ
      </Label>

      <SketchLine seedKey="p37/formula/bar" x1={110} y1={112} x2={330} y2={112} stroke={litDivide ? accent : INK} strokeWidth={litDivide ? 3 : 2.2} />
      <Label x={344} y={112} anchor="start" size={16} fill={litDivide ? accent : MUTED} weight={litDivide ? 600 : undefined}>
        หาร
      </Label>

      <Label x={170} y={142} size={19} mono fill={litLengths ? accent : INK} weight={litLengths ? 600 : undefined}>
        |a|
      </Label>
      <Label x={220} y={142} size={19} mono>
        ×
      </Label>
      <Label x={270} y={142} size={19} mono fill={litLengths ? accent : INK} weight={litLengths ? 600 : undefined}>
        |b|
      </Label>
      <Label x={220} y={176} size={16} fill={litLengths ? accent : MUTED} weight={litLengths ? 600 : undefined}>
        ตัวส่วน
      </Label>
    </Frame>
  );
}

/** A vector (3, 4) with its two legs 3 and 4: its length is 5, the square root of dot(v, v). */
export function LengthTriangle() {
  const accent = roleColour('accent');

  return (
    <Frame name="length-triangle" width={460} height={300} labels="ลูกศร v จากจุดกำเนิด ไปที่จุด 3 ตามแกน x และ 4 ตามแกน y ด้านตรงข้ามยาว 5 และสูตรรากที่สองของ dot ของ v กับ v เท่ากับรากที่สองของ 25 เท่ากับ 5">
      <SketchLine seedKey="p37/len/x" x1={60} y1={244} x2={430} y2={244} stroke={MUTED} strokeWidth={1.3} />
      <SketchLine seedKey="p37/len/y" x1={60} y1={244} x2={60} y2={36} stroke={MUTED} strokeWidth={1.3} />

      <SketchLine seedKey="p37/len/leg3" x1={60} y1={244} x2={204} y2={244} stroke={INK} strokeWidth={1.6} dashed />
      <SketchLine seedKey="p37/len/leg4" x1={204} y1={244} x2={204} y2={52} stroke={INK} strokeWidth={1.6} dashed />
      <SketchPath seedKey="p37/len/right" d="M192,244 L192,232 L204,232" stroke={MUTED} strokeWidth={1.4} />
      <SketchArrow seedKey="p37/len/v" x1={60} y1={244} x2={204} y2={52} stroke={accent} strokeWidth={2.4} head={12} />

      <Label x={132} y={270} size={18} mono>
        3
      </Label>
      <Label x={218} y={148} anchor="start" size={18} mono>
        4
      </Label>
      <Label x={118} y={132} anchor="end" size={18} mono fill={accent}>
        5
      </Label>
      <Label x={214} y={32} anchor="start" size={16} mono>
        v = (3, 4)
      </Label>
      <Label x={442} y={220} anchor="end" size={16} mono fill={MUTED}>
        x
      </Label>
      <Label x={44} y={40} anchor="middle" size={16} mono fill={MUTED}>
        y
      </Label>
      <Label x={430} y={278} anchor="end" size={16} mono>
        √(dot(v, v)) = √25 = 5
      </Label>
    </Frame>
  );
}

/**
 * dot alone lets the longer vector win: its column goes 3 then 4; the cos column goes 1 then 0.71, so the aligned pair
 * keeps the higher value. Two rows, two columns, the same scale for both rows.
 */
export function WhyDivide() {
  const accent = roleColour('accent');

  return (
    <Frame name="why-divide" width={460} height={380} labels="สองแถว สองคอลัมน์ dot กับ cos แถวบนลูกศรทางเดียวกัน ได้ dot 3 กับ cos 1 แถวล่างลูกศรเอียง 45 องศาแต่ยาวกว่า ได้ dot 4 กับ cos 0.71">
      <Label x={268} y={40} size={16} mono fill={MUTED}>
        dot
      </Label>
      <Label x={392} y={40} size={16} mono fill={MUTED}>
        cos
      </Label>
      <SketchLine seedKey="p37/div/rule" x1={196} y1={24} x2={196} y2={360} stroke="#d5d5d5" strokeWidth={1.2} />

      {/* row 1: the same direction, b longer and dashed so both arrows stay visible */}
      <SketchArrow seedKey="p37/div/a1" x1={40} y1={130} x2={80} y2={130} stroke={INK} strokeWidth={2.2} head={11} />
      <SketchArrow seedKey="p37/div/b1" x1={40} y1={130} x2={160} y2={130} stroke={INK} strokeWidth={2.2} head={11} dashed />
      <Label x={268} y={130} size={23} mono>
        3
      </Label>
      <Label x={392} y={130} size={23} mono>
        1
      </Label>

      {/* row 2: 45 degrees apart, but longer */}
      <SketchArrow seedKey="p37/div/a2" x1={40} y1={300} x2={80} y2={300} stroke={INK} strokeWidth={2.2} head={11} />
      <SketchArrow seedKey="p37/div/b2" x1={40} y1={300} x2={160} y2={180} stroke={accent} strokeWidth={2.4} head={11} />
      <Label x={268} y={300} size={23} mono fill={accent} weight={600}>
        4
      </Label>
      <Label x={392} y={300} size={23} mono fill={accent} weight={600}>
        0.71
      </Label>
    </Frame>
  );
}

/** A zero vector has no length: the division becomes 0 ÷ 0, which is NaN in JavaScript. */
export function ZeroVector() {
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  return (
    <Frame name="zero-vector" width={460} height={240} labels="จุดที่จุดกำเนิดแทนเวกเตอร์ b ที่ยาวศูนย์ กับลูกศร a ที่มีความยาว ทางขวาเขียนว่า ความยาวของ b เป็นศูนย์ แล้ว 0 หาร 0 ได้ NaN">
      <SketchArrow seedKey="p37/zero/a" x1={80} y1={150} x2={280} y2={80} stroke={accent} strokeWidth={2.4} head={12} />
      <Label x={292} y={72} anchor="start" size={17} mono fill={accent}>
        a
      </Label>

      <SketchEllipse seedKey="p37/zero/ring" cx={80} cy={150} w={34} h={34} stroke={danger} strokeWidth={1.6} dashed />
      <SketchEllipse seedKey="p37/zero/dot" cx={80} cy={150} w={14} h={14} stroke={danger} strokeWidth={1.8} fill={danger} fillOpacity={0.85} roughness={0.4} />
      <Label x={80} y={196} anchor="start" size={16} mono>
        b = (0, 0)
      </Label>

      <Label x={300} y={108} anchor="start" size={17} mono>
        |b| = 0
      </Label>
      <Label x={300} y={148} anchor="start" size={17} mono>
        0 ÷ 0
      </Label>
      <Label x={300} y={190} anchor="start" size={21} mono fill={danger} weight={600}>
        = NaN
      </Label>
    </Frame>
  );
}

/** Two vectors of different length: the fourth number of b has no partner, so the pairs do not line up. */
export function MismatchDims() {
  const success = roleColour('success');
  const danger = roleColour('danger');

  const row = (seed: string, from: number, y: number, count: number, bad: boolean) =>
    Array.from({ length: count }, (_, index) => (
      <SketchRect
        key={index}
        seedKey={`${seed}/${index}`}
        x={from + index * 48}
        y={y}
        w={40}
        h={40}
        rounded
        stroke={bad && index === count - 1 ? danger : INK}
        strokeWidth={bad && index === count - 1 ? 2.2 : 1.5}
        fill={bad && index === count - 1 ? danger : undefined}
      />
    ));

  return (
    <Frame name="mismatch-dims" width={460} height={240} labels="แถว a มีสามช่อง แถว b มีสี่ช่อง สามช่องแรกจับคู่กัน ช่องที่สี่ของ b ไม่มีคู่">
      <Label x={22} y={60} size={17} mono>
        a
      </Label>
      <Label x={22} y={130} size={17} mono>
        b
      </Label>
      {row('p37/dims/a', 48, 40, 3, false)}
      {row('p37/dims/b', 48, 110, 4, true)}

      {[68, 116, 164].map((x) => (
        <SketchLine key={x} seedKey={`p37/dims/link/${x}`} x1={x} y1={82} x2={x} y2={108} stroke={success} strokeWidth={1.6} dashed />
      ))}

      <Label x={286} y={60} anchor="start" size={16}>
        a ยาว 3
      </Label>
      <Label x={286} y={130} anchor="start" size={16}>
        b ยาว 4
      </Label>
      <Label x={252} y={130} size={20} fill={danger}>
        ✗
      </Label>
    </Frame>
  );
}
