// Drawings of Part 49: the retrieved documents carrying their source tags on to the answer card; an answer with no tag
// to follow; one search feeding both the context and the list of sources; and the shape the function returns, with its
// two real mistakes (a repeated file name, a full path).
import type { ReactNode } from 'react';
import { roleColour, SketchLine, SketchPath, SketchRect, SketchArrow } from '../components';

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

/** Three plain strokes inside a card: a paragraph of text, without words the learner would have to read twice. */
function Paragraph({ seed, x1, x2, ys, stroke = MUTED, strokeWidth = 1.4 }: { seed: string; x1: number; x2: number; ys: number[]; stroke?: string; strokeWidth?: number }) {
  return (
    <>
      {ys.map((y, index) => (
        <SketchLine key={index} seedKey={`${seed}/line${index}`} x1={x1} y1={y} x2={x2} y2={y} stroke={stroke} strokeWidth={strokeWidth} />
      ))}
    </>
  );
}

/**
 * The topic's picture: a question goes to a search, the two documents that come back keep the tag they were loaded with
 * (`metadata.source`), and the answer card keeps those same two tags. `highlight` lights the first tag on its way, from
 * the document to the answer, so the learner can follow one tag instead of the two.
 */
export function AnswerWithSources({ highlight }: { highlight?: 'tag' }) {
  const accent = roleColour('accent');
  const lit = highlight === 'tag';
  return (
    <Frame name="answer-with-sources" width={460} height={330} labels="คำถาม, ผลค้น, remote-work.txt, leave-policy.txt, คำตอบ, แหล่งที่มา">
      <SketchRect seedKey="aws/question" x={14} y={40} w={176} h={46} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={102} y={63}>คำถาม</Label>
      <SketchArrow seedKey="aws/down" x1={160} y1={90} x2={160} y2={110} stroke={INK} strokeWidth={1.6} />
      <Label x={80} y={104} fill={MUTED}>ผลค้น</Label>

      <SketchRect seedKey="aws/doc1" x={14} y={116} w={176} h={66} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.4 : 1.8} />
      <Label x={102} y={141} mono fill={lit ? accent : INK} weight={lit ? 600 : undefined}>remote-work.txt</Label>
      <Label x={102} y={167} fill={MUTED}>ข้อความ</Label>

      <SketchRect seedKey="aws/doc2" x={14} y={196} w={176} h={66} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={102} y={221} mono>leave-policy.txt</Label>
      <Label x={102} y={247} fill={MUTED}>ข้อความ</Label>

      <SketchRect seedKey="aws/card" x={236} y={40} w={210} h={252} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={341} y={72} size={18} weight={600}>คำตอบ</Label>
      <Paragraph seed="aws/answer" x1={262} x2={420} ys={[104, 128, 152]} />
      <SketchLine seedKey="aws/rule" x1={254} y1={176} x2={428} y2={176} stroke={MUTED} strokeWidth={1.2} />
      <Label x={341} y={198} fill={MUTED}>แหล่งที่มา</Label>

      <SketchRect seedKey="aws/chip1" x={250} y={214} w={182} h={30} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.4 : 1.6} fill={lit ? accent : undefined} />
      <Label x={341} y={229} mono fill={INK} weight={lit ? 600 : undefined}>remote-work.txt</Label>
      <SketchRect seedKey="aws/chip2" x={250} y={252} w={182} h={30} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={341} y={267} mono>leave-policy.txt</Label>

      <SketchPath seedKey="aws/travel1" d="M192,141 C214,141 214,229 234,229" stroke={lit ? accent : MUTED} strokeWidth={lit ? 2.2 : 1.4} dashed />
      <SketchPath seedKey="aws/travel2" d="M192,221 C214,221 214,267 234,267" stroke={MUTED} strokeWidth={1.4} dashed />
    </Frame>
  );
}

/**
 * The why: one sentence of the answer is wrong, and there is no tag to follow. The two passages are there, but with no
 * file name on them the reader cannot tell which one the wrong sentence came from.
 */
export function WrongTrail() {
  const danger = roleColour('danger');
  return (
    <Frame name="wrong-trail" width={460} height={330} labels="คำตอบ, ประโยคที่ผิด, ไม่รู้ว่ามาจากไหน, เอกสารที่ไม่มีชื่อไฟล์">
      <SketchRect seedKey="wt/card" x={14} y={20} w={432} h={116} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={48} y={46} anchor="start" size={18} weight={600}>คำตอบ</Label>
      <Paragraph seed="wt/answer" x1={40} x2={420} ys={[80, 102]} />
      <SketchLine seedKey="wt/wrong" x1={40} y1={124} x2={352} y2={124} stroke={danger} strokeWidth={2.8} />
      <Label x={398} y={124} fill={danger} weight={600}>ผิด</Label>

      <Label x={230} y={166} fill={danger}>ไม่รู้ว่ามาจากไหน</Label>
      <SketchLine seedKey="wt/cut1" x1={116} y1={182} x2={192} y2={182} stroke={danger} strokeWidth={1.8} dashed />
      <SketchLine seedKey="wt/cut2" x1={268} y1={182} x2={344} y2={182} stroke={danger} strokeWidth={1.8} dashed />

      <SketchRect seedKey="wt/doc1" x={14} y={206} w={204} h={104} rounded stroke={MUTED} strokeWidth={1.6} dashed />
      <Label x={116} y={244} size={22} fill={MUTED}>?</Label>
      <Label x={116} y={278} fill={MUTED}>ไม่มีชื่อไฟล์</Label>
      <SketchRect seedKey="wt/doc2" x={242} y={206} w={204} h={104} rounded stroke={MUTED} strokeWidth={1.6} dashed />
      <Label x={344} y={244} size={22} fill={MUTED}>?</Label>
      <Label x={344} y={278} fill={MUTED}>ไม่มีชื่อไฟล์</Label>
    </Frame>
  );
}

