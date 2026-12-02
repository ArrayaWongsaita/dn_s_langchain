// Drawings of Part 16: the pipe from an AIMessage through a parser to a string, the shortcut a learner reaches for
// instead, the other parsers that give another shape, and the two calls the first watchout compares.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchRect } from '../components';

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
 * The Part's one picture: `AIMessage` goes into a parser and a plain string comes out. `highlight` lights the part
 * under discussion (`message`, `parser`, `text`); `wrong="order"` adds the mistake of the second watchout — our own
 * question fed straight into the parser, without the model call in between.
 */
export function ParserPipe({ highlight, wrong }: { highlight?: 'message' | 'parser' | 'text'; wrong?: 'order' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const lit = (part: 'message' | 'parser' | 'text') => highlight === part;
  const skipped = wrong === 'order';
  const messageStroke = skipped ? MUTED : lit('message') ? accent : INK;

  return (
    <Frame name="parser-pipe" width={460} height={330} labels="AIMessage เข้าตัวแปลง StringOutputParser แล้วออกมาเป็น string">
      <SketchRect
        seedKey="p16/pipe/message"
        x={12}
        y={120}
        w={118}
        h={88}
        rounded
        stroke={messageStroke}
        strokeWidth={lit('message') ? 3 : 1.8}
        fill={lit('message') ? accent : undefined}
        dashed={skipped}
      />
      <Label x={71} y={151} mono fill={skipped ? MUTED : INK} weight={lit('message') ? 600 : undefined}>
        AIMessage
      </Label>
      <Label x={71} y={177} size={15} mono fill={MUTED}>
        object
      </Label>

      <SketchArrow
        seedKey="p16/pipe/arrow-in"
        x1={130}
        y1={164}
        x2={154}
        y2={164}
        stroke={skipped ? MUTED : lit('message') || lit('parser') ? accent : INK}
        strokeWidth={lit('message') || lit('parser') ? 2.6 : 1.8}
        dashed={skipped}
      />

      <SketchRect
        seedKey="p16/pipe/parser"
        x={154}
        y={120}
        w={196}
        h={88}
        rounded
        stroke={lit('parser') ? accent : INK}
        strokeWidth={lit('parser') ? 3 : 1.8}
        fill={lit('parser') ? accent : undefined}
      />
      <Label x={252} y={164} mono fill={lit('parser') ? accent : INK} weight={lit('parser') ? 600 : undefined}>
        StringOutputParser
      </Label>

      <SketchArrow
        seedKey="p16/pipe/arrow-out"
        x1={350}
        y1={164}
        x2={372}
        y2={164}
        stroke={lit('parser') || lit('text') ? accent : INK}
        strokeWidth={lit('parser') || lit('text') ? 2.6 : 1.8}
      />

      <SketchRect
        seedKey="p16/pipe/text"
        x={372}
        y={120}
        w={76}
        h={88}
        rounded
        stroke={lit('text') ? accent : INK}
        strokeWidth={lit('text') ? 3 : 1.8}
        fill={lit('text') ? accent : undefined}
      />
      <Label x={410} y={151} mono fill={lit('text') ? accent : INK} weight={lit('text') ? 600 : undefined}>
        &quot;hi&quot;
      </Label>
      <Label x={410} y={177} size={15} mono fill={MUTED}>
        string
      </Label>

      {skipped ? (
        <g>
          <SketchRect seedKey="p16/pipe/question" x={154} y={252} w={196} h={60} rounded stroke={danger} strokeWidth={2.6} fill={danger} />
          <Label x={252} y={282} size={15} mono fill={INK} weight={600}>
            &quot;ตอบคำเดียวว่า hi&quot;
          </Label>
          <SketchArrow seedKey="p16/pipe/arrow-wrong" x1={252} y1={252} x2={252} y2={214} stroke={danger} strokeWidth={2.6} />
          <Label x={262} y={233} size={15} fill={danger} anchor="start">
            ไม่ผ่านโมเดล
          </Label>
        </g>
      ) : null}
    </Frame>
  );
}

/**
 * `.content` next to the parser: both end at the same string, but the shortcut is one dead line while the parser is a
 * piece of the pipe that can be swapped and extended (chapter 17).
 */
export function WhyParser() {
  const accent = roleColour('accent');
  return (
    <Frame name="why-parser" width={460} height={330} labels="แถวบน message.content ไปถึง string เลย, แถวล่าง AIMessage ผ่าน parser แล้วได้ string เหมือนกัน">
      <SketchRect seedKey="p16/why/msg-1" x={12} y={64} w={116} h={76} rounded stroke={MUTED} strokeWidth={1.6} dashed />
      <Label x={70} y={102} size={15} mono fill={MUTED}>
        AIMessage
      </Label>
      <SketchArrow seedKey="p16/why/a1" x1={128} y1={102} x2={152} y2={102} stroke={MUTED} strokeWidth={1.6} dashed />
      <SketchRect seedKey="p16/why/content" x={152} y={64} w={178} h={76} rounded stroke={MUTED} strokeWidth={1.6} dashed />
      <Label x={241} y={102} size={15} mono fill={MUTED}>
        message.content
      </Label>
      <SketchArrow seedKey="p16/why/a2" x1={330} y1={102} x2={354} y2={102} stroke={MUTED} strokeWidth={1.6} dashed />
      <SketchRect seedKey="p16/why/out-1" x={354} y={64} w={94} h={76} rounded stroke={MUTED} strokeWidth={1.6} dashed />
      <Label x={401} y={102} size={15} mono fill={MUTED}>
        &quot;hi&quot;
      </Label>

      <SketchRect seedKey="p16/why/msg-2" x={12} y={202} w={116} h={76} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={70} y={240} size={15} mono>
        AIMessage
      </Label>
      <SketchArrow seedKey="p16/why/a3" x1={128} y1={240} x2={152} y2={240} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="p16/why/parser" x={152} y={202} w={178} h={76} rounded stroke={accent} strokeWidth={2.8} fill={accent} />
      <Label x={241} y={240} mono fill={accent} weight={600}>
        parser
      </Label>
      <SketchArrow seedKey="p16/why/a4" x1={330} y1={240} x2={354} y2={240} stroke={accent} strokeWidth={2.4} />
      <SketchRect seedKey="p16/why/out-2" x={354} y={202} w={94} h={76} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={401} y={240} size={15} mono>
        &quot;hi&quot;
      </Label>
    </Frame>
  );
}

/** The same pipe, three parsers: the one of this chapter gives a string, the two of the next chapters an object. */
export function OtherParsers() {
  const accent = roleColour('accent');
  const rows = [
    { key: 'string', name: 'StringOutputParser', out: 'string', chapter: 'บทนี้', lit: true },
    { key: 'json', name: 'JsonOutputParser', out: 'object', chapter: 'บท 18', lit: false },
    { key: 'structured', name: 'StructuredOutputParser', out: 'object', chapter: 'บท 19', lit: false },
  ];
  return (
    <Frame name="other-parsers" width={460} height={330} labels="สามตัวแปลง: StringOutputParser ให้ string, JsonOutputParser ให้ object, StructuredOutputParser ให้ object ตาม schema">
      {rows.map((row, index) => {
        const y = 54 + index * 80;
        return (
          <g key={row.key}>
            <SketchRect
              seedKey={`p16/others/${row.key}`}
              x={12}
              y={y}
              w={240}
              h={54}
              rounded
              stroke={row.lit ? accent : INK}
              strokeWidth={row.lit ? 2.8 : 1.8}
              fill={row.lit ? accent : undefined}
            />
            <Label x={132} y={y + 27} size={15} mono fill={row.lit ? accent : INK} weight={row.lit ? 600 : undefined}>
              {row.name}
            </Label>
            <SketchArrow seedKey={`p16/others/arrow/${row.key}`} x1={252} y1={y + 27} x2={278} y2={y + 27} stroke={row.lit ? accent : INK} strokeWidth={row.lit ? 2.4 : 1.6} />
            <Label x={286} y={y + 27} size={15} mono anchor="start" fill={MUTED}>
              {row.out}
            </Label>
            <Label x={448} y={y + 27} size={15} anchor="end" fill={row.lit ? accent : MUTED}>
              {row.chapter}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

/** The first watchout: one word decides between a parser and a `TypeError`. */
export function NewCall() {
  const success = roleColour('success');
  const danger = roleColour('danger');
  return (
    <Frame name="new-call" width={460} height={330} labels="เทียบบรรทัดที่ถูก new StringOutputParser() กับบรรทัดที่ผิด StringOutputParser() ที่ได้ TypeError">
      <SketchRect seedKey="p16/new/right" x={12} y={52} w={436} h={92} rounded stroke={success} strokeWidth={2.4} />
      <Label x={30} y={84} mono anchor="start" fill={success} weight={600}>
        new
      </Label>
      <Label x={78} y={84} mono anchor="start">
        StringOutputParser()
      </Label>
      <Label x={30} y={116} size={15} anchor="start" fill={success}>
        ได้ตัวแปลง
      </Label>

      <Label x={230} y={166} size={15} fill={MUTED}>
        ต่างกันคำเดียว
      </Label>

      <SketchRect seedKey="p16/new/wrong" x={12} y={192} w={436} h={92} rounded stroke={danger} strokeWidth={2.4} />
      <Label x={30} y={224} mono anchor="start">
        StringOutputParser()
      </Label>
      <Label x={30} y={256} size={15} mono anchor="start" fill={danger}>
        TypeError: cannot be invoked without &apos;new&apos;
      </Label>
    </Frame>
  );
}
