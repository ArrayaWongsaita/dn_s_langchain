// Drawings of Part 43: Documents through the embedding model into table rows, one stored row opened up, one call against
// one call per document, a vector paid for once and reused, duplicate rows, and a long file that should be cut first.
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

const COLUMNS: { key: string; x: number; w: number; label: string; value: string }[] = [
  { key: 'content', x: 12, w: 178, label: 'content', value: 'ข้อความ' },
  { key: 'metadata', x: 190, w: 130, label: 'metadata', value: 'JSON' },
  { key: 'embedding', x: 320, w: 128, label: 'embedding', value: '768 ตัวเลข' },
];

/**
 * The Part's one picture: two Documents go into the embedding model, and what comes out is rows in the table
 * (`id`, `content`, `metadata`, `embedding`).
 * `highlight`: `docs` (what goes in), `model` (the stage that costs a call), `rows` (what comes out).
 */
export function DocsToRows({ highlight }: { highlight?: 'docs' | 'model' | 'rows' }) {
  const accent = roleColour('accent');
  const lit = (name: 'docs' | 'model' | 'rows') => highlight === name;
  return (
    <Frame name="docs-to-rows" width={460} height={330} labels="เอกสารสองอัน ลูกศรเข้าโมเดล embedding ลูกศรลงตารางที่มีคอลัมน์ id content metadata embedding สองแถว">
      {[60, 250].map((x, i) => (
        <SketchRect
          key={`doc-${i}`}
          seedKey={`p43/docs/${i}`}
          x={x}
          y={28}
          w={150}
          h={58}
          rounded
          stroke={lit('docs') ? accent : INK}
          strokeWidth={lit('docs') ? 2.6 : 1.6}
          fill={lit('docs') ? accent : undefined}
        />
      ))}
      {[135, 325].map((x, i) => (
        <Label key={`doc-label-${i}`} x={x} y={57} mono weight={lit('docs') ? 600 : undefined}>
          Document
        </Label>
      ))}
      {[135, 325].map((x, i) => (
        <SketchArrow key={`doc-arrow-${i}`} seedKey={`p43/doc-arrow/${i}`} x1={x} y1={90} x2={x} y2={116} stroke={INK} strokeWidth={1.8} />
      ))}
      <SketchRect
        seedKey="p43/model"
        x={100}
        y={120}
        w={260}
        h={64}
        rounded
        stroke={lit('model') ? accent : INK}
        strokeWidth={lit('model') ? 2.8 : 1.8}
        fill={lit('model') ? accent : undefined}
      />
      <Label x={230} y={152} size={17} weight={lit('model') ? 600 : undefined}>
        โมเดล embedding
      </Label>
      <SketchArrow seedKey="p43/model-arrow" x1={230} y1={186} x2={230} y2={212} stroke={INK} strokeWidth={1.8} />
      <SketchRect
        seedKey="p43/table"
        x={12}
        y={216}
        w={436}
        h={98}
        rounded
        stroke={lit('rows') ? accent : INK}
        strokeWidth={lit('rows') ? 2.6 : 1.8}
        fill={lit('rows') ? accent : undefined}
      />
      <SketchRect seedKey="p43/table/header" x={12} y={216} w={436} h={30} rounded stroke={MUTED} strokeWidth={1.2} />
      {[190, 320].map((x, i) => (
        <SketchLine key={`sep-${i}`} seedKey={`p43/sep/${i}`} x1={x} y1={216} x2={x} y2={314} stroke={MUTED} strokeWidth={1.1} />
      ))}
      {[246, 280].map((y, i) => (
        <SketchLine key={`rowline-${i}`} seedKey={`p43/rowline/${i}`} x1={12} y1={y} x2={448} y2={y} stroke={MUTED} strokeWidth={1.1} />
      ))}
      {COLUMNS.map(({ key, x, w, label }) => (
        <Label key={`head-${key}`} x={x + w / 2} y={231} size={16} mono fill={MUTED}>
          {label}
        </Label>
      ))}
      {COLUMNS.map(({ key, x, w, value }) => (
        <Label key={`v1-${key}`} x={x + w / 2} y={263} size={16} mono={key !== 'content'}>
          {value}
        </Label>
      ))}
      {COLUMNS.map(({ key, x, w, value }) => (
        <Label key={`v2-${key}`} x={x + w / 2} y={297} size={16} mono={key !== 'content'}>
          {value}
        </Label>
      ))}
    </Frame>
  );
}

