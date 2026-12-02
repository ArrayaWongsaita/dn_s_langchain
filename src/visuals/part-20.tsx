// Drawings of Part 20: the answer arriving all at once or in pieces along the time axis, the shape of one chunk,
// the `for await` loop as a conveyor belt that takes one card at a time, and the two watchouts — a loop that needs
// `async` and an awaited stream, and an empty card that is not an error. Plus the real chunk count of the run.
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
 * The Part's one picture: the same question on two rows over one time axis. `invoke` waits and then hands back the whole
 * answer; `stream` hands back small pieces while the model is still writing. `highlight` lights the stream row or the
 * first piece, which is the chunk.
 */
export function Timeline({ highlight }: { highlight?: 'stream' | 'chunk' }) {
  const primary = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const streamLit = highlight === 'stream';
  const chunkLit = highlight === 'chunk';
  const pieces = [96, 146, 196, 246, 296, 346];
  return (
    <Frame name="timeline" width={460} height={246} labels="สองแถวบนแกนเวลา: invoke รอแล้วได้ข้อความทั้งก้อน, stream ได้ชิ้นเล็กๆ เรียงมาทีละใบระหว่างที่โมเดลยังเขียน">
      <Label x={12} y={44} anchor="start" size={16} mono weight={600}>
        invoke
      </Label>
      <SketchRect seedKey="p20/timeline/wait" x={96} y={20} w={240} h={48} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={216} y={44} size={16} fill={MUTED}>
        รอ
      </Label>
      <SketchRect seedKey="p20/timeline/whole" x={344} y={20} w={104} h={48} rounded stroke={success} strokeWidth={2.2} fill={success} />
      <Label x={396} y={44} size={14} fill={success} weight={600}>
        ทั้งก้อน
      </Label>

      <Label x={12} y={146} anchor="start" size={16} mono weight={600} fill={streamLit ? accent : INK}>
        stream
      </Label>
      {pieces.map((x, index) => {
        const first = index === 0;
        const lit = chunkLit && first;
        return (
          <SketchRect
            key={x}
            seedKey={`p20/timeline/piece-${index}`}
            x={x}
            y={122}
            w={40}
            h={48}
            rounded
            stroke={lit ? accent : primary}
            strokeWidth={lit || streamLit ? 2.8 : 1.8}
            fill={lit ? accent : primary}
          />
        );
      })}
      {chunkLit ? (
        <>
          <SketchLine seedKey="p20/timeline/tick" x1={116} y1={110} x2={116} y2={122} stroke={accent} strokeWidth={1.8} />
          <Label x={116} y={100} size={15} fill={accent} weight={600} mono>
            chunk
          </Label>
        </>
      ) : null}

      <SketchArrow seedKey="p20/timeline/time" x1={96} y1={206} x2={444} y2={206} stroke={MUTED} strokeWidth={1.6} />
      <Label x={271} y={226} size={15} fill={MUTED}>
        เวลา
      </Label>
    </Frame>
  );
}

/** One chunk's shape: an AIMessageChunk whose `content` is a very short piece of the answer. */
export function ChunkShape() {
  const accent = roleColour('accent');
  return (
    <Frame name="chunk-shape" width={460} height={216} labels="การ์ด AIMessageChunk หนึ่งใบ มี content เป็นข้อความสั้นๆ และ response_metadata">
      <SketchRect seedKey="p20/chunk/card" x={32} y={16} w={396} h={168} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={230} y={44} size={16} mono weight={600}>
        AIMessageChunk
      </Label>
      <SketchLine seedKey="p20/chunk/rule" x1={48} y1={62} x2={412} y2={62} stroke={MUTED} strokeWidth={1.4} />
      <SketchRect seedKey="p20/chunk/field" x={48} y={80} w={364} h={46} rounded stroke={accent} strokeWidth={1.6} fill={accent} />
      <Label x={64} y={103} anchor="start" size={15} mono>
        content
      </Label>
      <Label x={156} y={103} anchor="start" size={15} mono weight={600} fill={accent}>
        &quot;3, &quot;
      </Label>
      <Label x={64} y={152} anchor="start" size={14} mono fill={MUTED}>
        response_metadata
      </Label>
      <Label x={232} y={152} anchor="start" size={14} mono fill={MUTED}>
        {`{ … }`}
      </Label>
    </Frame>
  );
}

/**
 * `for await` as a conveyor belt: the stream brings cards one at a time, the loop takes one per pass and the belt returns
 * for the next. `highlight="empty"` draws one card with nothing on it, and the tick that says that is not an error.
 */
