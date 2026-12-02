// Drawings of Part 42: the vector table as a grid, Postgres with its vector extension, the config that names the
// columns, the vector size against the embedding model, and the wrong database a beginner connects to.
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

/** The four columns the run really printed: `id uuid`, `text text`, `metadata jsonb`, `embedding vector`. */
const COLUMNS = [
  { name: 'id', type: 'uuid' },
  { name: 'text', type: 'text' },
  { name: 'metadata', type: 'jsonb' },
  { name: 'embedding', type: 'vector' },
];

const ROW_TOP = 80;
const ROW_H = 44;

/**
 * The Part's one picture: the table `ch42_example` with its four columns, as `information_schema` printed them.
 * `state="absent"` is the same table before `initialize` ran — named, but not there yet; `highlight` lights the
 * column a slide is about.
 */
export function VectorTable({ highlight, state = 'created' }: { highlight?: 'id' | 'text' | 'metadata' | 'embedding'; state?: 'created' | 'absent' }) {
  const accent = roleColour('accent');
  const absent = state === 'absent';
  return (
    <Frame
      name={`vector-table-${state}-${highlight ?? 'plain'}`}
      width={460}
      height={296}
      labels={absent ? 'ตาราง ch42_example ที่ยังไม่มีในฐานข้อมูล' : 'ตาราง ch42_example มีสี่คอลัมน์ id uuid, text text, metadata jsonb, embedding vector'}
    >
      <Label x={230} y={22} size={17} mono fill={absent ? MUTED : INK}>
        ch42_example
      </Label>
      {absent ? (
        <>
          <SketchRect seedKey="p42/table/absent" x={12} y={40} w={436} h={216} rounded dashed stroke={MUTED} strokeWidth={1.4} />
          <Label x={230} y={148} size={17} fill={MUTED}>
            ยังไม่มีตารางนี้
          </Label>
        </>
      ) : (
        <>
          <SketchRect seedKey="p42/table/head" x={12} y={40} w={436} h={40} stroke={INK} strokeWidth={1.6} />
          <Label x={109} y={60} size={15} fill={MUTED}>
            คอลัมน์
          </Label>
          <Label x={330} y={60} size={15} fill={MUTED}>
            ชนิด
          </Label>
          {COLUMNS.map((column, index) => {
            const top = ROW_TOP + index * ROW_H;
            const lit = highlight === column.name;
            return (
              <g key={column.name}>
                <SketchRect
                  seedKey={`p42/table/row/${column.name}`}
                  x={12}
                  y={top}
                  w={436}
                  h={ROW_H}
                  stroke={lit ? accent : INK}
                  strokeWidth={lit ? 2.4 : 1.4}
                  fill={lit ? accent : undefined}
                />
                <Label x={109} y={top + ROW_H / 2} mono size={17} weight={lit ? 600 : undefined}>
                  {column.name}
                </Label>
                <Label x={330} y={top + ROW_H / 2} mono size={16} fill={MUTED} weight={lit ? 600 : undefined}>
                  {column.type}
                </Label>
              </g>
            );
          })}
          <SketchLine seedKey="p42/table/split" x1={206} y1={40} x2={206} y2={ROW_TOP + COLUMNS.length * ROW_H} stroke={INK} strokeWidth={1} />
          <Label x={230} y={278} size={15} fill={MUTED}>
            สร้างโดย initialize
          </Label>
        </>
      )}
    </Frame>
  );
}

/** Postgres knows the `vector` type because of an extension; `initialize` asks for it before it creates the table. */
export function PgExtension() {
  const primary = roleColour('primary');
  const accent = roleColour('accent');
  return (
    <Frame name="pg-extension" width={460} height={240} labels="Postgres ที่มี extension ชื่อ vector อยู่ข้างใน และบรรทัด CREATE EXTENSION IF NOT EXISTS vector">
      <Label x={200} y={24} size={17} mono>
        Postgres
      </Label>
      <SketchRect seedKey="p42/ext/pg" x={60} y={42} w={280} h={140} rounded stroke={primary} strokeWidth={1.8} />
      <SketchRect seedKey="p42/ext/vector" x={95} y={80} w={210} h={72} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
      <Label x={200} y={100} size={19} mono weight={600}>
        vector
      </Label>
      <Label x={200} y={132} size={16}>
        extension
      </Label>
      <SketchArrow seedKey="p42/ext/arrow" x1={230} y1={196} x2={230} y2={158} stroke={MUTED} strokeWidth={1.6} head={9} />
      <Label x={230} y={216} size={16} mono fill={MUTED}>
        CREATE EXTENSION IF NOT EXISTS vector;
      </Label>
    </Frame>
  );
}