/**
 * One stored row opened up, with the values the real run printed: `content` and `metadata`, and the shortened
 * `embedding` (768 numbers, which the run does not print).
 * `highlight`: `text` (the two fields you supplied), `vector` (the field the store computed).
 */
export function StoredRow({ highlight }: { highlight?: 'text' | 'vector' }) {
  const accent = roleColour('accent');
  const text = highlight === 'text';
  const vector = highlight === 'vector';
  const cell = (lit: boolean) => ({ stroke: lit ? accent : INK, width: lit ? 2.6 : 1.6, fill: lit ? accent : undefined });
  return (
    <Frame name="stored-row" width={460} height={270} labels="แถวที่เก็บได้หนึ่งแถว: content คือ เบิกค่าเดินทางได้เดือนละ 2,000 บาท, metadata คือ topic เบิกจ่าย, embedding คือตัวเลข 768 ตัว">
      <Label x={230} y={16} size={16} fill={MUTED}>
        แถวที่เก็บได้
      </Label>
      {[
        { key: 'content', y: 36, label: 'content' },
        { key: 'metadata', y: 108, label: 'metadata' },
        { key: 'embedding', y: 180, label: 'embedding' },
      ].map(({ key, y, label }) => (
        <SketchRect
          key={`cell-${key}`}
          seedKey={`p43/row/${key}`}
          x={116}
          y={y}
          w={332}
          h={64}
          rounded
          stroke={cell(key === 'embedding' ? vector : text).stroke}
          strokeWidth={cell(key === 'embedding' ? vector : text).width}
          fill={cell(key === 'embedding' ? vector : text).fill}
        />
      ))}
      {[
        { key: 'content', y: 68 },
        { key: 'metadata', y: 140 },
        { key: 'embedding', y: 212 },
      ].map(({ key, y }) => (
        <Label key={`gutter-${key}`} x={12} y={y} anchor="start" size={16} mono fill={MUTED}>
          {key}
        </Label>
      ))}
      <Label x={282} y={68} size={16}>
        เบิกค่าเดินทางได้เดือนละ 2,000 บาท
      </Label>
      <Label x={282} y={140} size={16} mono>
        {"{ topic: 'เบิกจ่าย' }"}
      </Label>
      {Array.from({ length: 14 }, (_, i) => {
        const x = 138 + i * 12;
        const h = 12 + ((i * 7) % 22);
        return <SketchLine key={`tick-${i}`} seedKey={`p43/tick/${i}`} x1={x} y1={212 - h / 2} x2={x} y2={212 + h / 2} stroke={vector ? accent : MUTED} strokeWidth={vector ? 2.4 : 1.6} />;
      })}
      <Label x={372} y={212} size={16} mono weight={vector ? 600 : undefined}>
        768 ตัวเลข
      </Label>
    </Frame>
  );
}

/**
 * One call for many texts against one call per text: the same three Documents, one embedding request or three.
 * `highlight`: the index of the row to light (0: one call, 1: a call each).
 */
