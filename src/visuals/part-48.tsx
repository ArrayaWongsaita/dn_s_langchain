// Drawings of Part 48: the RAG pipeline with the data shape that leaves each stage, the question's two lanes meeting
// again at the prompt, and the answer traced back to the document line it was lifted from.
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

const STAGES = [
  { key: 'retriever', name: 'retriever', out: 'Document[]' },
  { key: 'join', name: 'joinDocs', out: 'string' },
  { key: 'prompt', name: 'ragPrompt', out: 'messages' },
  { key: 'model', name: 'model', out: 'AIMessage' },
  { key: 'parser', name: 'parser', out: 'string' },
];

/**
 * The pipeline top to bottom: question in, then one box per stage with the shape that leaves it on the right. `highlight`
 * lights the stage under discussion; `empty` shows a search that found nothing (`""`) and the answer the rule gives then.
 */
export function RagPipeline({ highlight, empty }: { highlight?: 'input' | 'retriever' | 'join' | 'tail'; empty?: boolean }) {
  const accent = roleColour('accent');
  const primary = roleColour('primary');
  const success = roleColour('success');
  const lit = (key: string) => highlight === key || (highlight === 'tail' && ['prompt', 'model', 'parser'].includes(key));
  const top = 42;
  const step = 62;
  const height = 46;
  const rowY = (index: number) => top + index * step;
  return (
    <Frame name="rag-pipeline" width={460} height={348} labels="คำถาม, retriever, joinDocs, ragPrompt, model, parser, Document[], string, messages, AIMessage">
      <Label x={12} y={18} anchor="start" size={16} fill={highlight === 'input' ? accent : MUTED} mono weight={highlight === 'input' ? 600 : undefined}>
        คำถาม · string
      </Label>

      {STAGES.map((stage, index) => {
        const y = rowY(index);
        const on = lit(stage.key);
        const noContext = empty && stage.key === 'join';
        const answer = empty && stage.key === 'parser';
        const shape = noContext ? '"" (ว่าง)' : answer ? 'ไม่ทราบ' : stage.out;
        return (
          <g key={stage.key}>
            <SketchRect seedKey={`p48/stage/${stage.key}`} x={12} y={y} w={176} h={height} rounded stroke={on ? accent : INK} strokeWidth={on ? 2.6 : 1.8} fill={on ? accent : undefined} />
            <Label x={100} y={y + height / 2} mono weight={on ? 600 : undefined}>
              {stage.name}
            </Label>
            <SketchArrow seedKey={`p48/out/${stage.key}`} x1={194} y1={y + height / 2} x2={216} y2={y + height / 2} stroke={on ? accent : primary} strokeWidth={2} />
            <Label x={226} y={y + height / 2} anchor="start" size={16} mono fill={noContext ? accent : answer ? success : on ? accent : MUTED} weight={on || noContext || answer ? 600 : undefined}>
              {shape}
            </Label>
            {index < STAGES.length - 1 ? (
              <SketchArrow seedKey={`p48/next/${stage.key}`} x1={100} y1={y + height} x2={100} y2={y + step} stroke={primary} strokeWidth={1.8} head={8} />
            ) : null}
          </g>
        );
      })}
    </Frame>
  );
}

/**
 * The question takes two lanes: the left one searches (a retriever gives back documents, not the question), the right one
 * passes the same question straight through, and the two meet in one object with both keys. `wrong` cuts the right lane.
 */
