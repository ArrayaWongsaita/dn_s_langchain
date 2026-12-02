// Drawings of Part 45: the note table whose rows the filter drops before ranking; the two clauses of the SQL that
// does the work; the real unfiltered and filtered result lists; the metadata keys worth filtering on; the key spelling
// that decides whether a row matches; and the same search done the wrong way round, in JavaScript.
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
      style={{ fontVariantLigatures: 'none' }}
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

/** The six notes `example()` stores, in the order it stored them, with the topic each one carries in `metadata`. */
const NOTES = [
  { topic: 'food', text: 'ลาบหมูคำใหญ่' },
  { topic: 'food', text: 'ข้าวมันไก่ตอนเช้า' },
  { topic: 'weather', text: 'ฝนตกตอนเย็น รถติดมาก' },
  { topic: 'weather', text: 'พรุ่งนี้ร้อนกว่าวันนี้' },
  { topic: 'sport', text: 'บอลไทยชนะ 2-1' },
  { topic: 'sport', text: 'นักวิ่งไทยได้เหรียญทอง' },
];

const ROW_TOP = 34;
const ROW_H = 36;
const ROW_GAP = 5;
const rowY = (index: number) => ROW_TOP + index * (ROW_H + ROW_GAP);

/**
 * The Part's one picture: the note table with a `metadata` chip and the note's text per row. `mode="filtered"` is the
 * same table after `{ topic: "weather" }` went into the search — the two weather rows stay lit and every other row is
 * dashed, muted and marked with ✕, so the learner sees that they are gone *before* anything is ranked.
 * `highlight="metadata"` shows where the filter reads: the chips, not the text.
 */