export function BatchVsLoop({ highlight }: { highlight?: number }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const one = highlight === 0;
  const many = highlight === 1;
  return (
    <Frame name="batch-vs-loop" width={460} height={250} labels="แถวบน: สามเอกสาร ลูกศรเดียวไปยังคำขอ embedding หนึ่งครั้ง แถวล่าง: สามเอกสาร สามลูกศรไปยังสามคำขอ">
      <Label x={14} y={22} anchor="start" size={16} fill={one ? accent : INK} weight={one ? 600 : undefined}>
        เรียกครั้งเดียว
      </Label>
      <SketchRect seedKey="p43/batch/docs" x={12} y={44} w={140} h={56} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={82} y={72}>
        3 เอกสาร
      </Label>
      <SketchArrow seedKey="p43/batch/arrow" x1={156} y1={72} x2={198} y2={72} stroke={INK} strokeWidth={1.8} />
      <SketchRect
        seedKey="p43/batch/one"
        x={204}
        y={44}
        w={244}
        h={56}
        rounded
        stroke={one ? accent : INK}
        strokeWidth={one ? 2.6 : 1.8}
        fill={one ? accent : undefined}
      />
      <Label x={326} y={72} weight={one ? 600 : undefined}>
        embedding 1 คำขอ
      </Label>

      <Label x={14} y={148} anchor="start" size={16} fill={many ? danger : INK} weight={many ? 600 : undefined}>
        เรียกทีละอัน
      </Label>
      <SketchRect seedKey="p43/loop/docs" x={12} y={170} w={140} h={56} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={82} y={198}>
        3 เอกสาร
      </Label>
      {[196, 285, 374].map((x, i) => (
        <SketchRect key={`call-${i}`} seedKey={`p43/loop/box/${i}`} x={x} y={170} w={72} h={56} rounded stroke={many ? danger : INK} strokeWidth={many ? 2.2 : 1.6} />
      ))}
      {[196, 285, 374].map((x, i) => (
        <Label key={`call-label-${i}`} x={x + 36} y={198} size={16}>
          คำขอ {i + 1}
        </Label>
      ))}
      <SketchArrow seedKey="p43/loop/arrow/0" x1={156} y1={190} x2={190} y2={184} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="p43/loop/arrow/1" x1={156} y1={198} x2={190} y2={198} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="p43/loop/arrow/2" x1={156} y1={206} x2={190} y2={214} stroke={INK} strokeWidth={1.8} />
    </Frame>
  );
}

/** A vector paid for once: embed on the way in, then the stored row serves the next uses without the model. */
export function Reuse() {
  const accent = roleColour('accent');
  const success = roleColour('success');
  return (
    <Frame name="reuse" width={460} height={220} labels="ข้อความ ลูกศร embed ไปยังแถวในตาราง แล้วกระจายลงเป็นการใช้ครั้งที่หนึ่ง สอง สาม โดยไม่เรียกโมเดลอีก">
      <SketchRect seedKey="p43/reuse/text" x={12} y={24} w={130} h={56} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={77} y={52}>
        ข้อความ
      </Label>
      <SketchArrow seedKey="p43/reuse/embed" x1={146} y1={52} x2={204} y2={52} stroke={INK} strokeWidth={1.8} />
      <Label x={175} y={30} size={16} mono>
        embed
      </Label>
      <SketchRect seedKey="p43/reuse/row" x={210} y={24} w={238} h={56} rounded stroke={accent} strokeWidth={2.2} fill={accent} />
      <Label x={329} y={52} weight={600}>
        แถวในตาราง
      </Label>
      <SketchLine seedKey="p43/reuse/stem" x1={329} y1={80} x2={329} y2={108} stroke={INK} strokeWidth={1.6} />
      <SketchLine seedKey="p43/reuse/bus" x1={79} y1={108} x2={384} y2={108} stroke={INK} strokeWidth={1.6} />
      {[79, 233, 384].map((x, i) => (
        <SketchArrow key={`reuse-arrow-${i}`} seedKey={`p43/reuse/arrow/${i}`} x1={x} y1={108} x2={x} y2={144} stroke={INK} strokeWidth={1.8} />
      ))}
      <Label x={100} y={128} anchor="start" size={16} fill={success} weight={600}>
        ไม่เรียกโมเดลอีก
      </Label>
      {[14, 168, 322].map((x, i) => (
        <SketchRect key={`use-${i}`} seedKey={`p43/reuse/use/${i}`} x={x} y={146} w={130} h={48} rounded stroke={success} strokeWidth={1.8} fill={success} />
      ))}
      {[79, 233, 387].map((x, i) => (
        <Label key={`use-label-${i}`} x={x} y={170} size={16}>
          ใช้ครั้งที่ {i + 1}
        </Label>
      ))}
    </Frame>
  );
}

