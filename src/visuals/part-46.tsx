// Drawings of Part 46: the three parts of one request (system rules, the context taken from our document, the question);
// the model filling a missing fact; the two real answers of example(), the guess and the one taken from the context; the
// refusal gate; and the cost of pasting the whole file into every request.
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

/**
 * The topic's picture: one request, cut into its parts. A system message holds the rule, a human message holds both the
 * context taken from our document and the question (`human` lights the frame that wraps the two).
 */
export function PromptAnatomy({ highlight }: { highlight?: 'system' | 'human' | 'context' | 'question' }) {
  const accent = roleColour('accent');
  const lit = (name: string) => highlight === name;
  const box = (name: 'system' | 'context' | 'question', x: number, y: number, w: number, h: number, lines: ReactNode[]) => (
    <g key={name}>
      <SketchRect
        seedKey={`p46/anatomy/${name}`}
        x={x}
        y={y}
        w={w}
        h={h}
        rounded
        stroke={lit(name) ? accent : INK}
        strokeWidth={lit(name) ? 2.6 : 1.6}
        fill={lit(name) ? accent : undefined}
      />
      {lines.map((line, index) => (
        <Label key={index} x={x + w / 2} y={y + 22 + index * 26} size={index === 0 ? 16 : 16} fill={index === 0 ? INK : MUTED} weight={index === 0 ? 600 : undefined}>
          {line}
        </Label>
      ))}
    </g>
  );
  return (
    <Frame
      name="prompt-anatomy"
      width={460}
      height={350}
      labels="คำขอหนึ่งครั้งแบ่งเป็นสองข้อความ: system ที่มีกฎ 'ตอบจากบริบทที่ให้เท่านั้น' และ human ที่มีทั้งบริบทจากเอกสารของเรา (ลาพักร้อน 12 วัน, ลาป่วย 30 วัน, ยื่นล่วงหน้า 3 วันทำการ) กับคำถาม"
    >
      <SketchRect seedKey="p46/anatomy/request" x={12} y={8} w={436} h={326} rounded stroke={MUTED} strokeWidth={1.2} />
      <Label x={28} y={30} anchor="start" fill={MUTED}>
        คำขอ · messages
      </Label>

      {box('system', 26, 44, 408, 68, [<>system · กฎ</>, <>ตอบจากบริบทที่ให้เท่านั้น</>])}

      <SketchRect
        seedKey="p46/anatomy/human"
        x={26}
        y={120}
        w={408}
        h={206}
        rounded
        dashed
        stroke={lit('human') ? accent : MUTED}
        strokeWidth={lit('human') ? 2.6 : 1.2}
        fill={lit('human') ? accent : undefined}
      />
      <Label x={40} y={138} anchor="start" fill={lit('human') ? INK : MUTED}>
        human
      </Label>

      {box('context', 40, 158, 380, 92, [<>บริบท · จากเอกสารเรา</>, <>ลาพักร้อน 12 วัน · ลาป่วย 30 วัน</>, <>ยื่นล่วงหน้า 3 วันทำการ</>])}
      {box('question', 40, 258, 380, 56, [<>คำถาม: ลาพักร้อนต้องยื่นล่วงหน้ากี่วัน</>])}
    </Frame>
  );
}

/**
 * The mistake the chapter is about: the document does not say how many days, and the model does not stop there — it
 * writes a number that sounds like a policy. `quote` is the real answer of the run without a context.
 */