/**
 * One search, two uses: the documents that come back feed the context on the upper path (their pageContent) and the list
 * of sources on the lower path (their metadata.source). The model sits on the upper path only, so the tags never pass
 * through it.
 */
export function OneSearchTwoUses() {
  const primary = roleColour('primary');
  const accent = roleColour('accent');
  return (
    <Frame name="one-search-two-uses" width={460} height={330} labels="ผลค้น, Document[], บริบท, pageContent, โมเดล, คำตอบ, sources, ชื่อไฟล์">
      <SketchRect seedKey="ost/docs" x={14} y={116} w={130} h={86} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={79} y={146} size={18} weight={600}>ผลค้น</Label>
      <Label x={79} y={172} mono fill={MUTED}>Document[]</Label>

      <SketchArrow seedKey="ost/up" x1={148} y1={146} x2={164} y2={92} stroke={primary} strokeWidth={2} />
      <SketchArrow seedKey="ost/down" x1={148} y1={180} x2={156} y2={236} stroke={accent} strokeWidth={2} />

      <SketchRect seedKey="ost/context" x={168} y={52} w={132} h={72} rounded stroke={primary} strokeWidth={1.8} />
      <Label x={234} y={80}>บริบท</Label>
      <Label x={234} y={106} mono fill={MUTED}>pageContent</Label>

      <SketchArrow seedKey="ost/to-model" x1={304} y1={88} x2={318} y2={88} stroke={primary} strokeWidth={2} />
      <SketchRect seedKey="ost/model" x={322} y={52} w={120} h={72} rounded stroke={primary} strokeWidth={1.8} />
      <Label x={382} y={88} size={18} weight={600}>โมเดล</Label>

      <SketchArrow seedKey="ost/answer" x1={382} y1={124} x2={382} y2={146} stroke={primary} strokeWidth={2} />
      <SketchRect seedKey="ost/reply" x={322} y={152} w={120} h={64} rounded stroke={primary} strokeWidth={1.8} />
      <Label x={382} y={184} size={18} weight={600}>คำตอบ</Label>

      <SketchRect seedKey="ost/sources" x={160} y={206} w={150} h={72} rounded stroke={accent} strokeWidth={1.8} />
      <Label x={235} y={234} mono>sources</Label>
      <Label x={235} y={260} fill={MUTED}>ชื่อไฟล์</Label>
    </Frame>
  );
}

/**
 * What the function returns: one object with `answer` (the model's text) and `sources` (the file names). `dupes` shows a
 * name kept twice, `path` shows a full path where a file name belongs.
 */
export function ReturnShape({ mode = 'ok' }: { mode?: 'ok' | 'dupes' | 'path' }) {
  const danger = roleColour('danger');
  const dupes = mode === 'dupes';
  const path = mode === 'path';
  return (
    <Frame name="return-shape" width={460} height={330} labels="return, answer, sources, remote-work.txt, leave-policy.txt">
      <SketchRect seedKey="rs/frame" x={20} y={24} w={420} h={240} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={40} y={54} anchor="start" mono fill={MUTED}>return</Label>

      <Label x={40} y={100} anchor="start" mono>answer</Label>
      <SketchRect seedKey="rs/answer" x={140} y={76} w={282} h={48} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={281} y={100} fill={MUTED}>ข้อความที่โมเดลตอบ</Label>

      <Label x={40} y={176} anchor="start" mono>sources</Label>

      {path ? (
        <>
          <SketchRect seedKey="rs/path" x={140} y={144} w={282} h={64} rounded stroke={danger} strokeWidth={2.2} />
          <Label x={281} y={170} mono fill={danger}>/Users/non/courses/</Label>
          <Label x={281} y={196} mono fill={danger}>…/remote-work.txt</Label>
        </>
      ) : dupes ? (
        <>
          <SketchRect seedKey="rs/dupe1" x={140} y={140} w={236} h={28} rounded stroke={INK} strokeWidth={1.6} />
          <Label x={258} y={154} mono>remote-work.txt</Label>
          <SketchRect seedKey="rs/dupe2" x={140} y={172} w={236} h={28} rounded stroke={danger} strokeWidth={2.2} />
          <Label x={258} y={186} mono fill={danger}>remote-work.txt</Label>
          <Label x={398} y={186} fill={danger} weight={600}>ซ้ำ</Label>
          <SketchRect seedKey="rs/dupe3" x={140} y={204} w={236} h={28} rounded stroke={INK} strokeWidth={1.6} />
          <Label x={258} y={218} mono>leave-policy.txt</Label>
        </>
      ) : (
        <>
          <SketchRect seedKey="rs/ok1" x={140} y={144} w={282} h={32} rounded stroke={INK} strokeWidth={1.6} />
          <Label x={281} y={160} mono>remote-work.txt</Label>
          <SketchRect seedKey="rs/ok2" x={140} y={184} w={282} h={32} rounded stroke={INK} strokeWidth={1.6} />
          <Label x={281} y={200} mono>leave-policy.txt</Label>
        </>
      )}
    </Frame>
  );
}
