// Drawings of Part 25: the asked-then-answered sequence, the tool the model cannot run, the AIMessage with its
// `content` and `tool_calls`, and the crash of reading a call that is not there.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchLine, SketchPath, SketchRect } from '../components';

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
 * The topic's picture: our question at the top, the model with the `add` card attached, and the reply that asks to
 * call it — with nothing run yet under it. `highlight` lights one stage: `ask`, `tools` (the card going with the
 * request) or `reply`.
 */
export function AskFlow({ highlight }: { highlight?: 'ask' | 'tools' | 'reply' }) {
  const accent = roleColour('accent');
  const lit = (stage: 'ask' | 'tools' | 'reply') => highlight === stage;
  const stroke = (stage: 'ask' | 'tools' | 'reply') => (lit(stage) ? accent : INK);
  const width = (stage: 'ask' | 'tools' | 'reply') => (lit(stage) ? 2.8 : 1.6);
  return (
    <Frame name="ask-flow" width={460} height={330} labels="ถามโมเดลว่า 12 บวก 30 ได้เท่าไร พร้อมการ์ดเครื่องมือ add โมเดลตอบกลับมาเป็น tool_calls ที่ขอเรียก add ด้วย 12 กับ 30 และยังไม่มีอะไรถูกรัน">
      <SketchRect seedKey="p25/flow/ask" x={8} y={8} w={292} h={66} rounded stroke={stroke('ask')} strokeWidth={width('ask')} fill={lit('ask') ? accent : undefined} />
      <Label x={154} y={26}>คุณ</Label>
      <Label x={154} y={56} mono>&quot;12 บวก 30 ได้เท่าไร&quot;</Label>

      <SketchArrow seedKey="p25/flow/arrow-a" x1={70} y1={78} x2={70} y2={104} stroke={stroke('tools')} strokeWidth={width('tools')} />
      <Label x={86} y={91} anchor="start" size={15} fill={lit('tools') ? accent : MUTED} weight={lit('tools') ? 600 : undefined}>
        ส่งการ์ด add ไปด้วย
      </Label>

      <SketchRect seedKey="p25/flow/model" x={8} y={108} w={292} h={66} rounded stroke={INK} />
      <Label x={154} y={126}>โมเดล</Label>
      <Label x={154} y={156} size={15}>เห็นว่ามี add ให้เรียก</Label>

      <SketchLine seedKey="p25/flow/card-link" x1={302} y1={141} x2={318} y2={141} stroke={stroke('tools')} strokeWidth={width('tools')} />
      <SketchRect seedKey="p25/flow/card" x={320} y={108} w={132} h={66} rounded stroke={stroke('tools')} strokeWidth={width('tools')} fill={lit('tools') ? accent : undefined} />
      <Label x={386} y={126} mono>add</Label>
      <Label x={386} y={152} size={15}>บวกเลข</Label>

      <SketchArrow seedKey="p25/flow/arrow-b" x1={70} y1={178} x2={70} y2={204} stroke={stroke('reply')} strokeWidth={width('reply')} />
      <Label x={86} y={191} anchor="start" size={15}>ตอบกลับมา</Label>

      <SketchRect seedKey="p25/flow/reply" x={8} y={208} w={292} h={66} rounded stroke={stroke('reply')} strokeWidth={width('reply')} fill={lit('reply') ? accent : undefined} />
      <Label x={154} y={226} mono>tool_calls</Label>
      <Label x={154} y={252} mono size={15}>add {'{ a: 12, b: 30 }'}</Label>

      <Label x={8} y={300} anchor="start" fill={MUTED}>ยังไม่มีอะไรถูกรัน</Label>
    </Frame>
  );
}

/**
 * The model can ask, not run: the `add` tool is our code, on the other side of a locked path. The 42 no one has
 * worked out yet sits under it.
 */
export function LockedTool() {
  const danger = roleColour('danger');
  return (
    <Frame name="locked-tool" width={460} height={260} labels="โมเดลไม่มีโค้ดของเรา ทางไปยังเครื่องมือ add จึงถูกกั้นด้วยแม่กุญแจ รันไม่ได้ และ 42 ยังไม่มี">
      <SketchRect seedKey="p25/lock/model" x={8} y={40} w={190} h={160} rounded stroke={INK} />
      <Label x={103} y={92} size={18}>โมเดล</Label>
      <Label x={103} y={140}>ไม่มีโค้ดของเรา</Label>

      <SketchRect seedKey="p25/lock/tool" x={262} y={40} w={190} h={160} rounded stroke={INK} />
      <Label x={357} y={92} size={18} mono>add</Label>
      <Label x={357} y={140}>โค้ดของเรา</Label>

      <SketchLine seedKey="p25/lock/left" x1={200} y1={116} x2={210} y2={116} stroke={MUTED} dashed />
      <SketchLine seedKey="p25/lock/right" x1={250} y1={116} x2={260} y2={116} stroke={MUTED} dashed />
      <SketchRect seedKey="p25/lock/body" x={212} y={100} w={36} h={32} rounded stroke={danger} strokeWidth={2.4} fill={danger} />
      <SketchPath seedKey="p25/lock/shackle" d="M218,100 L218,86 A12,12 0 0 1 242,86 L242,100" stroke={danger} strokeWidth={2.4} />

      <Label x={103} y={226} fill={MUTED}>ขอได้เท่านั้น</Label>
      <Label x={230} y={226} fill={danger} weight={600}>รันไม่ได้</Label>
      <Label x={357} y={226} fill={danger}>42 ยังไม่มี</Label>
    </Frame>
  );
}