export function FillsTheGap() {
  const danger = roleColour('danger');
  return (
    <Frame
      name="fills-the-gap"
      width={460}
      height={236}
      labels="ประโยคในเอกสารของเราที่มีช่องว่างท้ายประโยค กับตัวเลข 7–15 วันที่โมเดลเติมเองในกรอบเส้นประสีแดง พร้อมป้ายว่าเดา"
    >
      <SketchRect seedKey="p46/gap/doc" x={24} y={28} w={412} h={88} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={230} y={52} fill={MUTED}>
        เอกสารของเรา
      </Label>
      <Label x={230} y={88}>
        ลาพักร้อนต้องยื่นล่วงหน้าอย่างน้อย ___
      </Label>

      <SketchArrow seedKey="p46/gap/arrow" x1={230} y1={116} x2={230} y2={150} stroke={INK} strokeWidth={1.8} head={9} />

      <SketchRect seedKey="p46/gap/guess" x={110} y={154} w={240} h={68} rounded dashed stroke={danger} strokeWidth={2} fill={danger} />
      <Label x={230} y={180} size={18} mono weight={600} fill={danger}>
        7–15 วัน
      </Label>
      <Label x={230} y={206} fill={danger}>
        เดา
      </Label>
    </Frame>
  );
}

/**
 * The two answers of `example()`, side by side: without a context the model talks about Thai labour law in general;
 * with it, it gives the sentence we placed there.
 */
export function GuessVsGrounded() {
  const danger = roleColour('danger');
  const success = roleColour('success');
  const panel = (side: 'guess' | 'grounded', x: number, title: string, quote: string, tag: string, note: string) => {
    const colour = side === 'guess' ? danger : success;
    return (
      <g key={side}>
        <SketchRect seedKey={`p46/two/${side}`} x={x} y={14} w={214} h={170} rounded stroke={colour} strokeWidth={2.2} fill={colour} />
        <Label x={x + 107} y={40} weight={600}>
          {title}
        </Label>
        <Label x={x + 107} y={88}>
          {quote}
        </Label>
        <Label x={x + 107} y={122} size={17} weight={600} fill={colour}>
          {tag}
        </Label>
        <Label x={x + 107} y={154} fill={MUTED}>
          {note}
        </Label>
      </g>
    );
  };
  return (
    <Frame
      name="guess-vs-grounded"
      width={460}
      height={200}
      labels="สองกล่องข้างกัน: ไม่มีบริบท คำตอบจริงจากรันคือ ไม่มีข้อกำหนดตายตัว ซึ่งเป็นการเดา; มีบริบท คำตอบจริงคือ อย่างน้อย 3 วันทำการ ซึ่งยกมาจากประโยคที่วางไว้"
    >
      {panel('guess', 12, 'ไม่มีบริบท', 'ไม่มีข้อกำหนดตายตัว', 'เดา', 'เรื่องกฎหมายทั่วไป')}
      {panel('grounded', 234, 'มีบริบท', 'อย่างน้อย 3 วันทำการ', 'จากเอกสาร', 'ประโยคที่เราวาง')}
    </Frame>
  );
}

/**
 * The refusal rule as a gate: the request reaches the question "is it in the context?", and only a yes leaves an answer;
 * a no leaves "ไม่ทราบ". `wrong` draws the same gate without the rule: the refusal exit is crossed out and the answer
 * comes from the model's own memory.
 */
