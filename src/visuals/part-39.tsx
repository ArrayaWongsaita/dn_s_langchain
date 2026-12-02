// Drawings of Part 39: three files become three Documents, one Document from any source, an answer that names its
// file, a stable source against a full path, and bytes against text.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchRect } from '../components';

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

const FILE_X = [18, 168, 318];
const CARD_X = [8, 158, 308];

/**
 * The Part's one picture: three .txt files on the left, one Document per file on the right, each Document holding
 * `pageContent` and `metadata`.
 * `highlight`: `files` (what goes in), `docs` (one card per file), `content` or `metadata` (one field of every card).
 */
export function FilesToDocs({ highlight }: { highlight?: 'files' | 'docs' | 'content' | 'metadata' }) {
  const accent = roleColour('accent');
  const lit = (name: 'files' | 'docs' | 'content' | 'metadata') => highlight === name;
  const field = (name: 'content' | 'metadata') => {
    if (highlight === undefined || highlight === 'files' || highlight === 'docs') return { stroke: INK, width: 1.5 };
    return lit(name) ? { stroke: accent, width: 2.6 } : { stroke: MUTED, width: 1.4 };
  };
  return (
    <Frame name="files-to-docs" width={460} height={320} labels="ไฟล์ .txt สามไฟล์ ลูกศรโหลด การ์ด Document สามใบ แต่ละใบมี pageContent กับ metadata">
      <Label x={230} y={16} size={16} fill={MUTED}>
        3 ไฟล์ .txt
      </Label>
      {FILE_X.map((x, i) => (
        <SketchRect
          key={`file-${i}`}
          seedKey={`p39/file/${i}`}
          x={x}
          y={34}
          w={124}
          h={62}
          rounded
          stroke={lit('files') ? accent : INK}
          strokeWidth={lit('files') ? 2.6 : 1.6}
          fill={lit('files') ? accent : undefined}
        />
      ))}
      {FILE_X.map((x, i) => (
        <Label key={`file-label-${i}`} x={x + 62} y={65} size={16} mono weight={lit('files') ? 600 : undefined}>
          .txt
        </Label>
      ))}
      {FILE_X.map((x, i) => (
        <SketchArrow key={`arrow-${i}`} seedKey={`p39/arrow/${i}`} x1={x + 62} y1={98} x2={x + 62} y2={134} stroke={INK} strokeWidth={1.8} />
      ))}
      <Label x={14} y={116} anchor="start" size={16}>
        โหลด
      </Label>
      {CARD_X.map((x, i) => (
        <SketchRect
          key={`card-${i}`}
          seedKey={`p39/card/${i}`}
          x={x}
          y={140}
          w={144}
          h={156}
          rounded
          stroke={lit('docs') ? accent : INK}
          strokeWidth={lit('docs') ? 2.6 : 1.8}
          fill={lit('docs') ? accent : undefined}
        />
      ))}
      {CARD_X.map((x, i) => (
        <SketchRect
          key={`content-${i}`}
          seedKey={`p39/content/${i}`}
          x={x + 10}
          y={152}
          w={124}
          h={58}
          rounded
          stroke={field('content').stroke}
          strokeWidth={field('content').width}
          fill={lit('content') ? accent : undefined}
        />
      ))}
      {CARD_X.map((x, i) => (
        <SketchRect
          key={`metadata-${i}`}
          seedKey={`p39/metadata/${i}`}
          x={x + 10}
          y={226}
          w={124}
          h={58}
          rounded
          stroke={field('metadata').stroke}
          strokeWidth={field('metadata').width}
          fill={lit('metadata') ? accent : undefined}
        />
      ))}
      {CARD_X.map((x, i) => (
        <Label key={`content-label-${i}`} x={x + 72} y={181} size={16} mono weight={lit('content') ? 600 : undefined}>
          pageContent
        </Label>
      ))}
      {CARD_X.map((x, i) => (
        <Label key={`metadata-label-${i}`} x={x + 72} y={255} size={16} mono weight={lit('metadata') ? 600 : undefined}>
          metadata
        </Label>
      ))}
    </Frame>
  );
}

