// Drawings of Part 38: the map of documents with the question as a star, the four steps, the one-off cost of the
// documents next to the per-question cost, the real ranking cut at k, the array sort reorders in place, and top-k of
// an empty list.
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

/** The documents as dots around the question: the three nearest to it are the ones a search keeps. */
const DOTS = [
  { id: 'd0', x: 272, y: 112, near: true },
  { id: 'd3', x: 128, y: 132, near: true },
  { id: 'd4', x: 300, y: 214, near: true },
  { id: 'd2', x: 110, y: 246, near: false },
  { id: 'd1', x: 368, y: 268, near: false },
];

/** The star that stands for the question, drawn from its ten points around (215, 150). */
const STAR = 'M215,132 L219.7,143.5 L232.1,144.4 L222.6,152.5 L225.6,164.6 L215,158 L204.4,164.6 L207.4,152.5 L197.9,144.4 L210.3,143.5 Z';

/**
 * The Part's one picture: every document is a dot on the map of meanings, the question is a star, and the closest dots
 * are the answer. `highlight="near"` draws the three distances and names k.
 */
export function NearestDocs({ highlight }: { highlight?: 'near' }) {
  const accent = roleColour('accent');
  const near = highlight === 'near';

  return (
    <Frame name="nearest-docs" width={460} height={330} labels="แผนที่ของความหมาย: เอกสารห้าตัวเป็นจุดมีป้าย d0 ถึง d4 คำถามเป็นจุดดาว สามจุดที่ใกล้ดาวที่สุดคือคำตอบ">
      {near ? (
        <>
          <SketchLine seedKey="p38/near/link0" x1={235} y1={136.7} x2={265} y2={116.7} stroke={accent} strokeWidth={2} dashed />
          <SketchLine seedKey="p38/near/link3" x1={191.5} y1={145.1} x2={136.6} y2={133.8} stroke={accent} strokeWidth={2} dashed />
          <SketchLine seedKey="p38/near/link4" x1={234.2} y1={164.4} x2={293.3} y2={208.9} stroke={accent} strokeWidth={2} dashed />
        </>
      ) : null}

      {DOTS.map((dot) => (
        <g key={dot.id}>
          <SketchEllipse
            seedKey={`p38/near/dot/${dot.id}`}
            cx={dot.x}
            cy={dot.y}
            w={13}
            h={13}
            stroke={dot.near ? accent : INK}
            strokeWidth={dot.near ? 2.2 : 1.6}
            fill={dot.near ? accent : INK}
            fillOpacity={dot.near ? 0.9 : 0.7}
          />
          <Label x={dot.x} y={dot.y - 24} size={17} fill={dot.near ? accent : INK} mono weight={dot.near ? 600 : undefined}>
            {dot.id}
          </Label>
        </g>
      ))}

      <SketchPath seedKey="p38/near/star" d={STAR} stroke={accent} strokeWidth={2.2} fill={accent} fillOpacity={0.85} roughness={0.7} />
      <Label x={215} y={190} size={17} fill={accent} weight={600}>
        คำถาม
      </Label>

      {near ? (
        <Label x={150} y={304} size={18} fill={accent} mono weight={600}>
          k = 3
        </Label>
      ) : null}
    </Frame>
  );
}

const STEPS = [
  'embed เอกสารทุกข้อความ',
  'embed คำถาม',
  'ให้คะแนนทุกเอกสาร',
  'เรียงแล้วตัดเหลือ k',
];

/** The four steps, one per row, in the order they run. `highlight` is the step a slide talks about. */
export function FourSteps({ highlight }: { highlight?: number }) {
  const accent = roleColour('accent');
  const top = 18;
  const height = 54;
  const gap = 26;

  return (
    <Frame name="four-steps" width={460} height={330} labels="สี่ขั้นตอนเรียงลงมา: embed เอกสารทุกข้อความ, embed คำถาม, ให้คะแนนทุกเอกสาร, เรียงแล้วตัดเหลือ k">
      {STEPS.map((label, index) => {
        const y = top + index * (height + gap);
        const lit = highlight === index + 1;
        return (
          <g key={label}>
            <SketchEllipse
              seedKey={`p38/steps/badge/${index}`}
              cx={44}
              cy={y + height / 2}
              w={34}
              h={34}
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.2 : 1.5}
              fill={lit ? accent : undefined}
            />
            <Label x={44} y={y + height / 2} size={18} fill={lit ? accent : INK} mono weight={600}>
              {String(index + 1)}
            </Label>
            <SketchRect
              seedKey={`p38/steps/box/${index}`}
              x={74}
              y={y}
              w={374}
              h={height}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.6 : 1.6}
              fill={lit ? accent : undefined}
            />
            <Label x={261} y={y + height / 2} size={18} fill={lit ? accent : INK} weight={lit ? 600 : undefined}>
              {label}
            </Label>
            {index < STEPS.length - 1 ? (
              <SketchArrow seedKey={`p38/steps/arrow/${index}`} x1={261} y1={y + height + 2} x2={261} y2={y + height + gap - 2} stroke={MUTED} strokeWidth={1.5} head={8} />
            ) : null}
          </g>
        );
      })}
    </Frame>
  );
}

