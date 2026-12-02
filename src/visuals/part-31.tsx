// Drawings of Part 31: the agent over its two possible stores (`SaverBoxes`), the four tables `setup()` creates
// (`SaverTables`, with the state where they are missing), a restart that keeps the thread (`RestartRun`), the open
// connections a forgotten `end()` leaves behind (`PoolPipes`), and the history that grows while every call sends all
// of it (`CostFlow`).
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
 * The agent and the two things that can keep its conversation: `MemorySaver` in the process's RAM (gone when the
 * process ends) and `PostgresSaver` in tables of Postgres (still there for the next process). `highlight` lights the
 * store a slide is about.
 */
export function SaverBoxes({ highlight }: { highlight?: 'ram' | 'pg' }) {
  const accent = roleColour('accent');
  const ramLit = highlight === 'ram';
  const pgLit = highlight === 'pg';
  const stores = [
    {
      key: 'ram' as const,
      x: 8,
      seed: 'p31/savers/ram',
      name: 'MemorySaver',
      lines: ['RAM ในโปรเซส', 'หายเมื่อโปรเซสจบ'],
      stroke: ramLit ? accent : MUTED,
      width: ramLit ? 2.8 : 1.6,
      fill: ramLit ? accent : undefined,
      nameFill: ramLit ? INK : MUTED,
    },
    {
      key: 'pg' as const,
      x: 242,
      seed: 'p31/savers/pg',
      name: 'PostgresSaver',
      lines: ['ตารางใน Postgres', 'อยู่ข้ามโปรเซส'],
      stroke: pgLit ? accent : roleColour('primary'),
      width: pgLit ? 2.8 : 1.6,
      fill: pgLit ? accent : undefined,
      nameFill: INK,
    },
  ];
  return (
    <Frame name={`saver-boxes-${highlight ?? 'both'}`} width={460} height={272} labels="agent ตัวเดียวมีที่เก็บความจำได้สองแบบ: MemorySaver เก็บใน RAM ของโปรเซสซึ่งหายเมื่อโปรเซสจบ และ PostgresSaver เก็บในตารางของ Postgres ซึ่งอยู่ต่อ">
      <SketchRect seedKey="p31/savers/agent" x={150} y={8} w={160} h={52} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={230} y={34} size={18} weight={600}>
        agent
      </Label>
      <SketchArrow seedKey="p31/savers/left" x1={196} y1={61} x2={112} y2={100} head={10} stroke={ramLit ? accent : MUTED} strokeWidth={ramLit ? 2.2 : 1.5} />
      <SketchArrow seedKey="p31/savers/right" x1={264} y1={61} x2={348} y2={100} head={10} stroke={pgLit ? accent : roleColour('primary')} strokeWidth={pgLit ? 2.2 : 1.6} />
      {stores.map((store) => (
        <g key={store.key}>
          <SketchRect seedKey={store.seed} x={store.x} y={104} w={210} h={140} rounded stroke={store.stroke} strokeWidth={store.width} fill={store.fill} />
          <Label x={store.x + 105} y={134} mono weight={600} fill={store.nameFill}>
            {store.name}
          </Label>
          <Label x={store.x + 105} y={160} fill={store.nameFill}>
            {store.lines[0]}
          </Label>
          <Label x={store.x + 105} y={186} fill={store.nameFill}>
            {store.lines[1]}
          </Label>
        </g>
      ))}
    </Frame>
  );
}

const TABLES = ['checkpoints', 'checkpoint_blobs', 'checkpoint_writes', 'checkpoint_migrations'];

/**
 * The four tables `setup()` creates in the schema (default `public`). `state="missing"` is the mistake: the saver was
 * used before `setup()`, so the tables are not there yet.
 */