const CONFIG_ROWS = [
  { key: 'tableName', note: 'ชื่อตาราง' },
  { key: 'columns', note: 'ชื่อสี่คอลัมน์' },
  { key: 'dimensions', note: 'ขนาดเวกเตอร์' },
];

/**
 * Which part of the store config names what: `tableName` the table, `columns` the four columns, `dimensions` the
 * width of the vector column. `highlight` lights the naming pair or the size pair.
 */
export function ConfigToTable({ highlight }: { highlight?: 'names' | 'size' }) {
  const accent = roleColour('accent');
  const namesLit = highlight === 'names';
  const sizeLit = highlight === 'size';
  const grid = { x: 222, w: 226 };
  const boxTop = [20, 110, 200];
  return (
    <Frame name={`config-to-table-${highlight ?? 'plain'}`} width={460} height={300} labels="tableName ตั้งชื่อตาราง columns ตั้งชื่อสี่คอลัมน์ dimensions ตั้งขนาดของคอลัมน์เวกเตอร์">
      <SketchRect seedKey="p42/cfg/head" x={grid.x} y={20} w={grid.w} h={36} stroke={namesLit ? accent : INK} strokeWidth={namesLit ? 2.4 : 1.4} fill={namesLit ? accent : undefined} />
      <Label x={grid.x + grid.w / 2} y={38} size={15}>
        ตาราง
      </Label>
      {COLUMNS.map((column, index) => {
        const top = 56 + index * 40;
        const lit = sizeLit && column.name === 'embedding';
        return (
          <g key={column.name}>
            <SketchRect
              seedKey={`p42/cfg/row/${column.name}`}
              x={grid.x}
              y={top}
              w={grid.w}
              h={40}
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.4 : 1.4}
              fill={lit ? accent : undefined}
            />
            <Label x={grid.x + grid.w / 2} y={top + 20} size={16} mono>
              {column.name}
            </Label>
          </g>
        );
      })}

      {CONFIG_ROWS.map((row, index) => {
        const top = boxTop[index];
        const lit = (namesLit && index < 2) || (sizeLit && index === 2);
        return (
          <g key={row.key}>
            <SketchRect seedKey={`p42/cfg/box/${row.key}`} x={10} y={top} w={160} h={46} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.4 : 1.4} fill={lit ? accent : undefined} />
            <Label x={90} y={top + 23} size={16} mono weight={lit ? 600 : undefined}>
              {row.key}
            </Label>
            <Label x={90} y={top + 62} size={14} fill={MUTED}>
              {row.note}
            </Label>
          </g>
        );
      })}

      <SketchArrow seedKey="p42/cfg/arrow/table" x1={172} y1={43} x2={218} y2={38} stroke={namesLit ? accent : MUTED} strokeWidth={namesLit ? 2.2 : 1.4} head={8} />
      <SketchLine seedKey="p42/cfg/brace" x1={212} y1={56} x2={212} y2={216} stroke={namesLit ? accent : MUTED} strokeWidth={namesLit ? 2 : 1.2} />
      <SketchLine seedKey="p42/cfg/brace/top" x1={212} y1={56} x2={220} y2={56} stroke={namesLit ? accent : MUTED} strokeWidth={namesLit ? 2 : 1.2} />
      <SketchLine seedKey="p42/cfg/brace/bottom" x1={212} y1={216} x2={220} y2={216} stroke={namesLit ? accent : MUTED} strokeWidth={namesLit ? 2 : 1.2} />
      <SketchArrow seedKey="p42/cfg/arrow/columns" x1={172} y1={133} x2={208} y2={136} stroke={namesLit ? accent : MUTED} strokeWidth={namesLit ? 2.2 : 1.4} head={8} />
      <SketchArrow seedKey="p42/cfg/arrow/size" x1={172} y1={223} x2={218} y2={196} stroke={sizeLit ? accent : MUTED} strokeWidth={sizeLit ? 2.2 : 1.4} head={8} />
    </Frame>
  );
}