/**
 * The cost: the whole set of documents goes through `embedDocuments` once and the vectors are kept; the question goes
 * through `embedQuery` every time it is asked. `highlight` lights the row a slide talks about.
 */
export function EmbedOnce({ highlight }: { highlight?: 'docs' | 'query' }) {
  const accent = roleColour('accent');
  const docs = highlight === 'docs';
  const query = highlight === 'query';

  const row = (options: { seed: string; y: number; from: string; call: string; to: string; cost: string; lit: boolean }) => (
    <g key={options.seed}>
      <Label x={175} y={options.y} anchor="end" size={16} fill={options.lit ? accent : INK} weight={options.lit ? 600 : undefined}>
        {options.from}
      </Label>
      <SketchArrow seedKey={`p38/cost/arrow/${options.seed}`} x1={185} y1={options.y} x2={295} y2={options.y} stroke={options.lit ? accent : MUTED} strokeWidth={options.lit ? 2.2 : 1.6} head={9} />
      <Label x={240} y={options.y - 24} size={16} mono fill={options.lit ? accent : INK} weight={options.lit ? 600 : undefined}>
        {options.call}
      </Label>
      <Label x={310} y={options.y} anchor="start" size={16} fill={options.lit ? accent : INK} weight={options.lit ? 600 : undefined}>
        {options.to}
      </Label>
      <Label x={240} y={options.y + 34} size={16} fill={options.lit ? accent : MUTED} weight={options.lit ? 600 : undefined}>
        {options.cost}
      </Label>
    </g>
  );

  return (
    <Frame name="embed-once" width={460} height={270} labels="สองแถว: เอกสารห้าข้อความผ่าน embedDocuments ครั้งเดียวได้เวกเตอร์ห้าตัว และคำถามหนึ่งข้อความผ่าน embedQuery ทุกครั้งได้เวกเตอร์หนึ่งตัว">
      {row({ seed: 'docs', y: 80, from: 'เอกสาร 5 ข้อความ', call: 'embedDocuments', to: 'เวกเตอร์ 5 ตัว', cost: 'จ่ายครั้งเดียว', lit: docs })}
      {row({ seed: 'query', y: 200, from: 'คำถาม', call: 'embedQuery', to: 'เวกเตอร์ 1 ตัว', cost: 'จ่ายทุกครั้ง', lit: query })}
    </Frame>
  );
}

/** The five real scores of `example()`, in the order the run printed them. */
const RANKED = [
  { id: 'd0', name: 'ไข่เจียว', score: '0.891' },
  { id: 'd3', name: 'ต้มยำกุ้ง', score: '0.631' },
  { id: 'd4', name: 'Wi-Fi', score: '0.545' },
  { id: 'd2', name: 'ผลบอล', score: '0.518' },
  { id: 'd1', name: 'อากาศ', score: '0.500' },
];

/**
 * The real ranking: five rows, highest score on top. `highlight="cut"` draws the cut after the third row and fades the
 * rest; `highlight="meaning"` lights the row that shares no word with the question.
 */