export function SaverTables({ state = 'ready' }: { state?: 'ready' | 'missing' }) {
  const danger = roleColour('danger');
  const primary = roleColour('primary');
  const missing = state === 'missing';
  return (
    <Frame
      name={`saver-tables-${state}`}
      width={460}
      height={330}
      labels={missing ? 'ฐานข้อมูล Postgres ที่ยังไม่มีตารางของ saver เพราะยังไม่เรียก setup()' : 'ตารางสี่ตัวที่ setup() สร้างใน schema public: checkpoints, checkpoint_blobs, checkpoint_writes, checkpoint_migrations'}
    >
      <SketchRect seedKey="p31/tables/frame" x={8} y={8} w={444} h={316} rounded dashed={missing} stroke={missing ? danger : primary} strokeWidth={missing ? 2.2 : 1.8} />
      <Label x={230} y={34} mono={!missing} fill={missing ? danger : INK} weight={600}>
        {missing ? 'ยังไม่มีตาราง' : 'Postgres · schema public'}
      </Label>
      {TABLES.map((name, index) => (
        <g key={name}>
          <SketchRect
            seedKey={`p31/tables/${name}`}
            x={26}
            y={60 + index * 52}
            w={408}
            h={46}
            rounded
            dashed={missing}
            stroke={missing ? MUTED : INK}
            strokeWidth={missing ? 1.2 : 1.4}
          />
          <Label x={44} y={83 + index * 52} anchor="start" mono fill={missing ? MUTED : INK}>
            {name}
          </Label>
        </g>
      ))}
    </Frame>
  );
}

/**
 * A restart: process 1 writes the thread's messages into its row, ends, and process 2 — a new saver, the same
 * `thread_id` — reads that row and answers. `highlight="row"` lights the row both processes share.
 */
export function RestartRun({ highlight }: { highlight?: 'row' }) {
  const success = roleColour('success');
  const primary = roleColour('primary');
  const accent = roleColour('accent');
  const rowLit = highlight === 'row';
  return (
    <Frame name={`restart-run-${highlight ?? 'plain'}`} width={460} height={262} labels="โปรเซสแรกเขียนข้อความลงแถวของ thread pg-demo แล้วจบ โปรเซสที่สองซึ่งสร้าง saver ใหม่ยังอ่านแถวเดิมและตอบชื่อได้">
      <SketchRect seedKey="p31/restart/p1" x={6} y={4} w={194} h={68} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={103} y={26} size={17} weight={600}>
        โปรเซส 1
      </Label>
      <Label x={103} y={52} mono fill={MUTED}>
        saverA
      </Label>
      <Label x={6} y={92} anchor="start" fill={success} weight={600}>
        รับทราบค่ะ คุณมะลิ
      </Label>

      <SketchRect seedKey="p31/restart/pg" x={270} y={4} w={184} h={240} rounded stroke={primary} strokeWidth={1.8} />
      <Label x={362} y={26} fill={INK} weight={600}>
        Postgres
      </Label>
      <SketchRect seedKey="p31/restart/row" x={282} y={48} w={160} h={56} rounded stroke={rowLit ? accent : INK} strokeWidth={rowLit ? 2.8 : 1.4} fill={rowLit ? accent : undefined} />
      <Label x={362} y={66} fill={MUTED}>
        thread
      </Label>
      <Label x={362} y={92} mono size={18} weight={600}>
        pg-demo
      </Label>
      <Label x={362} y={134} fill={MUTED}>
        ข้อความของ thread
      </Label>

      <SketchArrow seedKey="p31/restart/write" x1={200} y1={38} x2={264} y2={38} head={9} stroke={MUTED} strokeWidth={1.5} />
      <Label x={232} y={18} fill={MUTED}>
        เขียน
      </Label>
      <SketchArrow seedKey="p31/restart/read" x1={270} y1={190} x2={206} y2={190} head={9} stroke={MUTED} strokeWidth={1.5} />
      <Label x={238} y={170} fill={MUTED}>
        อ่าน
      </Label>

      <SketchRect seedKey="p31/restart/p2" x={6} y={156} w={194} h={68} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={103} y={178} size={17} weight={600}>
        โปรเซส 2
      </Label>
      <Label x={103} y={204} mono fill={MUTED}>
        saverB
      </Label>
      <Label x={6} y={244} anchor="start" fill={success} weight={600}>
        คุณชื่อมะลิค่ะ
      </Label>
    </Frame>
  );
}