/** Whatever the source is — a text file, a PDF, a web page — the loader hands back the same two-field Document. */
export function LoaderFamily() {
  const accent = roleColour('accent');
  const sources = [
    { label: 'ไฟล์ .txt', y: 30 },
    { label: 'PDF', y: 116 },
    { label: 'หน้าเว็บ', y: 202 },
  ];
  return (
    <Frame name="loader-family" width={460} height={300} labels="สามแหล่ง: ไฟล์ .txt, PDF, หน้าเว็บ ลูกศรเข้า Document ใบเดียวที่มี pageContent กับ metadata">
      {sources.map(({ y }, i) => (
        <SketchRect key={`source-${i}`} seedKey={`p39/source/${i}`} x={8} y={y} w={170} h={68} rounded stroke={INK} strokeWidth={1.6} />
      ))}
      {sources.map(({ label, y }, i) => (
        <Label key={`source-label-${i}`} x={93} y={y + 34} size={17}>
          {label}
        </Label>
      ))}
      <SketchArrow seedKey="p39/loader/1" x1={180} y1={64} x2={224} y2={116} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="p39/loader/2" x1={180} y1={150} x2={224} y2={150} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="p39/loader/3" x1={180} y1={236} x2={224} y2={184} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="p39/loader/card" x={228} y={88} w={224} h={160} rounded stroke={accent} strokeWidth={2} />
      <SketchRect seedKey="p39/loader/content" x={236} y={96} w={208} h={68} rounded stroke={INK} strokeWidth={1.5} />
      <SketchRect seedKey="p39/loader/metadata" x={236} y={172} w={208} h={68} rounded stroke={INK} strokeWidth={1.5} />
      <Label x={340} y={130} size={16} mono>
        pageContent
      </Label>
      <Label x={340} y={206} size={16} mono>
        metadata
      </Label>
    </Frame>
  );
}

/** Why metadata matters: one field carries the text, the other lets the answer name the file it came from. */
export function AnswerSource() {
  const accent = roleColour('accent');
  return (
    <Frame name="answer-source" width={460} height={300} labels="การ์ด Document ที่มี pageContent กับ metadata ลูกศรจากสองช่องไปยังกล่องคำตอบ ที่มีบรรทัดที่มาของไฟล์">
      <SketchRect seedKey="p39/answer/card" x={8} y={24} w={180} h={168} rounded stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="p39/answer/content" x={16} y={32} w={164} h={72} rounded stroke={INK} strokeWidth={1.5} />
      <SketchRect seedKey="p39/answer/metadata" x={16} y={112} w={164} h={72} rounded stroke={accent} strokeWidth={2.6} fill={accent} />
      <Label x={98} y={68} size={16} mono>
        pageContent
      </Label>
      <Label x={98} y={148} size={16} mono weight={600}>
        metadata
      </Label>
      <SketchArrow seedKey="p39/answer/text" x1={190} y1={68} x2={226} y2={76} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="p39/answer/source" x1={190} y1={148} x2={226} y2={148} stroke={accent} strokeWidth={2.2} />
      <SketchRect seedKey="p39/answer/box" x={230} y={24} w={222} h={168} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={248} y={76} anchor="start" size={16}>
        ลาพักร้อน 12 วันต่อปี
      </Label>
      <Label x={248} y={148} anchor="start" size={15} fill={accent} weight={600}>
        ที่มา: leave-policy.txt
      </Label>
    </Frame>
  );
}