export function RankedList({ highlight }: { highlight?: 'cut' | 'meaning' }) {
  const accent = roleColour('accent');
  const cut = highlight === 'cut';
  const meaning = highlight === 'meaning';

  return (
    <Frame name="ranked-list" width={460} height={268} labels="ตารางอันดับจริงห้าบรรทัด: d0 ไข่เจียว 0.891, d3 ต้มยำกุ้ง 0.631, d4 Wi-Fi 0.545, d2 ผลบอล 0.518, d1 อากาศ 0.500">
      {RANKED.map((row, index) => {
        const y = 46 + index * 44;
        const dim = cut && index > 2;
        const lit = meaning && row.id === 'd3';
        return (
          <g key={row.id}>
            {lit ? <SketchRect seedKey="p38/rank/band" x={56} y={y - 19} w={404} h={38} rounded stroke={accent} strokeWidth={1.4} fill={accent} /> : null}
            <Label x={70} y={y} anchor="start" size={18} fill={lit ? accent : dim ? MUTED : INK} weight={lit ? 600 : undefined} mono={false}>
              {`${row.id} ${row.name}`}
            </Label>
            <Label x={448} y={y} anchor="end" size={18} mono fill={lit ? accent : dim ? MUTED : INK} weight={lit ? 600 : undefined}>
              {row.score}
            </Label>
            <SketchLine seedKey={`p38/rank/rule/${row.id}`} x1={70} y1={y + 22} x2={448} y2={y + 22} stroke="#d5d5d5" strokeWidth={1.2} />
          </g>
        );
      })}

      {cut ? (
        <>
          <SketchLine seedKey="p38/rank/cut" x1={70} y1={156} x2={448} y2={156} stroke={accent} strokeWidth={2.4} dashed />
          <Label x={16} y={156} anchor="start" size={16} mono fill={accent} weight={600}>
            k = 3
          </Label>
        </>
      ) : null}
    </Frame>
  );
}

/** The caller's array before and after a sort done on that same array: the two rows hold the same five documents. */
export function SortMovesDocs() {
  const danger = roleColour('danger');
  const before = ['d0', 'd1', 'd2', 'd3', 'd4'];
  const after = ['d0', 'd3', 'd4', 'd2', 'd1'];

  const row = (seed: string, ids: string[], y: number, stroke: string) =>
    ids.map((id, index) => (
      <g key={`${seed}${id}`}>
        <SketchRect seedKey={`p38/sort/${seed}/${index}`} x={150 + index * 54} y={y} w={46} h={44} rounded stroke={stroke} strokeWidth={1.6} />
        <Label x={173 + index * 54} y={y + 22} size={17} mono fill={stroke}>
          {id}
        </Label>
      </g>
    ));

  return (
    <Frame name="sort-moves-docs" width={460} height={280} labels="แถวบน docs ก่อนเรียก มี d0 d1 d2 d3 d4 แถวล่าง docs หลังเรียก มี d0 d3 d4 d2 d1 ซึ่งเป็น array ตัวเดียวกันที่ถูกเรียง">
      <Label x={16} y={70} anchor="start" size={16}>
        docs ก่อนเรียก
      </Label>
      {row('before', before, 48, INK)}

      <SketchArrow seedKey="p38/sort/arrow" x1={300} y1={104} x2={300} y2={176} stroke={MUTED} strokeWidth={1.6} head={9} />
      <Label x={316} y={140} anchor="start" size={16} mono fill={MUTED}>
        sort
      </Label>

      <Label x={16} y={210} anchor="start" size={16} fill={danger}>
        docs หลังเรียก
      </Label>
      {row('after', after, 188, danger)}
    </Frame>
  );
}

/** Top-k of an empty list still has an answer: an empty array, not `undefined`. */
export function EmptyTopK() {
  const accent = roleColour('accent');
  const muted = roleColour('neutral');

  return (
    <Frame name="empty-topk" width={460} height={300} labels="กล่อง docs ว่างเปล่ามีเครื่องหมายเซตว่าง ลูกศรป้าย topK ที่ k เท่ากับสาม ไปยังกล่องผลลัพธ์ที่เป็น array ว่าง">
      <Label x={95} y={92} size={16}>
        docs
      </Label>
      <SketchRect seedKey="p38/empty/docs" x={30} y={110} w={130} h={100} rounded stroke={muted} strokeWidth={1.6} dashed />
      <Label x={95} y={160} size={30} mono fill={muted}>
        ∅
      </Label>

      <SketchArrow seedKey="p38/empty/arrow" x1={175} y1={160} x2={255} y2={160} stroke={MUTED} strokeWidth={1.6} head={9} />
      <Label x={215} y={134} size={16} mono>
        topK
      </Label>
      <Label x={215} y={190} size={16} mono fill={accent}>
        k = 3
      </Label>

      <SketchRect seedKey="p38/empty/out" x={270} y={130} w={110} h={60} rounded stroke={accent} strokeWidth={2.2} />
      <Label x={325} y={160} size={22} mono fill={accent} weight={600}>
        []
      </Label>
    </Frame>
  );
}
