// Drawings of Part 44: the ranking chapter 38 wrote by hand next to the one call that replaces it; the path a question
// takes (text, embedding, `ORDER BY … <=>`, the k rows on top); the score axis where smaller means closer; one result
// as a pair of a Document and a distance; and a question embedded by a different model than the rows.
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
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="central"
      fontSize={size}
      fill={fill}
      fontWeight={weight}
      fontFamily={mono ? 'var(--rs-mono)' : 'var(--rs-font)'}
      // No ligatures in code: `<=>` must look like what the learner types, not like an arrow.
      style={mono ? { fontVariantLigatures: 'none' } : undefined}
    >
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
 * The Part's one picture: the path of one question. Text goes in, the embeddings model turns it into 768 numbers,
 * Postgres sorts every row by its distance (`<=>`), and the k rows on top are the answer.
 */
export function QueryPath({ highlight }: { highlight?: 'embed' | 'sql' | 'topk' }) {
  const accent = roleColour('accent');
  const lit = (name: string) => highlight === name;
  return (
    <Frame
      name="query-path"
      width={460}
      height={330}
      labels="เส้นทางของคำถาม: ข้อความคำถาม, embedQuery ได้เวกเตอร์ 768 ตัวเลข, Postgres เรียงด้วย ORDER BY embedding <=> ซึ่งคือระยะทาง, k แถวบนสุด"
    >
      <SketchRect
        seedKey="p44/path/text"
        x={30}
        y={12}
        w={400}
        h={56}
        rounded
        stroke={INK}
        strokeWidth={1.6}
        fill={roleColour('accent')}
        fillOpacity={0.1}
      />
      <Label x={230} y={32} size={16}>
        ข้อความคำถาม
      </Label>
      <Label x={230} y={56} size={16} mono>
        &quot;อากาศวันนี้&quot;
      </Label>

      <SketchArrow seedKey="p44/path/a1" x1={230} y1={68} x2={230} y2={86} stroke={INK} strokeWidth={1.8} head={8} />

      <SketchRect
        seedKey="p44/path/embed"
        x={30}
        y={90}
        w={400}
        h={56}
        rounded
        stroke={lit('embed') ? accent : INK}
        strokeWidth={lit('embed') ? 2.6 : 1.6}
        fill={lit('embed') ? accent : undefined}
      />
      <Label x={230} y={110} size={16} weight={lit('embed') ? 600 : undefined}>
        embedQuery
      </Label>
      <Label x={230} y={134} size={16} fill={lit('embed') ? INK : MUTED}>
        768 ตัวเลข
      </Label>

      <SketchArrow seedKey="p44/path/a2" x1={230} y1={146} x2={230} y2={164} stroke={INK} strokeWidth={1.8} head={8} />

      <SketchRect
        seedKey="p44/path/sql"
        x={30}
        y={168}
        w={400}
        h={88}
        rounded
        stroke={lit('sql') ? accent : INK}
        strokeWidth={lit('sql') ? 2.6 : 1.6}
        fill={lit('sql') ? accent : undefined}
      />
      <Label x={230} y={186} size={16} weight={lit('sql') ? 600 : undefined}>
        Postgres
      </Label>
      <Label x={230} y={210} size={16} mono>
        {'ORDER BY embedding <=> $1'}
      </Label>
      <Label x={230} y={236} size={16} fill={lit('sql') ? INK : MUTED}>
        {'<=> คือระยะทาง'}
      </Label>

      <SketchArrow seedKey="p44/path/a3" x1={230} y1={256} x2={230} y2={274} stroke={INK} strokeWidth={1.8} head={8} />

      <SketchRect
        seedKey="p44/path/topk"
        x={30}
        y={278}
        w={400}
        h={40}
        rounded
        stroke={lit('topk') ? accent : INK}
        strokeWidth={lit('topk') ? 2.6 : 1.6}
        fill={lit('topk') ? accent : undefined}
      />
      <Label x={230} y={298} size={16} weight={lit('topk') ? 600 : undefined}>
        k แถวบนสุด
      </Label>
    </Frame>
  );
}

/**
 * The same ranking, twice: chapter 38 wrote it in JavaScript (score every document, sort, keep k); this chapter asks
 * Postgres to do it. `highlight` lights the side a slide talks about.
 */
export function HandVsCall({ highlight }: { highlight?: 'hand' | 'call' }) {
  const accent = roleColour('accent');
  const lit = (name: string) => highlight === name;
  const box = (side: 'hand' | 'call', x: number, title: string, lines: string[]) => (
    <g key={side}>
      <SketchRect
        seedKey={`p44/two/${side}`}
        x={x}
        y={26}
        w={214}
        h={188}
        rounded
        stroke={lit(side) ? accent : INK}
        strokeWidth={lit(side) ? 2.6 : 1.6}
        fill={lit(side) ? accent : undefined}
      />
      <Label x={x + 107} y={58} size={16} weight={600}>
        {title}
      </Label>
      {lines.map((line, index) => (
        <Label key={line} x={x + 107} y={106 + index * 36} size={16} mono fill={MUTED}>
          {line}
        </Label>
      ))}
    </g>
  );
  return (
    <Frame name="hand-vs-call" width={460} height={240} labels="สองกล่องข้างกัน: บท 38 จัดอันดับในโค้ดด้วย embed เอกสารทั้งชุด, cosine ทุกตัว, sort + slice กับ บท 44 ให้ Postgres ทำด้วย embed คำถาม, ORDER BY <=>, LIMIT k">
      {box('hand', 8, 'บท 38 · ในโค้ด', ['embed เอกสาร', 'cosine ทุกตัว', 'sort + slice'])}
      {box('call', 238, 'บท 44 · ใน Postgres', ['embed คำถาม', 'ORDER BY <=>', 'LIMIT k'])}
    </Frame>
  );
}

