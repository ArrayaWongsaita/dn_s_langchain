// Drawings of Part 29: the agent loop with a "fill the schema" gate at its exit, the two kinds of reader a final
// answer can have, the same schema in its old place (chapter 19) and its new one (the agent's exit), the state an
// agent returns (the last message's text beside the object), and the two watchouts — a gate asked for a value nobody
// gave it, and a field whose `.describe` says so little that the value lands in the wrong place.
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
 * The Part's one picture: the question goes into the loop (the model and `addTool` passing work back and forth), the
 * loop ends at a gate that fills the schema, and what comes out is `structuredResponse`.
 * `highlight` lights the gate or the object; `wrong` draws the gate asking for a value nobody gave it.
 */
export function AgentLoop({ highlight, wrong }: { highlight?: 'gate' | 'object'; wrong?: boolean }) {
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const gateLit = highlight === 'gate' || wrong;
  const objectLit = highlight === 'object' || wrong;
  const gateInk = wrong ? danger : gateLit ? accent : INK;
  const objectInk = wrong ? danger : objectLit ? success : INK;
  return (
    <Frame name="agent-loop" width={460} height={372} labels="คำถามไหลเข้าวงจรของ agent ที่วนระหว่างโมเดลกับ addTool แล้วจบที่ประตูเติม schema ซึ่งให้ structuredResponse ออกมาเป็น object">
      <SketchRect seedKey="p29/loop/question" x={60} y={8} w={340} h={48} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={230} y={32} size={16}>
        คำถาม · 12 บวก 30
      </Label>
      <SketchArrow seedKey="p29/loop/arrow-in" x1={230} y1={56} x2={230} y2={72} stroke={MUTED} strokeWidth={1.6} />

      <SketchRect seedKey="p29/loop/cycle" x={30} y={76} w={400} h={104} rounded dashed stroke={MUTED} strokeWidth={1.4} />
      <Label x={44} y={94} anchor="start" size={15} fill={MUTED}>
        วงจรของ agent
      </Label>
      <SketchRect seedKey="p29/loop/model" x={56} y={106} w={140} h={52} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={126} y={132} size={16}>
        โมเดล
      </Label>
      <SketchRect seedKey="p29/loop/tool" x={264} y={106} w={140} h={52} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={334} y={132} size={16} mono>
        addTool
      </Label>
      <SketchArrow seedKey="p29/loop/arrow-call" x1={200} y1={120} x2={258} y2={120} stroke={INK} strokeWidth={1.6} head={9} />
      <SketchArrow seedKey="p29/loop/arrow-back" x1={258} y1={146} x2={200} y2={146} stroke={INK} strokeWidth={1.6} head={9} />

      <SketchArrow seedKey="p29/loop/arrow-out" x1={230} y1={180} x2={230} y2={204} stroke={MUTED} strokeWidth={1.6} />
      <Label x={240} y={195} anchor="start" size={15} fill={MUTED}>
        จบวงจร
      </Label>

      <SketchRect
        seedKey="p29/loop/gate"
        x={60}
        y={208}
        w={340}
        h={68}
        rounded
        stroke={gateInk}
        strokeWidth={gateLit ? 2.8 : 1.8}
        fill={gateLit ? gateInk : undefined}
      />
      <Label x={230} y={232} size={16} fill={wrong ? danger : INK} weight={gateLit ? 600 : undefined}>
        ประตู: เติม schema
      </Label>
      <Label x={230} y={262} size={14} mono fill={wrong ? danger : INK}>
        {wrong ? 'unitPrice' : 'responseFormat: AnswerSchema'}
      </Label>
      <SketchArrow seedKey="p29/loop/arrow-obj" x1={230} y1={276} x2={230} y2={294} stroke={MUTED} strokeWidth={1.6} />

      <SketchRect
        seedKey="p29/loop/object"
        x={60}
        y={296}
        w={340}
        h={68}
        rounded
        stroke={objectInk}
        strokeWidth={objectLit ? 2.8 : 1.8}
        fill={objectLit ? objectInk : undefined}
      />
      <Label x={82} y={320} anchor="start" size={14} mono weight={600} fill={wrong ? danger : INK}>
        structuredResponse
      </Label>
      <Label x={82} y={348} anchor="start" size={13} mono fill={wrong ? danger : INK}>
        {wrong ? 'unitPrice: 0' : "{ result: 42, explanation: '…' }"}
      </Label>
      {wrong ? (
        <Label x={196} y={348} anchor="start" size={13} fill={danger}>
          เดาค่า
        </Label>
      ) : null}
    </Frame>
  );
}