export function TableFilter({ mode = 'plain', highlight }: { mode?: 'plain' | 'filtered'; highlight?: 'metadata' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const filtered = mode === 'filtered';
  const keys = highlight === 'metadata';
  const kept = (topic: string) => !filtered || topic === 'weather';
  return (
    <Frame
      name={`table-filter-${mode}-${highlight ?? 'plain'}`}
      width={460}
      height={298}
      labels={
        filtered
          ? 'ตารางโน้ตหกแถว กรองด้วย metadata topic weather: สองแถว weather สว่าง ที่เหลือจางและมีกากบาท'
          : 'ตารางโน้ตหกแถว แต่ละแถวมี metadata ชื่อหัวข้อ กับข้อความของโน้ต'
      }
    >
      <Label x={70} y={12} size={15} fill={keys ? INK : MUTED} weight={keys ? 600 : undefined}>
        metadata
      </Label>
      <Label x={290} y={12} size={15} fill={MUTED}>
        content
      </Label>

      {NOTES.map((note, index) => {
        const y = rowY(index);
        const lit = filtered && kept(note.topic);
        const cut = !kept(note.topic);
        return (
          <g key={note.text}>
            <SketchRect
              seedKey={`p45/table/row/${index}`}
              x={12}
              y={y}
              w={436}
              h={ROW_H}
              rounded
              dashed={cut}
              stroke={lit ? accent : cut ? MUTED : INK}
              strokeWidth={lit ? 2.4 : 1.4}
              fill={lit ? accent : undefined}
            />
            <SketchRect
              seedKey={`p45/table/chip/${index}`}
              x={26}
              y={y + (ROW_H - 24) / 2}
              w={88}
              h={24}
              rounded
              dashed={cut}
              stroke={keys && !cut ? accent : cut ? MUTED : INK}
              strokeWidth={keys && !cut ? 2.2 : 1.2}
              fill={keys && !cut ? accent : undefined}
            />
            <Label x={70} y={y + ROW_H / 2} size={16} mono fill={cut ? MUTED : INK} weight={lit ? 600 : undefined}>
              {note.topic}
            </Label>
            <Label x={136} y={y + ROW_H / 2} size={16} anchor="start" fill={cut ? MUTED : INK}>
              {note.text}
            </Label>
            {cut ? (
              <Label x={428} y={y + ROW_H / 2} size={16} fill={danger}>
                ✕
              </Label>
            ) : null}
          </g>
        );
      })}
    </Frame>
  );
}

/**
 * The two clauses one search becomes: `WHERE` keeps the rows whose metadata matches, then `ORDER BY … <=>` ranks what
 * is left and `LIMIT k` cuts it. The order of the boxes is the order the database runs them.
 */
export function FilterThenRank({ highlight }: { highlight?: 'where' | 'order' }) {
  const accent = roleColour('accent');
  const lit = (name: 'where' | 'order') => highlight === name;
  return (
    <Frame
      name={`filter-then-rank-${highlight ?? 'plain'}`}
      width={460}
      height={296}
      labels="สองกล่องซ้อนกัน: กล่องแรก WHERE metadata ->> 'topic' = 'weather' กรองแถวก่อน แล้วกล่องที่สอง ORDER BY embedding <=> $1 LIMIT k เรียงที่เหลือ"
    >
      <SketchRect
        seedKey="p45/sql/where"
        x={12}
        y={10}
        w={436}
        h={120}
        rounded
        stroke={lit('where') ? accent : INK}
        strokeWidth={lit('where') ? 2.6 : 1.6}
        fill={lit('where') ? accent : undefined}
      />
      <Label x={230} y={44} size={16} mono weight={lit('where') ? 600 : undefined}>
        {'WHERE metadata ->> \'topic\''}
      </Label>
      <Label x={230} y={72} size={16} mono weight={lit('where') ? 600 : undefined}>
        {"= 'weather'"}
      </Label>
      <Label x={230} y={104} size={16} fill={MUTED}>
        เลือกแถวก่อน
      </Label>

      <SketchArrow seedKey="p45/sql/arrow" x1={230} y1={134} x2={230} y2={160} stroke={INK} strokeWidth={1.8} head={8} />

      <SketchRect
        seedKey="p45/sql/order"
        x={12}
        y={164}
        w={436}
        h={120}
        rounded
        stroke={lit('order') ? accent : INK}
        strokeWidth={lit('order') ? 2.6 : 1.6}
        fill={lit('order') ? accent : undefined}
      />
      <Label x={230} y={198} size={16} mono weight={lit('order') ? 600 : undefined}>
        ORDER BY embedding &lt;=&gt; $1
      </Label>
      <Label x={230} y={226} size={16} mono weight={lit('order') ? 600 : undefined}>
        LIMIT k
      </Label>
      <Label x={230} y={258} size={16} fill={MUTED}>
        เรียงที่เหลือ แล้วเก็บ k แถวแรก
      </Label>
    </Frame>
  );
}

/** The two result lists the run printed: the unfiltered three (with one food note that the filter drops) and the two weather notes. */
export function ResultLists() {
  const accent = roleColour('accent');
  const warning = roleColour('warning');
  const row = (y: number, text: string, tone: 'plain' | 'accent' | 'warning') => (
    <g key={`${y}-${text}`}>
      <SketchRect
        seedKey={`p45/results/${y}`}
        x={12}
        y={y}
        w={436}
        h={32}
        rounded
        stroke={tone === 'accent' ? accent : tone === 'warning' ? warning : INK}
        strokeWidth={tone === 'plain' ? 1.4 : 2.2}
        fill={tone === 'accent' ? accent : undefined}
      />
      <Label x={230} y={y + 16} size={16} mono>
        {text}
      </Label>
    </g>
  );
  return (
    <Frame name="result-lists" width={460} height={300} labels="สองรายการจากคำถามเดียวกัน: ไม่กรอง k=3 ได้สามแถวมี food หนึ่ง, กรอง topic weather ได้สองแถว weather และไม่มีแถวที่สาม">
      <Label x={230} y={14} size={16} fill={MUTED}>
        ไม่กรอง k=3 · ได้ 3 แถว
      </Label>
      {row(26, '[food] ข้าวมันไก่ตอนเช้า', 'warning')}
      {row(62, '[weather] พรุ่งนี้ร้อนกว่าวันนี้', 'plain')}
      {row(98, '[weather] ฝนตกตอนเย็น รถติดมาก', 'plain')}

      <Label x={230} y={152} size={16} fill={MUTED}>
        กรอง topic weather · ได้ 2 แถว
      </Label>
      {row(164, '[weather] พรุ่งนี้ร้อนกว่าวันนี้', 'accent')}
      {row(200, '[weather] ฝนตกตอนเย็น รถติดมาก', 'accent')}

      <SketchRect seedKey="p45/results/empty" x={12} y={240} w={436} h={32} rounded dashed stroke={MUTED} strokeWidth={1.2} />
      <Label x={230} y={256} size={16} fill={MUTED}>
        ไม่มีแถวที่ 3 มาเติมให้ครบ k
      </Label>
    </Frame>
  );
}

/** The metadata keys a filter usually names: one per user, one per document, one per language. */
export function UseCases() {
  const accent = roleColour('accent');
  const cards = [
    { key: 'user_id', note: 'ต่อผู้ใช้' },
    { key: 'doc_id', note: 'ต่อไฟล์' },
    { key: 'lang', note: 'ต่อภาษา' },
  ];
  return (
    <Frame name="use-cases" width={460} height={196} labels="สามป้าย key ที่เก็บไว้ใน metadata: user_id ต่อผู้ใช้, doc_id ต่อไฟล์, lang ต่อภาษา">
      {cards.map((card, index) => {
        const x = 12 + index * 154;
        return (
          <g key={card.key}>
            <SketchRect seedKey={`p45/uses/${card.key}`} x={x} y={14} w={128} h={168} rounded stroke={accent} strokeWidth={1.8} />
            <Label x={x + 64} y={70} size={16} mono weight={600}>
              {card.key}
            </Label>
            <Label x={x + 64} y={122} size={16} fill={MUTED}>
              {card.note}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

/**
 * Why the spelling of the key decides everything: the row stores `Topic`, the filter asks for `topic`, and PostgreSQL
 * compares the key as text, so nothing matches. The second pair is the same note asked for with the key it was stored
 * under.
 */
export function FilterKey() {
  const success = roleColour('success');
  const danger = roleColour('danger');
  const pair = (y: number, stored: string, same: boolean) => (
    <g key={`pair-${y}`}>
      <SketchRect seedKey={`p45/key/stored/${y}`} x={12} y={y} w={178} h={54} rounded stroke={same ? success : danger} strokeWidth={1.6} />
      <Label x={101} y={y + 27} size={16} mono>
        {stored}
      </Label>
      <Label x={206} y={y + 27} size={18} fill={same ? success : danger} weight={600}>
        {same ? '=' : '≠'}
      </Label>
      <SketchRect seedKey={`p45/key/filter/${y}`} x={222} y={y} w={226} h={54} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={335} y={y + 27} size={16} mono>
        {'"topic":"weather"'}
      </Label>
    </g>
  );
  return (
    <Frame name="filter-key" width={460} height={186} labels="สองคู่: แถวที่เก็บ Topic กับ filter ที่ขอ topic ไม่ตรงกัน (≠), แถวที่เก็บ topic กับ filter ที่ขอ topic ตรงกัน (=)">
      <Label x={101} y={14} size={15} fill={MUTED}>
        metadata ในแถว
      </Label>
      <Label x={335} y={14} size={15} fill={MUTED}>
        filter ที่ส่งไป
      </Label>
      {pair(26, '"Topic":"weather"', false)}
      {pair(108, '"topic":"weather"', true)}
    </Frame>
  );
}

/**
 * The mistake drawn as the pipeline it really is: `similaritySearch(query, k)` ranks the whole table first and hands
 * back only k rows, so a `.filter()` afterwards can only throw rows away — it cannot bring back a row the search never
 * returned.
 */
export function JsFilter() {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  return (
    <Frame
      name="js-filter"
      width={460}
      height={286}
      labels="ค้นก่อน k=3 ได้ food หนึ่งกับ weather สอง แล้ว .filter() ใน JavaScript ตัด food ทิ้ง เหลือ weather สอง ซึ่งน้อยกว่า k"
    >
      <SketchRect seedKey="p45/js/search" x={12} y={10} w={200} h={86} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={112} y={36} size={16}>
        similaritySearch
      </Label>
      <Label x={112} y={64} size={16} mono fill={MUTED}>
        query, 3
      </Label>

      <SketchArrow seedKey="p45/js/arrow-in" x1={212} y1={53} x2={250} y2={53} stroke={INK} strokeWidth={1.8} head={8} />

      <SketchRect seedKey="p45/js/k" x={258} y={10} w={190} h={86} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={353} y={36} size={16}>
        3 แถวแรกที่ได้
      </Label>
      <Label x={353} y={64} size={16} mono fill={MUTED}>
        1 food + 2 weather
      </Label>

      <SketchArrow seedKey="p45/js/arrow-out" x1={112} y1={96} x2={112} y2={130} stroke={INK} strokeWidth={1.8} head={8} />

      <SketchRect seedKey="p45/js/filter" x={12} y={134} w={200} h={86} rounded stroke={danger} strokeWidth={2.2} />
      <Label x={112} y={160} size={16} weight={600} fill={danger}>
        .filter() ใน JS
      </Label>
      <Label x={112} y={188} size={16} mono fill={MUTED}>
        topic === &quot;weather&quot;
      </Label>

      <SketchArrow seedKey="p45/js/arrow-end" x1={212} y1={177} x2={250} y2={177} stroke={INK} strokeWidth={1.8} head={8} />

      <SketchRect seedKey="p45/js/left" x={258} y={134} w={190} h={86} rounded dashed stroke={danger} strokeWidth={1.8} />
      <Label x={353} y={160} size={16} weight={600} fill={danger}>
        เหลือ 2 แถว
      </Label>
      <Label x={353} y={188} size={16} fill={MUTED}>
        น้อยกว่า k ที่ขอ
      </Label>

      <SketchLine seedKey="p45/js/rule" x1={12} y1={240} x2={448} y2={240} stroke={MUTED} strokeWidth={1} dashed />
      <Label x={230} y={262} size={16} fill={accent}>
        แถวที่ถูกตัดไปแล้ว เอากลับมาไม่ได้
      </Label>
    </Frame>
  );
}