/**
 * The vector column has a fixed width; the embedding model returns a fixed number of numbers. `state="wrong"` is the
 * mismatch: a vector of another length cannot go into the column.
 */
export function VectorSize({ state = 'match' }: { state?: 'match' | 'wrong' }) {
  const success = roleColour('success');
  const danger = roleColour('danger');
  const wrong = state === 'wrong';
  const mark = wrong ? danger : success;
  return (
    <Frame name={`vector-size-${state}`} width={460} height={170} labels={wrong ? 'เวกเตอร์ 1536 ตัวเลขไม่พอดีกับคอลัมน์ vector 768' : 'เวกเตอร์ 768 ตัวเลขพอดีกับคอลัมน์ vector 768'}>
      <SketchRect seedKey="p42/size/model" x={10} y={54} w={130} h={60} rounded stroke={INK} strokeWidth={1.4} />
      <Label x={75} y={72} size={16}>
        โมเดล
      </Label>
      <Label x={75} y={100} size={15} mono>
        embedding
      </Label>

      <SketchArrow seedKey="p42/size/arrow/a" x1={142} y1={84} x2={162} y2={84} stroke={MUTED} strokeWidth={1.4} head={8} />
      <SketchRect seedKey="p42/size/bar" x={166} y={48} w={110} h={72} stroke={mark} strokeWidth={2} />
      <Label x={221} y={66} size={22} mono fill={mark} weight={600}>
        {wrong ? '1536' : '768'}
      </Label>
      <Label x={221} y={102} size={15} fill={MUTED}>
        ตัวเลข
      </Label>

      <SketchArrow seedKey="p42/size/arrow/b" x1={278} y1={84} x2={302} y2={84} stroke={MUTED} strokeWidth={1.4} head={8} />
      <SketchRect seedKey="p42/size/column" x={306} y={54} w={144} h={60} rounded stroke={wrong ? danger : INK} strokeWidth={wrong ? 2.2 : 1.4} />
      <Label x={378} y={72} size={15} mono>
        vector(768)
      </Label>
      <Label x={378} y={100} size={15}>
        คอลัมน์
      </Label>

      <Label x={378} y={28} size={22} fill={mark} weight={600}>
        {wrong ? '✗' : '✓'}
      </Label>
      <Label x={230} y={148} size={15} fill={MUTED}>
        {wrong ? 'ขนาดไม่ตรงกัน' : 'ขนาดตรงกัน'}
      </Label>
    </Frame>
  );
}

/**
 * The beginner's connection string points at another Postgres — the machine's own on 5432, not the course container on
 * 5439 — so the table is created in a database they are not looking at.
 */
export function WrongDatabase() {
  const danger = roleColour('danger');
  const success = roleColour('success');
  return (
    <Frame name="wrong-database" width={460} height={240} labels="โปรแกรมต่อเข้าฐานข้อมูล Postgres พอร์ต 5432 อีกตัวหนึ่ง แทนที่จะเป็น container ของคอร์สพอร์ต 5439">
      <SketchRect seedKey="p42/db/app" x={10} y={88} w={160} h={64} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={90} y={120} size={15}>
        โปรแกรมของเรา
      </Label>

      <SketchRect seedKey="p42/db/wrong" x={270} y={14} w={178} h={74} rounded stroke={danger} strokeWidth={2.2} fill={danger} />
      <Label x={359} y={38} size={15} mono fill={danger} weight={600}>
        Postgres 5432
      </Label>
      <Label x={359} y={66} size={15} fill={danger}>
        อีกฐานข้อมูล
      </Label>

      <SketchRect seedKey="p42/db/right" x={270} y={150} w={178} h={74} rounded stroke={success} strokeWidth={2} />
      <Label x={359} y={174} size={15} mono fill={success} weight={600}>
        container 5439
      </Label>
      <Label x={359} y={202} size={15} fill={success}>
        ของคอร์ส
      </Label>

      <SketchArrow seedKey="p42/db/arrow/wrong" x1={172} y1={110} x2={264} y2={52} stroke={danger} strokeWidth={2.2} head={10} />
      <SketchArrow seedKey="p42/db/arrow/right" x1={172} y1={130} x2={264} y2={188} stroke={success} strokeWidth={1.6} dashed head={9} />
    </Frame>
  );
}