/**
 * The same answer, read by two kinds of reader: a person takes the text of the last message, while other code needs
 * the fields of the object before it can write them into a table. The reader is named under each picture.
 */
export function WhoReads() {
  const success = roleColour('success');
  return (
    <Frame name="who-reads" width={460} height={212} labels="คำตอบของ agent ถูกอ่านสองแบบ: คนอ่านข้อความได้ ส่วนโค้ดต้องได้ object เพื่อเอาค่าไปลงตาราง">
      <SketchRect seedKey="p29/reads/answer" x={140} y={4} w={180} h={40} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={230} y={24} size={16}>
        คำตอบของ agent
      </Label>
      <SketchArrow seedKey="p29/reads/left" x1={172} y1={44} x2={128} y2={94} stroke={MUTED} strokeWidth={1.6} head={10} />
      <SketchArrow seedKey="p29/reads/right" x1={288} y1={44} x2={332} y2={94} stroke={MUTED} strokeWidth={1.6} head={10} />

      <SketchRect seedKey="p29/reads/bubble" x={28} y={96} w={180} h={78} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={118} y={135} size={15} mono>
        ได้ 42 ครับ
      </Label>

      <SketchRect seedKey="p29/reads/table" x={252} y={96} w={180} h={78} rounded stroke={success} strokeWidth={1.8} />
      <Label x={268} y={115} anchor="start" size={14} mono>
        result
      </Label>
      <Label x={416} y={115} anchor="end" size={14} mono fill={success} weight={600}>
        42
      </Label>
      <SketchLine seedKey="p29/reads/rule" x1={264} y1={128} x2={420} y2={128} stroke={MUTED} strokeWidth={1.2} />
      <Label x={268} y={148} anchor="start" size={13} mono>
        explanation
      </Label>
      <Label x={416} y={148} anchor="end" size={13} mono>
        &apos;…&apos;
      </Label>

      <Label x={118} y={192} size={16} weight={600}>
        คนอ่าน
      </Label>
      <Label x={342} y={192} size={16} weight={600}>
        โค้ดอ่าน
      </Label>
    </Frame>
  );
}

/**
 * The schema in its two places: chapter 19 bound it to the model, this chapter binds it to the end of the agent's
 * loop. Same schema, same object out — only the place moved.
 */
export function TwoPlaces() {
  const accent = roleColour('accent');
  return (
    <Frame name="two-places" width={460} height={200} labels="บท 19 ผูก schema ไว้กับโมเดลแล้วได้ object · บท 29 ผูก schema ไว้ที่ประตูปลายวงจรของ agent แล้วได้ object เหมือนกัน">
      <Label x={12} y={60} anchor="start" size={15} fill={MUTED}>
        บท 19
      </Label>
      <SketchRect seedKey="p29/places/model19" x={88} y={36} w={160} h={48} rounded stroke={accent} strokeWidth={1.8} />
      <Label x={168} y={60} size={15}>
        โมเดล + schema
      </Label>
      <SketchArrow seedKey="p29/places/arrow19" x1={252} y1={60} x2={276} y2={60} stroke={INK} strokeWidth={1.6} head={9} />
      <SketchRect seedKey="p29/places/out19" x={280} y={36} w={166} h={48} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={363} y={60} size={15} mono>
        object
      </Label>

      <Label x={12} y={150} anchor="start" size={15} fill={MUTED}>
        บท 29
      </Label>
      <SketchRect seedKey="p29/places/agent29" x={88} y={126} w={100} h={48} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={138} y={150} size={15}>
        agent
      </Label>
      <SketchArrow seedKey="p29/places/arrow29a" x1={192} y1={150} x2={212} y2={150} stroke={INK} strokeWidth={1.6} head={9} />
      <SketchRect seedKey="p29/places/gate29" x={216} y={126} w={110} h={48} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
      <Label x={271} y={150} size={15}>
        schema
      </Label>
      <SketchArrow seedKey="p29/places/arrow29b" x1={330} y1={150} x2={350} y2={150} stroke={INK} strokeWidth={1.6} head={9} />
      <SketchRect seedKey="p29/places/out29" x={354} y={126} w={92} h={48} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={400} y={150} size={15} mono>
        object
      </Label>
    </Frame>
  );
}