/**
 * The pool between the process and Postgres. `state="open"` is the mistake of a missing `end()`: the connections are
 * still there, so the process does not end. `"closed"` is after `end()`.
 */
export function PoolPipes({ state = 'open' }: { state?: 'open' | 'closed' }) {
  const danger = roleColour('danger');
  const success = roleColour('success');
  const open = state === 'open';
  const stroke = open ? danger : success;
  const rows = [100, 150, 200];
  return (
    <Frame
      name={`pool-pipes-${state}`}
      width={460}
      height={300}
      labels={open ? 'connection สามเส้นจากโปรเซสไป Postgres ยังเปิดค้างอยู่เพราะไม่เรียก end() โปรเซสจึงไม่จบ' : 'หลังเรียก end() connection ทั้งหมดถูกปิด โปรเซสจึงจบได้'}
    >
      <SketchRect seedKey="p31/pool/pg" x={8} y={60} w={140} h={180} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={78} y={150} weight={600}>
        Postgres
      </Label>
      <SketchRect seedKey="p31/pool/process" x={312} y={60} w={140} h={180} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={382} y={150} size={17} weight={600}>
        โปรเซส
      </Label>
      <Label x={230} y={76} mono fill={MUTED}>
        connection
      </Label>
      {rows.map((y) =>
        open ? (
          <SketchLine key={y} seedKey={`p31/pool/pipe/${y}`} x1={148} y1={y} x2={312} y2={y} stroke={stroke} strokeWidth={2.4} />
        ) : (
          <g key={y}>
            <SketchLine seedKey={`p31/pool/pipe-a/${y}`} x1={148} y1={y} x2={212} y2={y} stroke={stroke} strokeWidth={2.4} />
            <SketchLine seedKey={`p31/pool/pipe-b/${y}`} x1={248} y1={y} x2={312} y2={y} stroke={stroke} strokeWidth={2.4} />
          </g>
        ),
      )}
      <Label x={230} y={268} fill={open ? danger : success} weight={600}>
        {open ? 'ยังเปิดค้าง' : 'ปิดแล้ว'}
      </Label>
    </Frame>
  );
}

/** Every call sends the whole thread: the history in Postgres grows, and all of it goes to the model each time. */
export function CostFlow() {
  const primary = roleColour('primary');
  const danger = roleColour('danger');
  const bars = [180, 280, 380];
  return (
    <Frame name="cost-flow" width={460} height={290} labels="ประวัติของ thread ใน Postgres ยาวขึ้นทุกเทิร์น และทุกครั้งที่เรียก โมเดลได้รับข้อความทั้งหมดของ thread นั้น">
      <SketchRect seedKey="p31/cost/model" x={130} y={8} w={200} h={56} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={230} y={36} size={17} weight={600}>
        โมเดล
      </Label>
      <SketchArrow seedKey="p31/cost/up" x1={230} y1={116} x2={230} y2={70} head={9} stroke={danger} strokeWidth={1.8} />
      <Label x={242} y={94} anchor="start" fill={danger} weight={600}>
        ส่งทั้งก้อน
      </Label>
      <SketchRect seedKey="p31/cost/db" x={20} y={120} w={420} h={124} rounded stroke={primary} strokeWidth={1.8} />
      <Label x={230} y={142} fill={INK} weight={600}>
        ประวัติทั้ง thread ใน Postgres
      </Label>
      {bars.map((w, index) => (
        <SketchRect key={w} seedKey={`p31/cost/bar/${index}`} x={36} y={158 + index * 24} w={w} h={16} rounded stroke={primary} strokeWidth={1} fill={primary} fillOpacity={0.28} />
      ))}
      <Label x={230} y={268} fill={danger} weight={600}>
        ยาวขึ้นทุกเทิร์น
      </Label>
    </Frame>
  );
}