const ROWS = ['ลาป่วยได้ปีละ 30 วัน', 'เบิกค่าเดินทางได้เดือนละ 2,000 บาท'];

/** The same two Documents added a second time: four rows, and two of them say what the first two already said. */
export function DupRows() {
  const danger = roleColour('danger');
  return (
    <Frame name="dup-rows" width={460} height={236} labels="ตารางที่มีสี่แถว: แถวที่หนึ่งกับสามเป็นข้อความเดียวกัน แถวที่สองกับสี่เป็นข้อความเดียวกัน สองแถวล่างทำเครื่องหมายว่าซ้ำ">
      <Label x={14} y={14} anchor="start" size={16}>
        เก็บสองเอกสารเดิมอีกรอบ
      </Label>
      <SketchRect seedKey="p43/dup/table" x={12} y={40} w={436} h={182} rounded stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="p43/dup/head" x={12} y={40} w={436} h={30} rounded stroke={MUTED} strokeWidth={1.2} />
      <Label x={28} y={55} anchor="start" size={16} mono fill={MUTED}>
        content
      </Label>
      {[70, 108, 146, 184].map((y, i) => (
        <SketchLine key={`dup-line-${i}`} seedKey={`p43/dup/line/${i}`} x1={12} y1={y} x2={448} y2={y} stroke={MUTED} strokeWidth={1.1} />
      ))}
      {[89, 127, 165, 203].map((y, i) => {
        const dupe = i >= 2;
        return (
          <g key={`dup-row-${i}`}>
            {dupe ? <SketchRect seedKey={`p43/dup/fill/${i}`} x={16} y={y - 17} w={424} h={34} rounded stroke={danger} strokeWidth={1.2} fill={danger} /> : null}
            <Label x={28} y={y} anchor="start" size={16}>
              {ROWS[i % 2]}
            </Label>
            {dupe ? (
              <Label x={418} y={y} anchor="end" size={16} fill={danger} weight={600}>
                ซ้ำ
              </Label>
            ) : null}
          </g>
        );
      })}
    </Frame>
  );
}

/** A whole long file as one row, against the same file cut into four chunks before it is stored. */
export function LongFile() {
  const danger = roleColour('danger');
  const success = roleColour('success');
  return (
    <Frame name="long-file" width={460} height={200} labels="แถวบน: ไม่ตัด ไฟล์ยาวทั้งไฟล์หนึ่งกล่อง แถวล่าง: ตัดก่อน ไฟล์เดียวกันกลายเป็นสี่ชิ้น">
      <Label x={14} y={14} anchor="start" size={16} fill={danger} weight={600}>
        ไม่ตัด: 1 ไฟล์ → 1 แถว
      </Label>
      <SketchRect seedKey="p43/long/one" x={12} y={36} w={436} h={46} rounded stroke={danger} strokeWidth={2.2} fill={danger} />
      <Label x={230} y={59}>
        ไฟล์ยาวทั้งไฟล์
      </Label>
      <Label x={14} y={108} anchor="start" size={16} fill={success} weight={600}>
        ตัดก่อน: 1 ไฟล์ → 4 แถว
      </Label>
      {[12, 126, 240, 354].map((x, i) => (
        <SketchRect key={`chunk-${i}`} seedKey={`p43/long/chunk/${i}`} x={x} y={128} w={94} h={46} rounded stroke={success} strokeWidth={1.8} fill={success} />
      ))}
      {[59, 173, 287, 401].map((x, i) => (
        <Label key={`chunk-label-${i}`} x={x} y={151} size={16}>
          ชิ้น {i + 1}
        </Label>
      ))}
    </Frame>
  );
}