export function Conveyor({ highlight }: { highlight?: 'empty' }) {
  const primary = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const empty = highlight === 'empty';
  const cards = [32, 84, 136, 188, 240];
  return (
    <Frame name="conveyor" width={460} height={300} labels="สายพานส่งการ์ดมาทีละใบ ลูปหยิบเข้าช่อง chunk ทีละใบ แล้ววนกลับไปหยิบใบถัดไปจนจบ">
      <Label x={16} y={26} anchor="start" size={16} mono weight={600}>
        for await
      </Label>

      <SketchArrow seedKey="p20/belt/back" x1={74} y1={246} x2={74} y2={134} stroke={MUTED} strokeWidth={1.6} dashed />
      <SketchLine seedKey="p20/belt/return" x1={306} y1={246} x2={78} y2={246} stroke={MUTED} strokeWidth={1.6} dashed />
      <Label x={196} y={266} size={15} fill={MUTED}>
        วนซ้ำ
      </Label>

      <SketchRect seedKey="p20/belt/surface" x={16} y={54} w={352} h={52} rounded stroke={INK} strokeWidth={1.8} />
      <SketchEllipse seedKey="p20/belt/roller-1" cx={52} cy={110} w={36} h={36} stroke={INK} strokeWidth={1.6} />
      <SketchEllipse seedKey="p20/belt/roller-2" cx={332} cy={110} w={36} h={36} stroke={INK} strokeWidth={1.6} />
      {cards.map((x, index) => {
        const isBlank = empty && index === 2;
        return (
          <SketchRect
            key={x}
            seedKey={`p20/belt/card-${index}`}
            x={x}
            y={64}
            w={44}
            h={32}
            rounded
            stroke={isBlank ? MUTED : primary}
            strokeWidth={isBlank ? 1.6 : 2}
            fill={isBlank ? undefined : primary}
            dashed={isBlank}
          />
        );
      })}
      {empty ? (
        <>
          <Label x={158} y={44} size={15} fill={success} weight={600}>
            ว่าง
          </Label>
          <Label x={196} y={44} size={17} fill={success} weight={600}>
            ✓
          </Label>
        </>
      ) : null}

      <SketchArrow seedKey="p20/belt/pick" x1={350} y1={132} x2={350} y2={170} stroke={accent} strokeWidth={2} />
      <Label x={338} y={152} anchor="end" size={15} fill={MUTED}>
        ทีละใบ
      </Label>
      <SketchRect seedKey="p20/belt/slot" x={300} y={176} w={144} h={62} rounded stroke={accent} strokeWidth={2.4} />
      <Label x={372} y={207} size={16} mono weight={600} fill={accent}>
        chunk
      </Label>
    </Frame>
  );
}

/** Watchout 1: a loop that runs on a Promise cannot start. The wrong line above, the two right lines below. */
export function AwaitFirst() {
  const danger = roleColour('danger');
  const success = roleColour('success');
  return (
    <Frame name="await-first" width={460} height={300} labels="บน: for await บน model.stream ที่ไม่ได้ await ได้ Promise มา · ล่าง: await ก่อนในฟังก์ชัน async แล้ววนบน stream">
      <Label x={16} y={30} anchor="start" size={15} fill={danger} weight={600}>
        ✗ ไม่มี await
      </Label>
      <SketchRect seedKey="p20/await/wrong" x={16} y={44} w={428} h={88} rounded stroke={danger} strokeWidth={2} />
      <Label x={32} y={76} anchor="start" size={13} mono>
        for await (… of
      </Label>
      <Label x={158} y={76} anchor="start" size={13} mono fill={danger} weight={600}>
        model.stream(q))
      </Label>
      <Label x={32} y={108} anchor="start" size={14} fill={danger}>
        ได้ Promise มา
      </Label>

      <Label x={16} y={168} anchor="start" size={15} fill={success} weight={600}>
        ✓ await ก่อน
      </Label>
      <SketchRect seedKey="p20/await/right" x={16} y={182} w={428} h={102} rounded stroke={success} strokeWidth={2} />
      <Label x={32} y={208} anchor="start" size={13} mono fill={MUTED}>
        async function f() {'{'}
      </Label>
      <Label x={32} y={236} anchor="start" size={13} mono>
        const stream ={' '}
      </Label>
      <Label x={156} y={236} anchor="start" size={13} mono fill={success} weight={600}>
        await
      </Label>
      <Label x={204} y={236} anchor="start" size={13} mono>
        model.stream(q);
      </Label>
      <Label x={32} y={264} anchor="start" size={13} mono>
        for await (const chunk of stream) {'{…}'}
      </Label>
    </Frame>
  );
}

/** The real run: five numbers came back as sixteen chunks, so a chunk is not a word. */
export function Count16() {
  const primary = roleColour('primary');
  const accent = roleColour('accent');
  const numbers = ['1', '2', '3', '4', '5'];
  return (
    <Frame name="count-16" width={460} height={160} labels="แถวบน: คำตอบห้าตัวเลขในห้ากล่อง · แถวล่าง: สิบหกกล่องเล็กคือสิบหก chunk ที่อ่านได้">
      <Label x={16} y={34} anchor="start" size={16}>
        คำตอบ
      </Label>
      {numbers.map((n, index) => (
        <SketchRect key={n} seedKey={`p20/count/word-${index}`} x={112 + index * 60} y={12} w={52} h={44} rounded stroke={primary} strokeWidth={1.8} />
      ))}
      {numbers.map((n, index) => (
        <Label key={n} x={138 + index * 60} y={34} size={16} fill={primary} weight={600}>
          {n}
        </Label>
      ))}
      <Label x={428} y={34} size={18} fill={MUTED} weight={600}>
        5
      </Label>

      <Label x={16} y={111} anchor="start" size={16} mono>
        chunk
      </Label>
      {Array.from({ length: 16 }, (_, index) => (
        <SketchRect key={index} seedKey={`p20/count/chunk-${index}`} x={112 + index * 18} y={96} w={16} h={30} rounded stroke={accent} strokeWidth={1.6} />
      ))}
      <Label x={428} y={111} size={18} fill={accent} weight={600}>
        16
      </Label>
    </Frame>
  );
}