export function ForkedQuestion({ highlight, wrong }: { highlight?: 'retriever' | 'pass' | 'merge'; wrong?: boolean }) {
  const accent = roleColour('accent');
  const primary = roleColour('primary');
  const danger = roleColour('danger');
  const lit = (name: string) => highlight === name;
  const rightStroke = wrong ? danger : lit('pass') ? accent : INK;
  return (
    <Frame name="forked-question" width={460} height={300} labels="คำถาม, retriever, context, คำถามเดิม, question, context และ question, ragPrompt">
      <SketchRect seedKey="p48/fork/q" x={150} y={6} w={160} h={38} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={230} y={25} weight={600}>
        คำถาม
      </Label>
      <SketchLine seedKey="p48/fork/stem" x1={230} y1={44} x2={230} y2={62} stroke={primary} strokeWidth={2} />
      <SketchLine seedKey="p48/fork/left" x1={112} y1={62} x2={230} y2={62} stroke={primary} strokeWidth={2} />
      <SketchLine seedKey="p48/fork/right" x1={230} y1={62} x2={wrong ? 300 : 348} y2={62} stroke={wrong ? danger : primary} strokeWidth={2} dashed={wrong} />

      <SketchArrow seedKey="p48/fork/down-left" x1={112} y1={62} x2={112} y2={78} stroke={primary} strokeWidth={2} />
      <SketchRect seedKey="p48/fork/retriever" x={22} y={80} w={180} h={64} rounded stroke={lit('retriever') ? accent : INK} strokeWidth={lit('retriever') ? 2.6 : 1.8} fill={lit('retriever') ? accent : undefined} />
      <Label x={112} y={112} mono weight={lit('retriever') ? 600 : undefined}>
        retriever
      </Label>
      <Label x={112} y={162} mono size={15} fill={accent}>
        context
      </Label>
      <SketchArrow seedKey="p48/fork/into-left" x1={112} y1={172} x2={112} y2={192} stroke={primary} strokeWidth={2} />

      {wrong ? (
        <>
          <SketchLine seedKey="p48/fork/x1" x1={310} y1={54} x2={330} y2={70} stroke={danger} strokeWidth={2.8} />
          <SketchLine seedKey="p48/fork/x2" x1={310} y1={70} x2={330} y2={54} stroke={danger} strokeWidth={2.8} />
          <SketchRect seedKey="p48/fork/ghost" x={258} y={80} w={180} h={64} rounded stroke={MUTED} strokeWidth={1.6} dashed />
          <Label x={348} y={98} fill={MUTED}>
            คำถามเดิม
          </Label>
          <Label x={348} y={126} size={15} fill={MUTED}>
            ไม่ถูกแก้
          </Label>
          <Label x={348} y={162} mono size={15} fill={MUTED}>
            question
          </Label>
        </>
      ) : (
        <>
          <SketchArrow seedKey="p48/fork/down-right" x1={348} y1={62} x2={348} y2={78} stroke={primary} strokeWidth={2} />
          <SketchRect seedKey="p48/fork/pass" x={258} y={80} w={180} h={64} rounded stroke={rightStroke} strokeWidth={lit('pass') ? 2.6 : 1.8} fill={lit('pass') ? accent : undefined} />
          <Label x={348} y={98} weight={lit('pass') ? 600 : undefined}>
            คำถามเดิม
          </Label>
          <Label x={348} y={126} size={15} fill={lit('pass') ? INK : MUTED}>
            ไม่ถูกแก้
          </Label>
          <Label x={348} y={162} mono size={15} fill={accent}>
            question
          </Label>
          <SketchArrow seedKey="p48/fork/into-right" x1={348} y1={172} x2={348} y2={192} stroke={primary} strokeWidth={2} />
        </>
      )}

      <SketchRect seedKey="p48/fork/merge" x={90} y={196} w={280} h={52} rounded stroke={wrong ? danger : lit('merge') ? accent : INK} strokeWidth={wrong || lit('merge') ? 2.6 : 1.8} fill={lit('merge') ? accent : undefined} />
      <Label x={230} y={222} mono size={16} fill={wrong ? danger : INK} weight={wrong || lit('merge') ? 600 : undefined}>
        {wrong ? '{ context }' : '{ context, question }'}
      </Label>
      <SketchArrow seedKey="p48/fork/to-prompt" x1={230} y1={248} x2={230} y2={264} stroke={primary} strokeWidth={2} />
      <Label x={230} y={278} mono>
        ragPrompt
      </Label>
    </Frame>
  );
}

/** The answer is not the model's knowledge: the number sits in one line of one file, and that line was in the context. */
export function AnswerTraced() {
  const accent = roleColour('accent');
  const primary = roleColour('primary');
  return (
    <Frame name="answer-traced" width={460} height={286} labels="leave-policy.txt, การลาพักร้อนต้องยื่นคำขอล่วงหน้าอย่างน้อย 3 วันทำการ, 3 วันทำการ">
      <Label x={12} y={16} anchor="start" size={15} mono fill={MUTED}>
        leave-policy.txt · บรรทัดที่ 3
      </Label>
      <SketchRect seedKey="p48/trace/card" x={10} y={30} w={440} h={122} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={26} y={68} anchor="start" size={17}>
        การลาพักร้อนต้องยื่นคำขอ
      </Label>
      <SketchRect seedKey="p48/trace/lit" x={18} y={90} w={424} h={44} rounded stroke={accent} strokeWidth={1.6} fill={accent} />
      <Label x={26} y={112} anchor="start" size={17} weight={600}>
        ล่วงหน้าอย่างน้อย 3 วันทำการ
      </Label>

      <SketchArrow seedKey="p48/trace/down" x1={230} y1={156} x2={230} y2={186} stroke={primary} strokeWidth={2.2} />
      <SketchRect seedKey="p48/trace/answer" x={110} y={190} w={240} h={54} rounded stroke={accent} strokeWidth={2.6} fill={accent} />
      <Label x={230} y={217} size={20} weight={600}>
        3 วันทำการ
      </Label>
      <Label x={230} y={266} size={15} fill={MUTED}>
        คำตอบที่พิมพ์ออกมา
      </Label>
    </Frame>
  );
}
