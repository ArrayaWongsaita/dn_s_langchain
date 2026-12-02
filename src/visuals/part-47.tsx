// Drawings of Part 47: the store's search as a method, the retriever that plugs it into a runnable's slot, the shape of
// invoke (question in, documents out), documents merged into one context string, and k as passages and tokens.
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
 * The store on the left, the runnable slot on the right, and the retriever as the adapter between them. Without `plugged`
 * the store's search calls over and stops at the slot's mouth: it is a method, not a thing the slot can take.
 */
export function RetrieverSlot({ highlight, plugged = true }: { highlight?: 'store' | 'adapter' | 'slot'; plugged?: boolean }) {
  const accent = roleColour('accent');
  const primary = roleColour('primary');
  const danger = roleColour('danger');
  const lit = (name: string) => highlight === name;
  return (
    <Frame name="retriever-slot" width={460} height={320} labels="store, similaritySearch, asRetriever, retriever, ช่องของ chain">
      <SketchRect seedKey="slot/store" x={14} y={92} w={136} h={136} rounded stroke={lit('store') ? accent : INK} strokeWidth={lit('store') ? 2.6 : 1.8} fill={lit('store') ? accent : undefined} />
      <Label x={82} y={146} size={18} weight={600}>store</Label>
      <Label x={82} y={172} fill={lit('store') ? INK : MUTED}>ตารางเอกสาร</Label>
      <Label x={86} y={252} mono fill={MUTED}>similaritySearch</Label>

      <SketchRect seedKey="slot/chain" x={290} y={76} w={156} h={168} rounded stroke={lit('slot') ? accent : MUTED} strokeWidth={lit('slot') ? 2.6 : 1.8} dashed={!plugged} fill={lit('slot') ? accent : undefined} />
      <Label x={368} y={272} fill={MUTED}>ช่องของ chain</Label>

      {plugged ? (
        <>
          <SketchArrow seedKey="slot/arrow" x1={154} y1={160} x2={306} y2={160} stroke={primary} strokeWidth={2.2} />
          <Label x={228} y={136} mono fill={primary}>asRetriever</Label>
          <SketchRect seedKey="slot/adapter" x={312} y={118} w={112} h={84} rounded stroke={lit('adapter') ? accent : primary} strokeWidth={lit('adapter') ? 2.8 : 2.2} fill={lit('adapter') ? accent : primary} />
          <Label x={368} y={146} mono weight={600}>retriever</Label>
          <Label x={368} y={172} mono>k = 2</Label>
        </>
      ) : (
        <>
          <SketchArrow seedKey="slot/direct" x1={154} y1={160} x2={252} y2={160} stroke={danger} strokeWidth={2.2} dashed />
          <Label x={210} y={136} fill={danger}>เรียกตรงๆ</Label>
          <SketchLine seedKey="slot/x1" x1={266} y1={146} x2={284} y2={174} stroke={danger} strokeWidth={2.6} />
          <SketchLine seedKey="slot/x2" x1={266} y1={174} x2={284} y2={146} stroke={danger} strokeWidth={2.6} />
          <Label x={368} y={160} fill={MUTED}>ว่าง</Label>
        </>
      )}
    </Frame>
  );
}

/** invoke: one question string in, an array of Document out. */
export function InvokeShape() {
  const primary = roleColour('primary');
  const accent = roleColour('accent');
  return (
    <Frame name="invoke-shape" width={460} height={240} labels="string, อากาศวันนี้, retriever, Document, Document[]">
      <Label x={92} y={62} mono fill={MUTED}>string</Label>
      <SketchRect seedKey="invoke/question" x={14} y={90} w={156} h={76} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={92} y={128}>อากาศวันนี้</Label>

      <SketchArrow seedKey="invoke/in" x1={174} y1={128} x2={198} y2={128} stroke={primary} strokeWidth={2.2} />
      <SketchRect seedKey="invoke/retriever" x={204} y={90} w={116} h={76} rounded stroke={primary} strokeWidth={2.2} />
      <Label x={262} y={128} mono>retriever</Label>
      <SketchArrow seedKey="invoke/out" x1={324} y1={128} x2={338} y2={128} stroke={accent} strokeWidth={2.2} />

      <SketchRect seedKey="invoke/back" x={356} y={62} w={92} h={44} rounded stroke={MUTED} strokeWidth={1.6} dashed />
      <SketchRect seedKey="invoke/front" x={344} y={104} w={92} h={48} rounded stroke={accent} strokeWidth={2.2} />
      <Label x={390} y={128}>เอกสาร</Label>
      <Label x={390} y={190} mono fill={accent}>Document[]</Label>
    </Frame>
  );
}

