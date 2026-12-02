// Drawings of Part 40: the long text cut into cards, the ladder of break points, what a chunk size costs on each side,
// Thai text with no spaces, what the two split methods return, characters against tokens, and the embedding input limit.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchRect } from '../components';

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

/** Widths of the four cards, in proportion to the chunk lengths the run really printed: 187, 193, 181 and 55. */
const CARD_WIDTHS = [121, 126, 118, 40];

/**
 * The Part's one picture: one long strip of text, cut into four cards of unequal width.
 * `highlight` lights the strip before the cut or the cards after it.
 */
export function SongCutIntoCards({ highlight }: { highlight?: 'strip' | 'cards' }) {
  const accent = roleColour('accent');
  const litStrip = highlight === 'strip';
  const litCards = highlight === 'cards';
  let x = 12;
  return (
    <Frame name="song-cards" width={460} height={260} labels="ข้อความยาว 619 ตัวอักษร ตัดเป็น 4 ชิ้น">
      <SketchRect
        seedKey="p40/cards/strip"
        x={12}
        y={12}
        w={436}
        h={46}
        rounded
        stroke={litStrip ? accent : INK}
        strokeWidth={litStrip ? 2.6 : 1.8}
        fill={litStrip ? accent : undefined}
      />
      <Label x={230} y={35} size={16} weight={litStrip ? 600 : undefined}>
        คู่มือพนักงาน · 619 ตัวอักษร
      </Label>

      <SketchArrow seedKey="p40/cards/arrow" x1={230} y1={66} x2={230} y2={104} stroke={MUTED} strokeWidth={1.6} />
      <Label x={246} y={86} anchor="start" size={16} fill={MUTED}>
        ตัด
      </Label>

      {CARD_WIDTHS.map((width, index) => {
        const left = x;
        x += width + 10;
        return (
          <SketchRect
            key={index}
            seedKey={`p40/cards/card/${index}`}
            x={left}
            y={116}
            w={width}
            h={92}
            rounded
            stroke={litCards ? accent : INK}
            strokeWidth={litCards ? 2.4 : 1.6}
            fill={litCards ? accent : undefined}
          />
        );
      })}
      {CARD_WIDTHS.map((width, index) => {
        const left = CARD_WIDTHS.slice(0, index).reduce((sum, item) => sum + item + 10, 12);
        return (
          <Label key={index} x={left + width / 2} y={162} size={18} weight={litCards ? 600 : undefined}>
            {String(index + 1)}
          </Label>
        );
      })}
      <Label x={230} y={238} size={16} fill={MUTED}>
        4 ชิ้น · ชิ้นละไม่เกิน 200 ตัวอักษร
      </Label>
    </Frame>
  );
}

const RUNGS = [
  { separator: '"\\n\\n"', name: 'ย่อหน้า' },
  { separator: '"\\n"', name: 'บรรทัด' },
  { separator: '" "', name: 'ช่องว่าง' },
  { separator: '""', name: 'ตัวอักษร' },
];

/**
 * The recursive idea as a ladder: try the paragraph break, then the line, then the space, then single characters.
 * `highlight` lights the rung a slide talks about (1 to 4, from the top).
 */