export function RefusalGate({ wrong }: { wrong?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const out = wrong ? danger : success;
  return (
    <Frame
      name={wrong ? 'refusal-gate-wrong' : 'refusal-gate'}
      width={460}
      height={290}
      labels={
        wrong
          ? 'ประตูที่ไม่มีกฎปฏิเสธ: ทางออก ไม่ทราบ ถูกกากบาทปิด และคำตอบมาจากความรู้เดิมของโมเดลซึ่งไม่ได้มาจากบริบท'
          : 'ประตู: บริบทกับคำถามถามว่า มีในบริบทไหม ถ้ามีก็ตอบจากประโยคนั้น ถ้าไม่มีก็ตอบ ไม่ทราบ'
      }
    >
      <SketchRect seedKey="p46/gate/in" x={100} y={12} w={260} h={54} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={230} y={39}>
        บริบท + คำถาม
      </Label>
      <SketchArrow seedKey="p46/gate/a1" x1={230} y1={66} x2={230} y2={86} stroke={INK} strokeWidth={1.8} head={8} />

      <SketchEllipse seedKey="p46/gate/ask" cx={230} cy={120} w={260} h={68} stroke={INK} strokeWidth={1.6} fill={accent} />
      <Label x={230} y={120}>
        มีในบริบทไหม
      </Label>

      <SketchArrow seedKey="p46/gate/left" x1={170} y1={148} x2={118} y2={190} stroke={wrong ? MUTED : INK} strokeWidth={1.8} head={8} />
      <SketchArrow seedKey="p46/gate/right" x1={290} y1={148} x2={342} y2={190} stroke={wrong ? danger : INK} strokeWidth={wrong ? 2 : 1.8} head={8} />
      {wrong ? (
        <g>
          <SketchLine seedKey="p46/gate/x1" x1={132} y1={158} x2={158} y2={182} stroke={danger} strokeWidth={2.4} />
          <SketchLine seedKey="p46/gate/x2" x1={158} y1={158} x2={132} y2={182} stroke={danger} strokeWidth={2.4} />
        </g>
      ) : null}

      <SketchRect seedKey="p46/gate/no" x={24} y={194} w={196} h={76} rounded dashed={wrong} stroke={wrong ? MUTED : success} strokeWidth={wrong ? 1.2 : 2.4} fill={wrong ? undefined : success} />
      <Label x={122} y={220} size={17} weight={600} fill={wrong ? MUTED : INK}>
        ไม่ทราบ
      </Label>
      <Label x={122} y={250} fill={MUTED}>
        ไม่มีในบริบท
      </Label>

      <SketchRect seedKey="p46/gate/yes" x={240} y={194} w={196} h={76} rounded stroke={out} strokeWidth={wrong ? 2.2 : 1.6} fill={wrong ? out : undefined} />
      <Label x={338} y={220} size={17} weight={600}>
        {wrong ? 'ความรู้เดิมของโมเดล' : 'ตอบจากประโยค'}
      </Label>
      <Label x={338} y={250} fill={MUTED}>
        {wrong ? 'ไม่ได้มาจากบริบท' : 'ที่อยู่ในบริบท'}
      </Label>
    </Frame>
  );
}

/**
 * A long context is sent again with every call: the whole file on the left, and the request on the right where each line
 * of it adds input tokens. Chapter 12 counts them.
 */
export function TokenCost() {
  const accent = roleColour('accent');
  const page = (x: number, y: number, key: string) => (
    <SketchRect key={key} seedKey={`p46/cost/${key}`} x={x} y={y} w={104} h={132} rounded stroke={INK} strokeWidth={1.6} />
  );
  return (
    <Frame
      name="token-cost"
      width={460}
      height={210}
      labels="ไฟล์เอกสารทั้งไฟล์วางลงในคำขอทุกครั้งที่ถาม แถบ token ขาเข้าในคำขอจึงเต็มตามจำนวนบรรทัดของบริบท"
    >
      {page(40, 14, 'back')}
      {page(32, 22, 'middle')}
      {page(24, 30, 'front')}
      <Label x={76} y={86} fill={MUTED}>
        เอกสาร
      </Label>
      <Label x={76} y={112}>
        ทั้งไฟล์
      </Label>

      <SketchArrow seedKey="p46/cost/arrow" x1={148} y1={96} x2={228} y2={96} stroke={INK} strokeWidth={1.8} head={9} />
      <Label x={192} y={78} fill={MUTED}>
        วางทุกครั้ง
      </Label>

      <SketchRect seedKey="p46/cost/request" x={240} y={20} w={196} h={170} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={338} y={46} weight={600}>
        คำขอ
      </Label>
      <SketchRect seedKey="p46/cost/bar" x={254} y={62} w={168} h={28} rounded stroke={MUTED} strokeWidth={1.2} />
      <SketchRect seedKey="p46/cost/fill" x={254} y={62} w={140} h={28} stroke={accent} strokeWidth={1.4} fill={accent} fillStyle="solid" fillOpacity={0.5} />
      <Label x={338} y={112} fill={MUTED}>
        token ขาเข้า
      </Label>
      <Label x={338} y={146}>
        ทุกครั้งที่เรียก
      </Label>
    </Frame>
  );
}