/** One value holds up when the project moves, the other does not: a file name, or the full path of this machine. */
export function SourceStable() {
  const success = roleColour('success');
  const danger = roleColour('danger');
  return (
    <Frame name="source-stable" width={460} height={300} labels="metadata.source สองแบบ: ชื่อไฟล์ leave-policy.txt กับ path เต็มของเครื่อง">
      <SketchRect seedKey="p39/source/ok" x={8} y={16} w={444} h={96} rounded stroke={success} strokeWidth={2.2} fill={success} />
      <Label x={24} y={44} anchor="start" size={15} mono>
        metadata.source
      </Label>
      <Label x={436} y={44} anchor="end" size={16} fill={success} weight={600}>
        ชื่อไฟล์
      </Label>
      <Label x={24} y={82} anchor="start" size={16} mono>
        &apos;leave-policy.txt&apos;
      </Label>

      <SketchRect seedKey="p39/source/bad" x={8} y={126} w={444} h={96} rounded stroke={danger} strokeWidth={2.2} fill={danger} />
      <Label x={24} y={154} anchor="start" size={15} mono>
        metadata.source
      </Label>
      <Label x={436} y={154} anchor="end" size={16} fill={danger} weight={600}>
        path เต็ม
      </Label>
      <Label x={24} y={192} anchor="start" size={15} mono>
        &apos;~/playground/lessons/39-load-documents/docs/…&apos;
      </Label>
    </Frame>
  );
}

/** A file read without an encoding is bytes, not text: the bytes of the first Thai word, then the text itself. */
export function Utf8() {
  const danger = roleColour('danger');
  const success = roleColour('success');
  return (
    <Frame name="utf8" width={460} height={280} labels="Buffer ของไบต์ไทย ลูกศร utf8 ข้อความไทยบรรทัดแรกของไฟล์นโยบายการลา">
      <SketchRect seedKey="p39/utf8/bytes" x={8} y={20} w={444} h={76} rounded stroke={danger} strokeWidth={2} />
      <Label x={24} y={58} anchor="start" size={16} mono>
        &lt;Buffer e0 b8 99 e0 b9 82 e0 b8 …&gt;
      </Label>
      <SketchArrow seedKey="p39/utf8/arrow" x1={230} y1={98} x2={230} y2={138} stroke={success} strokeWidth={2.2} />
      <Label x={246} y={118} anchor="start" size={16} mono fill={success}>
        utf8
      </Label>
      <SketchRect seedKey="p39/utf8/text" x={8} y={140} w={444} h={92} rounded stroke={success} strokeWidth={2.2} fill={success} />
      <Label x={24} y={186} anchor="start" size={16}>
        นโยบายการลาของบริษัท (ฉบับสมมติ)
      </Label>
    </Frame>
  );
}

const POLICY = [
  { name: 'expense-policy.txt', line: 'นโยบายค่าใช้จ่ายของบริษัท (ฉบับสมมติ)' },
  { name: 'leave-policy.txt', line: 'นโยบายการลาของบริษัท (ฉบับสมมติ)' },
  { name: 'remote-work.txt', line: 'นโยบายการทำงานจากที่บ้าน (ฉบับสมมติ)' },
];

/** The three real files of the chapter's docs/ folder: their names and their real first lines. */
export function ThreeDocs() {
  return (
    <Frame name="three-docs" width={460} height={320} labels="ไฟล์นโยบายสามไฟล์ ชื่อไฟล์และบรรทัดแรกของแต่ละไฟล์">
      {POLICY.map(({ name, line }, i) => (
        <SketchRect key={`doc-${i}`} seedKey={`p39/docs/${i}`} x={8} y={12 + i * 104} w={444} h={92} rounded stroke={INK} strokeWidth={1.6} />
      ))}
      {POLICY.map(({ name }, i) => (
        <Label key={`doc-name-${i}`} x={24} y={42 + i * 104} anchor="start" size={15} mono fill={MUTED}>
          {name}
        </Label>
      ))}
      {POLICY.map(({ line }, i) => (
        <Label key={`doc-line-${i}`} x={24} y={80 + i * 104} anchor="start" size={16}>
          {line}
        </Label>
      ))}
    </Frame>
  );
}