/**
 * What the number means: a cosine distance runs from 0 (the same direction) to 2 (the opposite), so a smaller number
 * is a closer row. `wrong` draws the mistake — reading it as a similarity and so walking the other way.
 */
export function DistanceScale({ wrong }: { wrong?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const colour = wrong ? danger : accent;
  return (
    <Frame
      name={wrong ? 'distance-scale-wrong' : 'distance-scale'}
      width={460}
      height={230}
      labels={wrong ? 'แกนระยะทาง cosine 0 ถึง 2 ที่มีลูกศรชี้ผิดทางว่ายิ่งมากยิ่งใกล้' : 'แกนระยะทาง cosine 0 ถึง 2: 0 คือทางเดียวกัน, 2 คือตรงข้าม, ลูกศรชี้ว่าใกล้กว่าคือเลขน้อยกว่า'}
    >
      <Label x={30} y={64} size={16} anchor="start" fill={MUTED}>
        ทางเดียวกัน
      </Label>
      <Label x={430} y={64} size={16} anchor="end" fill={MUTED}>
        ตรงข้าม
      </Label>

      <SketchArrow
        seedKey={wrong ? 'p44/scale/arrow-wrong' : 'p44/scale/arrow'}
        x1={wrong ? 150 : 330}
        y1={126}
        x2={wrong ? 330 : 150}
        y2={126}
        stroke={colour}
        strokeWidth={2.2}
        head={10}
      />
      <Label x={240} y={104} size={16} fill={colour} weight={600}>
        {wrong ? 'มาก = ใกล้' : 'น้อย = ใกล้'}
      </Label>

      <SketchLine seedKey="p44/scale/axis" x1={60} y1={150} x2={400} y2={150} stroke={INK} strokeWidth={1.8} />
      {[60, 230, 400].map((x) => (
        <SketchLine key={x} seedKey={`p44/scale/tick/${x}`} x1={x} y1={138} x2={x} y2={162} stroke={INK} strokeWidth={1.6} />
      ))}
      {[
        { x: 60, text: '0' },
        { x: 230, text: '1' },
        { x: 400, text: '2' },
      ].map((tick) => (
        <Label key={tick.text} x={tick.x} y={182} size={16} mono fill={MUTED}>
          {tick.text}
        </Label>
      ))}
    </Frame>
  );
}

/** One result is a pair: a Document (its text is `pageContent`) and the distance that got it here. */
export function ResultPair() {
  const accent = roleColour('accent');
  return (
    <Frame name="result-pair" width={460} height={210} labels="หนึ่งผลคือคู่: กล่อง Document ที่มี pageContent กับ metadata และชิปตัวเลข 0.2099">
      <Label x={230} y={30} size={16} mono fill={MUTED}>
        [ Document, score ]
      </Label>

      <SketchRect seedKey="p44/pair/doc" x={24} y={52} w={262} h={132} rounded stroke={accent} strokeWidth={2.2} />
      <Label x={155} y={82} size={17} weight={600}>
        Document
      </Label>
      <Label x={155} y={118} size={16} mono>
        pageContent
      </Label>
      <Label x={155} y={152} size={16} fill={MUTED}>
        metadata
      </Label>

      <SketchRect seedKey="p44/pair/score" x={302} y={94} w={134} h={52} rounded stroke={INK} strokeWidth={1.6} fill={accent} />
      <Label x={369} y={120} size={17} mono weight={600}>
        0.2099
      </Label>
    </Frame>
  );
}

/** The rows were embedded with one model; a question embedded with another gives numbers the column cannot compare. */
export function ModelMismatch() {
  const danger = roleColour('danger');
  return (
    <Frame name="model-mismatch" width={460} height={280} labels="แถวในตาราง vector(768) กับเวกเตอร์ของคำถาม 1536 ตัวเลข มีเครื่องหมายไม่เท่ากับและป้ายขนาดไม่ตรง">
      <SketchRect seedKey="p44/mismatch/row" x={50} y={20} w={360} h={84} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={230} y={48} size={16}>
        แถวในตาราง
      </Label>
      <Label x={230} y={78} size={16} mono fill={MUTED}>
        vector(768)
      </Label>

      <Label x={230} y={137} size={22} fill={danger} weight={600}>
        ≠
      </Label>
      <Label x={262} y={137} size={16} anchor="start" fill={danger}>
        ขนาดไม่ตรง
      </Label>

      <SketchRect seedKey="p44/mismatch/query" x={50} y={170} w={360} h={84} rounded stroke={danger} strokeWidth={2.2} />
      <Label x={230} y={198} size={16}>
        เวกเตอร์ของคำถาม
      </Label>
      <Label x={230} y={228} size={16} mono fill={MUTED}>
        1536 ตัวเลข
      </Label>
    </Frame>
  );
}