export function BreakLadder({ highlight }: { highlight?: number }) {
  const accent = roleColour('accent');
  return (
    <Frame name="break-ladder" width={460} height={280} labels="ลำดับรอยตัด ย่อหน้า บรรทัด ช่องว่าง ตัวอักษร">
      <SketchLine seedKey="p40/ladder/spine" x1={42} y1={54} x2={42} y2={226} stroke={MUTED} strokeWidth={1.4} dashed />
      {RUNGS.map((rung, index) => {
        const top = 12 + index * 66;
        const lit = highlight === index + 1;
        return (
          <g key={rung.name}>
            <SketchRect
              seedKey={`p40/ladder/rung/${index}`}
              x={12}
              y={top}
              w={436}
              h={54}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.6 : 1.6}
              fill={lit ? accent : undefined}
            />
            <SketchEllipse seedKey={`p40/ladder/badge/${index}`} cx={42} cy={top + 27} w={30} h={30} stroke={lit ? accent : MUTED} strokeWidth={lit ? 2.2 : 1.4} />
            <Label x={42} y={top + 27} size={15} fill={lit ? accent : MUTED} weight={600}>
              {String(index + 1)}
            </Label>
            <Label x={70} y={top + 27} anchor="start" size={17} mono weight={lit ? 600 : undefined}>
              {rung.separator}
            </Label>
            <Label x={430} y={top + 27} anchor="end" size={16} weight={lit ? 600 : undefined}>
              {rung.name}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

const SIDES = [
  { head: 'เล็กไป', note: 'ขาดบริบท', role: 'danger' as const, kind: 'fragments' as const },
  { head: 'พอดี', note: 'ได้บริบท', role: 'success' as const, kind: 'card' as const },
  { head: 'ใหญ่ไป', note: 'กว้างและแพง', role: 'danger' as const, kind: 'full' as const },
];

/** Two sides of one choice: fragments too small to answer from, and a card so wide it is vague and costly. */
export function ChunkSizeTrade() {
  return (
    <Frame name="chunk-size-trade" width={460} height={230} labels="ชิ้นเล็กไปขาดบริบท ชิ้นพอดีได้บริบท ชิ้นใหญ่ไปกว้างและแพง">
      {SIDES.map((side, index) => {
        const left = 12 + index * 150;
        const colour = roleColour(side.role);
        const centre = left + 68;
        return (
          <g key={side.head}>
            <Label x={centre} y={22} size={16} fill={colour} weight={600}>
              {side.head}
            </Label>
            <SketchRect
              seedKey={`p40/trade/panel/${index}`}
              x={left}
              y={38}
              w={136}
              h={140}
              rounded
              stroke={colour}
              strokeWidth={side.kind === 'card' ? 2.6 : 1.8}
            />
            {side.kind === 'fragments' ? (
              <>
                {[0, 1, 2, 3].map((line) => (
                  <SketchRect key={line} seedKey={`p40/trade/frag/${line}`} x={left + 18} y={56 + line * 28} w={100} h={18} stroke={colour} strokeWidth={1.4} />
                ))}
              </>
            ) : null}
            {side.kind === 'card' ? (
              <>
                <SketchRect seedKey="p40/trade/card" x={left + 14} y={50} w={108} h={116} stroke={colour} strokeWidth={1.8} fill={colour} />
                {[0, 1, 2, 3].map((line) => (
                  <SketchLine key={line} seedKey={`p40/trade/card-line/${line}`} x1={left + 28} y1={76 + line * 24} x2={left + 108} y2={76 + line * 24} stroke={colour} strokeWidth={1.6} />
                ))}
              </>
            ) : null}
            {side.kind === 'full' ? (
              <>
                {[0, 1, 2, 3, 4, 5].map((line) => (
                  <SketchLine key={line} seedKey={`p40/trade/full-line/${line}`} x1={left + 18} y1={56 + line * 20} x2={left + 118} y2={56 + line * 20} stroke={colour} strokeWidth={1.4} />
                ))}
              </>
            ) : null}
            <Label x={centre} y={200} size={15} fill={colour}>
              {side.note}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

/**
 * Thai has no spaces between words: one row without a break is cut through a word, one row with a space is cut at it.
 * An illustration — the cut positions are drawn, not measured.
 */
export function ThaiCut() {
  const danger = roleColour('danger');
  const success = roleColour('success');
  return (
    <Frame name="thai-cut" width={460} height={280} labels="ข้อความไทยไม่มีช่องว่าง ถูกตัดกลางคำ, ข้อความที่มีช่องว่าง ถูกตัดตรงรอยตัด">
      <Label x={12} y={22} anchor="start" size={15} fill={danger} weight={600}>
        ไม่มีช่องว่าง
      </Label>
      <SketchRect seedKey="p40/thai/no-space" x={12} y={36} w={436} h={52} rounded stroke={danger} strokeWidth={2} />
      <Label x={24} y={62} anchor="start" size={16}>
        บริษัทเปิดทำการวันจันทร์ถึงวันศุกร์เวลาเก้าโมง
      </Label>
      <SketchLine seedKey="p40/thai/cut-bad" x1={256} y1={28} x2={256} y2={96} stroke={danger} strokeWidth={2.2} dashed />
      <Label x={256} y={112} size={15} fill={danger}>
        ตัดกลางคำ
      </Label>

      <Label x={12} y={148} anchor="start" size={15} fill={success} weight={600}>
        มีช่องว่าง
      </Label>
      <SketchRect seedKey="p40/thai/space" x={12} y={162} w={436} h={52} rounded stroke={success} strokeWidth={2} />
      <Label x={24} y={188} anchor="start" size={16}>
        บริษัทเปิดทำการวันจันทร์ถึงวันศุกร์ พนักงานลงเวลาก่อนเริ่มงาน
      </Label>
      <SketchLine seedKey="p40/thai/cut-good" x1={322} y1={154} x2={322} y2={222} stroke={success} strokeWidth={2.2} dashed />
      <Label x={322} y={238} size={15} fill={success}>
        ตัดตรงรอยตัด
      </Label>
    </Frame>
  );
}

const RETURNS = [
  { call: 'splitText(text)', result: 'string[]', note: undefined },
  { call: 'splitDocuments(docs)', result: 'Document[]', note: 'มี metadata' },
];

/** One table of what the two split methods hand back: plain strings, or documents that still carry their metadata. */
export function TwoReturns({ highlight }: { highlight?: 'text' | 'docs' }) {
  const accent = roleColour('accent');
  return (
    <Frame name="two-returns" width={460} height={190} labels="splitText คืน string array, splitDocuments คืน Document array ที่มี metadata">
      <Label x={112} y={18} size={15} fill={MUTED}>
        ตัวตัด
      </Label>
      <Label x={350} y={18} size={15} fill={MUTED}>
        ได้อะไร
      </Label>
      {RETURNS.map((row, index) => {
        const top = 34 + index * 72;
        const lit = highlight === (index === 0 ? 'text' : 'docs');
        return (
          <g key={row.call}>
            <SketchRect seedKey={`p40/returns/call/${index}`} x={12} y={top} w={200} h={56} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.4 : 1.6} fill={lit ? accent : undefined} />
            <Label x={112} y={top + 29} size={15} mono weight={lit ? 600 : undefined}>
              {row.call}
            </Label>
            <SketchArrow seedKey={`p40/returns/arrow/${index}`} x1={218} y1={top + 28} x2={246} y2={top + 28} stroke={MUTED} strokeWidth={1.6} head={9} />
            <SketchRect seedKey={`p40/returns/result/${index}`} x={253} y={top} w={195} h={56} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.4 : 1.6} fill={lit ? accent : undefined} />
            <Label x={350} y={row.note ? top + 18 : top + 29} size={16} mono weight={lit ? 600 : undefined}>
              {row.result}
            </Label>
            {row.note ? (
              <Label x={350} y={top + 44} size={14} fill={MUTED}>
                {row.note}
              </Label>
            ) : null}
          </g>
        );
      })}
    </Frame>
  );
}

/** The size a slide sets is counted in characters; the model counts tokens, and the two numbers are not the same. */
export function CharVsToken() {
  const danger = roleColour('danger');
  return (
    <Frame name="char-token" width={460} height={180} labels="chunkSize 200 นับเป็นตัวอักษร, โมเดลนับเป็น token, ไม่เท่ากัน">
      <Label x={112} y={24} size={15} fill={MUTED}>
        ที่ chunkSize นับ
      </Label>
      <Label x={348} y={24} size={15} fill={MUTED}>
        ที่โมเดลนับ
      </Label>
      <SketchRect seedKey="p40/char/text" x={24} y={42} w={176} h={96} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={112} y={78} size={26} mono>
        200
      </Label>
      <Label x={112} y={120} size={16}>
        ตัวอักษร
      </Label>
      <SketchRect seedKey="p40/char/model" x={260} y={42} w={176} h={96} rounded stroke={danger} strokeWidth={1.8} />
      <Label x={348} y={78} size={26} mono fill={danger}>
        ?
      </Label>
      <Label x={348} y={120} size={16} fill={danger}>
        token
      </Label>
      <Label x={230} y={90} size={30} fill={danger}>
        ≠
      </Label>
    </Frame>
  );
}

/** A chunk that fits the embedding model's input, and one that runs past its 2,048-token limit. */
export function EmbedLimit() {
  const success = roleColour('success');
  const danger = roleColour('danger');
  return (
    <Frame name="embed-limit" width={460} height={196} labels="การ์ดที่พอดี กับการ์ดที่ยาวเกินเส้นลิมิต 2,048 token">
      <SketchLine seedKey="p40/limit/line" x1={436} y1={28} x2={436} y2={164} stroke={danger} strokeWidth={2.2} dashed />
      <Label x={430} y={18} anchor="end" size={15} fill={danger}>
        ลิมิต 2,048 token
      </Label>
      <SketchRect seedKey="p40/limit/fits" x={40} y={44} w={150} h={56} rounded stroke={success} strokeWidth={2.2} />
      <Label x={115} y={72} size={16} fill={success} weight={600}>
        พอดี
      </Label>
      <SketchRect seedKey="p40/limit/over" x={250} y={44} w={196} h={56} rounded stroke={danger} strokeWidth={2.2} fill={danger} />
      <Label x={340} y={72} size={16} fill={danger} weight={600}>
        ยาวเกิน
      </Label>
      <SketchRect seedKey="p40/limit/track" x={24} y={118} w={412} h={16} stroke={MUTED} strokeWidth={1.4} />
      <Label x={230} y={154} size={15} fill={MUTED}>
        อินพุตของโมเดล embedding
      </Label>
    </Frame>
  );
}