/**
 * The AIMessage the model sends back: `content` first, `tool_calls` under it. `highlight="tool_calls"` lights the
 * requests, `"content"` the field that is empty, `"empty"` the same field in the warning colour (the mistake of
 * reading it and finding nothing). `mode="plain"` is the answer with no tool call at all.
 */
export function ReplyCard({ highlight, mode = 'call' }: { highlight?: 'tool_calls' | 'content' | 'empty'; mode?: 'call' | 'plain' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const call = mode === 'call';
  const contentLit = highlight === 'content' || highlight === 'empty';
  const contentStroke = highlight === 'empty' ? danger : contentLit ? accent : INK;
  const callsLit = highlight === 'tool_calls';
  const height = call ? 330 : 232;
  return (
    <Frame
      name={`reply-card-${mode}`}
      width={460}
      height={height}
      labels={
        call
          ? 'ข้อความ AIMessage ที่มีช่อง content ว่าง และ tool_calls ที่มีคำขอหนึ่งอันชื่อ add กับ args a 12 b 30'
          : 'ข้อความ AIMessage ที่ไม่มีคำขอ: tool_calls เป็น array ว่าง และ content มีคำตอบ'
      }
    >
      <SketchRect seedKey="p25/card/body" x={8} y={8} w={444} h={call ? 314 : 216} rounded stroke={INK} />
      <Label x={24} y={34} anchor="start" mono fill={MUTED}>AIMessage</Label>

      <SketchRect seedKey="p25/card/content" x={20} y={48} w={420} h={58} rounded stroke={contentStroke} strokeWidth={contentLit ? 2.6 : 1.6} fill={contentLit ? contentStroke : undefined} />
      <Label x={34} y={77} anchor="start" mono>content</Label>
      <Label x={150} y={77} anchor="start" mono>{call ? '""' : '"กรุงเทพมหานคร"'}</Label>

      {call ? (
        <>
          <SketchRect seedKey="p25/card/calls" x={20} y={118} w={420} h={146} rounded stroke={callsLit ? accent : INK} strokeWidth={callsLit ? 2.6 : 1.6} fill={callsLit ? accent : undefined} />
          <Label x={34} y={147} anchor="start" mono>tool_calls</Label>
          <SketchRect seedKey="p25/card/call-1" x={36} y={162} w={388} h={90} rounded stroke={callsLit ? accent : INK} strokeWidth={callsLit ? 2.4 : 1.6} fill={callsLit ? accent : undefined} />
          <Label x={52} y={188} anchor="start" mono>name</Label>
          <Label x={150} y={188} anchor="start" mono>&quot;add&quot;</Label>
          <Label x={52} y={222} anchor="start" mono>args</Label>
          <Label x={150} y={222} anchor="start" mono>{'{ a: 12, b: 30 }'}</Label>
          <Label x={34} y={286} anchor="start" size={15} fill={MUTED}>array — ขอหลายอันได้</Label>
        </>
      ) : (
        <>
          <SketchRect seedKey="p25/card/no-calls" x={20} y={118} w={420} h={58} rounded stroke={INK} />
          <Label x={34} y={147} anchor="start" mono>tool_calls</Label>
          <Label x={150} y={147} anchor="start" mono>[]</Label>
          <Label x={34} y={202} anchor="start" size={15} fill={MUTED}>โมเดลไม่ได้ขอ</Label>
        </>
      )}
    </Frame>
  );
}

/** The mistake: `tool_calls` is empty, so the first request is `undefined` and `.name` on it throws. */
export function NoCall() {
  const danger = roleColour('danger');
  return (
    <Frame name="no-call" width={460} height={280} labels="tool_calls เป็น array ว่าง คำขอแรกจึงเป็น undefined และการอ่าน name จากมันพังด้วย TypeError">
      <SketchRect seedKey="p25/nocall/calls" x={8} y={24} w={200} h={100} rounded stroke={INK} />
      <Label x={108} y={58} mono>tool_calls</Label>
      <Label x={108} y={94} mono>[]</Label>

      <SketchArrow seedKey="p25/nocall/arrow-a" x1={216} y1={74} x2={250} y2={74} stroke={INK} />

      <SketchRect seedKey="p25/nocall/first" x={254} y={24} w={198} h={100} rounded stroke={danger} strokeWidth={2.4} fill={danger} />
      <Label x={353} y={58} mono>[0]</Label>
      <Label x={353} y={94} mono fill={danger}>undefined</Label>

      <SketchArrow seedKey="p25/nocall/arrow-b" x1={353} y1={128} x2={353} y2={160} stroke={danger} />

      <SketchRect seedKey="p25/nocall/error" x={254} y={164} w={198} h={100} rounded stroke={danger} strokeWidth={2.4} />
      <Label x={353} y={198} mono fill={danger} size={17}>TypeError</Label>
      <Label x={353} y={238} size={15} fill={danger}>อ่าน name ไม่ได้</Label>
      <Label x={240} y={214} anchor="end" size={15} fill={MUTED}>โค้ดอ่านคำขอแรก</Label>
    </Frame>
  );
}
