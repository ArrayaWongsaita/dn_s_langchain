// Drawings of Part 27: the agent's loop (model ⇄ tools, and the one way out), chapter 26's hand-written steps beside
// the one call that replaces them, the state a run returns (four messages, the last one the answer), and two tool
// cards whose descriptions decide which one is picked.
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

type Lit = 'model' | 'ask' | 'run' | 'answer';

/**
 * The topic's one picture: the loop the agent runs. A question goes into the model, the model asks for a tool, the
 * tool's result comes back, and the loop turns again — the only way out is the model answering instead of asking.
 * `highlight` lights the part a slide is about; `limit` is the mistake of a loop that never takes the way out.
 */
export function AgentLoop({ highlight, limit }: { highlight?: Lit; limit?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const modelLit = !limit && highlight === 'model';
  const runLit = !limit && highlight === 'run';
  const askLit = !limit && highlight === 'ask';
  const answerLit = !limit && highlight === 'answer';
  const exit = limit ? danger : answerLit ? accent : INK;
  return (
    <Frame name={limit ? 'agent-loop-limit' : 'agent-loop'} width={460} height={330} labels="ลูปของ agent: โมเดลกับเครื่องมือส่งงานถึงกัน ทางออกเดียวคือตอนที่โมเดลตอบ">
      <SketchRect
        seedKey="p27/loop/model"
        x={120}
        y={30}
        w={230}
        h={64}
        rounded
        stroke={modelLit ? accent : INK}
        strokeWidth={modelLit ? 2.8 : 1.6}
        fill={modelLit ? accent : undefined}
      />
      <Label x={235} y={62} weight={modelLit ? 600 : undefined}>
        โมเดล
      </Label>
      <SketchRect
        seedKey="p27/loop/tools"
        x={120}
        y={200}
        w={230}
        h={64}
        rounded
        stroke={runLit ? accent : INK}
        strokeWidth={runLit ? 2.8 : 1.6}
        fill={runLit ? accent : undefined}
      />
      <Label x={235} y={232} weight={runLit ? 600 : undefined}>
        เครื่องมือ
      </Label>
      <SketchArrow seedKey="p27/loop/down" x1={200} y1={96} x2={200} y2={196} stroke={askLit ? accent : INK} strokeWidth={askLit ? 2.6 : 1.6} />
      <Label x={186} y={146} anchor="end" fill={askLit ? accent : INK} weight={askLit ? 600 : undefined}>
        ขอเรียกเครื่องมือ
      </Label>
      <SketchArrow seedKey="p27/loop/up" x1={270} y1={198} x2={270} y2={98} stroke={INK} strokeWidth={1.6} />
      <Label x={284} y={146} anchor="start">
        ผลของเครื่องมือ
      </Label>
      <SketchArrow seedKey="p27/loop/out" x1={350} y1={62} x2={372} y2={62} stroke={exit} strokeWidth={answerLit ? 2.6 : 1.8} dashed={limit} />
      <Label x={382} y={62} anchor="start" fill={limit ? MUTED : answerLit ? accent : INK} weight={answerLit ? 600 : undefined}>
        คำตอบ
      </Label>
      {limit ? (
        <g>
          <SketchLine seedKey="p27/loop/cross/a" x1={354} y1={54} x2={368} y2={70} stroke={danger} strokeWidth={2.4} />
          <SketchLine seedKey="p27/loop/cross/b" x1={368} y1={54} x2={354} y2={70} stroke={danger} strokeWidth={2.4} />
          <Label x={230} y={300} fill={danger} weight={600}>
            ครบ 25 ขั้นแล้วยังไม่ตอบ
          </Label>
        </g>
      ) : null}
    </Frame>
  );
}

const HAND_STEPS = ['bindTools', 'model.invoke', 'รันเครื่องมือเอง', 'ToolMessage → invoke'];

/** Chapter 26's four hand-written steps on the left, the one `createAgent` call that replaces them on the right. */
export function HandVsCall() {
  return (
    <Frame name="hand-vs-call" width={460} height={330} labels="ซ้าย: บท 26 เขียนเองสี่ขั้น bindTools, model.invoke, รันเครื่องมือเอง, ToolMessage แล้ว invoke อีกครั้ง; ขวา: บท 27 เรียก createAgent ครั้งเดียว">
      <Label x={8} y={20} anchor="start" fill={MUTED}>
        บท 26 · เขียนเอง 4 ขั้น
      </Label>
      <Label x={452} y={20} anchor="end" fill={MUTED}>
        บท 27 · ครั้งเดียว
      </Label>
      {HAND_STEPS.map((step, index) => {
        const y = 40 + index * 64;
        return (
          <g key={step}>
            <SketchRect seedKey={`p27/hand/${index}`} x={8} y={y} w={216} h={52} rounded stroke={MUTED} strokeWidth={1.4} />
            <Label x={116} y={y + 26} mono={index !== 2}>
              {step}
            </Label>
          </g>
        );
      })}
      <SketchArrow seedKey="p27/hand/arrow" x1={232} y1={162} x2={262} y2={162} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="p27/hand/call" x={270} y={110} w={182} h={104} rounded stroke={roleColour('accent')} strokeWidth={2.8} fill={roleColour('accent')} />
      <Label x={361} y={148} mono weight={600}>
        createAgent
      </Label>
      <Label x={361} y={178} mono size={15}>
        (model, tools)
      </Label>
    </Frame>
  );
}

type Card = { type: string; value: string; mono?: boolean };

const CARDS: Card[] = [
  { type: 'Human', value: '12 บวก 30 ได้เท่าไร' },
  { type: 'AI · tool_calls', value: 'add { a: 12, b: 30 }', mono: true },
  { type: 'Tool', value: '"42"', mono: true },
  { type: 'AI · คำตอบ', value: '12 บวก 30 เท่ากับ 42 ครับ' },
];

/**
 * The state a run returns, its four messages in order. `highlight` lights one position: 0 is the question we sent in,
 * 3 the answer the model wrote last. `label` is the line above the list.
 */
export function State({ highlight, label = 'result.messages' }: { highlight?: number; label?: string }) {
  const accent = roleColour('accent');
  return (
    <Frame name="agent-state" width={460} height={330} labels={`state ที่ได้กลับมา: messages สี่ใบ [0] Human [1] AI ขอเรียก add [2] Tool 42 [3] AI ตอบ`}>
      <Label x={8} y={16} anchor="start" mono fill={MUTED}>
        {label}
      </Label>
      {CARDS.map((card, index) => {
        const y = 36 + index * 70;
        const lit = highlight === index;
        return (
          <g key={card.type}>
            <Label x={48} y={y + 28} anchor="end" mono fill={MUTED}>
              {`[${index}]`}
            </Label>
            <SketchRect
              seedKey={`p27/state/${index}`}
              x={60}
              y={y}
              w={392}
              h={58}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.8 : 1.6}
              fill={lit ? accent : undefined}
            />
            <Label x={76} y={y + 18} anchor="start" fill={lit ? INK : MUTED} weight={lit ? 600 : undefined}>
              {card.type}
            </Label>
            <Label x={76} y={y + 44} anchor="start" mono={card.mono} weight={lit ? 600 : undefined}>
              {card.value}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

const VAGUE = 'คำนวณเลข';

/**
 * Two tool cards and the question "12 × 30". `mode="clear"` is the right way, where each description says what its
 * tool does and the arrow lands on multiply; `"vague"` is the mistake, where both say the same thing and the arrow
 * lands on add.
 */
export function ToolPick({ mode = 'vague' }: { mode?: 'vague' | 'clear' }) {
  const danger = roleColour('danger');
  const success = roleColour('success');
  const clear = mode === 'clear';
  const colour = clear ? success : danger;
  const cards = [
    { key: 'add', x: 8, name: 'add', description: clear ? 'บวกเลขสองจำนวน' : VAGUE },
    { key: 'multiply', x: 240, name: 'multiply', description: clear ? 'คูณเลขสองจำนวน' : VAGUE },
  ];
  const chosen = clear ? 1 : 0;
  const at = cards[chosen].x + 106;
  return (
    <Frame name={clear ? 'tool-pick-clear' : 'tool-pick-vague'} width={460} height={262} labels={clear ? 'คำถาม 12 คูณ 30 วิ่งไปที่ multiply เพราะ description บอกว่าคูณ' : 'คำถาม 12 คูณ 30 วิ่งไปที่ add เพราะ description ของสองเครื่องมือเขียนว่า คำนวณเลข เหมือนกัน'}>
      <SketchRect seedKey="p27/pick/question" x={8} y={8} w={444} h={46} rounded stroke={INK} />
      <Label x={230} y={31} mono>
        ถาม: 12 × 30 ได้เท่าไร
      </Label>
      {cards.map((card, index) => (
        <g key={card.key}>
          <SketchRect
            seedKey={`p27/pick/card/${card.key}`}
            x={card.x}
            y={96}
            w={212}
            h={112}
            rounded
            stroke={index === chosen ? colour : INK}
            strokeWidth={index === chosen ? 2.8 : 1.6}
            fill={index === chosen ? colour : undefined}
          />
          <Label x={card.x + 16} y={130} anchor="start" mono weight={600}>
            {card.name}
          </Label>
          <Label x={card.x + 16} y={176} anchor="start">
            {card.description}
          </Label>
        </g>
      ))}
      <SketchArrow seedKey="p27/pick/arrow" x1={at} y1={56} x2={at} y2={90} stroke={colour} strokeWidth={2.4} />
      <Label x={at} y={236} fill={colour} weight={600}>
        {clear ? 'เลือกถูก' : 'เลือกผิด'}
      </Label>
    </Frame>
  );
}