/**
 * Documents become one context string: each pageContent below the other, a blank line between them. `wrong` glues them
 * together, `empty` shows a search that returned nothing (the context is then the empty string).
 */
export function DocsToContext({ mode = 'normal' }: { mode?: 'normal' | 'wrong' | 'empty' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const wrong = mode === 'wrong';
  const empty = mode === 'empty';
  return (
    <Frame name="docs-to-context" width={460} height={320} labels="Document[], ร้อนมาก ฝนไม่ตก, บอลเสมอ 1-1, join, context">
      {empty ? (
        <>
          <Label x={104} y={56} mono fill={MUTED}>Document[]</Label>
          <SketchRect seedKey="docs/none" x={14} y={120} w={180} h={72} rounded stroke={MUTED} strokeWidth={1.8} dashed />
          <Label x={104} y={156} fill={MUTED}>ไม่มีเอกสาร</Label>
        </>
      ) : (
        <>
          <Label x={104} y={56} mono fill={MUTED}>Document[]</Label>
          <SketchRect seedKey="docs/a" x={14} y={84} w={180} h={56} rounded stroke={INK} strokeWidth={1.8} />
          <Label x={104} y={112}>ร้อนมาก ฝนไม่ตก</Label>
          <SketchRect seedKey="docs/b" x={14} y={176} w={180} h={56} rounded stroke={INK} strokeWidth={1.8} />
          <Label x={104} y={204}>บอลเสมอ 1-1</Label>
        </>
      )}

      <SketchArrow seedKey="docs/join" x1={198} y1={156} x2={250} y2={156} stroke={empty ? MUTED : accent} strokeWidth={2.2} />
      <Label x={224} y={132} mono fill={empty ? MUTED : accent}>join</Label>

      <SketchRect seedKey="docs/block" x={256} y={64} w={190} h={160} rounded stroke={(wrong ? danger : accent)} strokeWidth={2} />

      {empty ? (
        <Label x={351} y={144} mono fill={MUTED}>{'""'}</Label>
      ) : wrong ? (
        <>
          <Label x={351} y={112}>ร้อนมาก ฝนไม่ตก</Label>
          <Label x={351} y={138}>บอลเสมอ 1-1</Label>
          <Label x={351} y={190} size={16} fill={danger}>ไม่มีบรรทัดคั่น</Label>
        </>
      ) : (
        <>
          <Label x={351} y={112}>ร้อนมาก ฝนไม่ตก</Label>
          <Label x={351} y={146} mono fill={MUTED}>{'\\n\\n'}</Label>
          <Label x={351} y={180}>บอลเสมอ 1-1</Label>
        </>
      )}

      <Label x={351} y={252} mono fill={wrong ? danger : MUTED}>context</Label>
    </Frame>
  );
}

/** k: how many passages one call asks for, and the tokens that come with them. */
export function KPassages({ highlight = 2 }: { highlight?: 2 | 4 }) {
  const accent = roleColour('accent');
  const lit = (k: number) => highlight === k;
  const Row = ({ k, y, bar }: { k: 2 | 4; y: number; bar: number }) => {
    const cards = [0, 1, 2, 3].slice(0, k);
    return (
      <>
        <Label x={16} y={y + 20} anchor="start" mono weight={lit(k) ? 700 : undefined} fill={lit(k) ? accent : INK}>{`k=${k}`}</Label>
        {cards.map((index) => (
          <SketchRect
            key={index}
            seedKey={`k/${k}/card${index}`}
            x={74 + index * 58}
            y={y}
            w={48}
            h={40}
            rounded
            stroke={lit(k) ? accent : INK}
            strokeWidth={lit(k) ? 2.2 : 1.6}
            fill={lit(k) ? accent : undefined}
          />
        ))}
        <Label x={74 + k * 58 + 14} y={y + 20} anchor="start" fill={lit(k) ? accent : INK}>{`${k} ชิ้น`}</Label>
        <Label x={16} y={y + 62} anchor="start" fill={MUTED}>token</Label>
        <SketchRect seedKey={`k/${k}/bar`} x={74} y={y + 54} w={bar} h={14} rounded stroke={lit(k) ? accent : MUTED} strokeWidth={lit(k) ? 2 : 1.4} fill={lit(k) ? accent : MUTED} />
      </>
    );
  };
  return (
    <Frame name="k-passages" width={460} height={260} labels="k=2, k=4, ชิ้น, token">
      <Row k={2} y={40} bar={110} />
      <Row k={4} y={146} bar={220} />
    </Frame>
  );
}