/**
 * What `agent.invoke` hands back: the last message still holds prose, while `structuredResponse` holds the object we
 * read a field from. `highlight` lights one side.
 */
export function ResultState({ highlight }: { highlight?: 'before' | 'after' }) {
  const success = roleColour('success');
  const beforeLit = highlight === 'before';
  const afterLit = highlight === 'after';
  return (
    <Frame name="result-state" width={460} height={200} labels="ผลที่ agent คืนมา: messages.at(-1) มี content เป็นข้อความ และ structuredResponse เป็น object ที่มี result กับ explanation">
      <Label x={115} y={20} size={13} mono fill={MUTED}>
        messages.at(-1)
      </Label>
      <SketchRect
        seedKey="p29/state/messages"
        x={20}
        y={34}
        w={190}
        h={110}
        rounded
        stroke={beforeLit ? roleColour('warning') : INK}
        strokeWidth={beforeLit ? 2.8 : 1.8}
        fill={beforeLit ? roleColour('warning') : undefined}
      />
      <Label x={38} y={58} anchor="start" size={13} mono fill={MUTED}>
        content
      </Label>
      <Label x={38} y={88} anchor="start" size={15} mono>
        ได้ 42 ครับ
      </Label>

      <Label x={345} y={20} size={13} mono fill={MUTED}>
        structuredResponse
      </Label>
      <SketchRect
        seedKey="p29/state/structured"
        x={250}
        y={34}
        w={190}
        h={110}
        rounded
        stroke={afterLit ? success : INK}
        strokeWidth={afterLit ? 2.8 : 1.8}
        fill={afterLit ? success : undefined}
      />
      <Label x={268} y={58} anchor="start" size={13} mono>
        result
      </Label>
      <Label x={422} y={58} anchor="end" size={14} mono weight={600}>
        42
      </Label>
      <Label x={268} y={86} anchor="start" size={13} mono>
        explanation
      </Label>
      <Label x={268} y={112} anchor="start" size={13} mono>
        &apos;ผลบวกของ 12 และ 30&apos;
      </Label>

      <Label x={115} y={170} size={15} fill={MUTED}>
        เป็นข้อความ
      </Label>
      <Label x={345} y={170} size={15} fill={MUTED}>
        เป็น object
      </Label>
    </Frame>
  );
}

/**
 * The second watchout: a field whose `.describe` says almost nothing, so the model fills it with a number that has the
 * right type and the wrong meaning — the schema lets it through, because it only checks the shape.
 */
export function FieldVague() {
  const danger = roleColour('danger');
  const success = roleColour('success');
  return (
    <Frame name="field-vague" width={460} height={228} labels="schema ที่ field result มีคำอธิบายสั้นเกินไป ผลที่ได้จึงเป็น result: 12 แทนที่จะเป็น 42">
      <SketchRect seedKey="p29/vague/schema" x={100} y={8} w={260} h={104} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={116} y={32} anchor="start" size={14} mono fill={MUTED}>
        AnswerSchema
      </Label>
      <Label x={116} y={64} anchor="start" size={14} mono>
        result: z.number()
      </Label>
      <Label x={116} y={94} anchor="start" size={13} mono fill={danger}>
        .describe(&quot;ผล&quot;)
      </Label>

      <SketchArrow seedKey="p29/vague/stem" x1={230} y1={112} x2={230} y2={130} stroke={MUTED} strokeWidth={1.6} head={9} />

      <SketchRect seedKey="p29/vague/want" x={30} y={136} w={190} h={76} rounded stroke={success} strokeWidth={1.8} />
      <Label x={125} y={156} size={14} fill={MUTED}>
        ที่อยากได้
      </Label>
      <Label x={125} y={188} size={16} mono fill={success} weight={600}>
        result: 42
      </Label>

      <SketchRect seedKey="p29/vague/got" x={240} y={136} w={190} h={76} rounded stroke={danger} strokeWidth={2.4} />
      <Label x={335} y={156} size={14} fill={MUTED}>
        ที่ได้จริง
      </Label>
      <Label x={335} y={188} size={16} mono fill={danger} weight={600}>
        result: 12
      </Label>
    </Frame>
  );
}
