// Drawings of Part 15: the ladder of messages that leads the model from examples to the real question, the same
// review answered before and after the examples, and how the number of example pairs grows the input tokens.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label({ x, y, children, size = 15, fill = INK, anchor = 'middle', mono = false, weight }: {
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

// The messages of `example()` on the branch main, in the order the lesson sends them.
const SYSTEM_FIRST = 'จัดหมวดความรู้สึกของรีวิว';
const SYSTEM_SECOND = 'ตอบเป็นคำเดียว: positive หรือ negative';
const EXAMPLE_ONE_IN = 'สินค้าดีมาก ประทับใจ';
const EXAMPLE_ONE_OUT = 'positive';
const EXAMPLE_TWO_IN = 'ของเสีย ใช้ไม่ได้เลย';
const EXAMPLE_TWO_OUT = 'negative';
const REAL_QUESTION = 'ซื้อมาแล้วผิดหวังมาก';
const REPLY = 'negative';

// A contradictory second pair: the first pair's sentence again, answered the other way round.
const CONTRADICT_IN = 'สินค้าดีมาก ประทับใจ';
// A pair in the wrong shape: a sentence, although the system message asks for one word.
const LONG_ONE_OUT = 'รีวิวนี้เป็นเชิงบวก';
const LONG_TWO_OUT = 'รีวิวนี้เป็นเชิงลบ';

type Highlight = 'examples' | 'pair' | 'real';
type Wrong = 'contradict' | 'format';

const ROWS = [
  { key: 'system', at: 8, height: 56, role: 'system' },
  { key: 'in1', at: 76, height: 36, role: 'human' },
  { key: 'out1', at: 120, height: 36, role: 'ai' },
  { key: 'in2', at: 164, height: 36, role: 'human' },
  { key: 'out2', at: 208, height: 36, role: 'ai' },
  { key: 'real', at: 252, height: 36, role: 'human' },
  { key: 'reply', at: 310, height: 36, role: 'ai' },
];

/** Which rows a highlight lights: a pair is two rows, the examples are both pairs, the real question is the last two. */
function isLit(key: string, highlight?: Highlight): boolean {
  if (highlight === 'pair') return key === 'in1' || key === 'out1';
  if (highlight === 'examples') return ['in1', 'out1', 'in2', 'out2'].includes(key);
  if (highlight === 'real') return key === 'real' || key === 'reply';
  return false;
}

/**
 * The Part's one picture: system, the two example pairs (human then ai each), the real question, and the reply the
 * model writes after it. `highlight` lights the part a slide is about; `wrong="contradict"` answers the first pair's
 * sentence the other way in the second pair, `wrong="format"` answers both pairs with a sentence.
 */
export function MessageLadder({ highlight, wrong }: { highlight?: Highlight; wrong?: Wrong }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  const answerOne = wrong === 'format' ? LONG_ONE_OUT : EXAMPLE_ONE_OUT;
  const answerTwo = wrong === 'format' ? LONG_TWO_OUT : EXAMPLE_TWO_OUT;
  const questionTwo = wrong === 'contradict' ? CONTRADICT_IN : EXAMPLE_TWO_IN;
  const answersWrong = Boolean(wrong);

  return (
    <Frame
      name="message-ladder"
      width={460}
      height={360}
      labels="messages หกใบ: system, คำถามและคำตอบคู่ที่หนึ่ง, คำถามและคำตอบคู่ที่สอง, คำถามจริง และคำตอบที่โมเดลเขียนต่อท้าย"
    >
      {ROWS.map((row) => {
        const lit = isLit(row.key, highlight);
        const dashed = row.key === 'reply';
        return (
          <SketchRect
            key={row.key}
            seedKey={`p15/ladder/${row.key}`}
            x={70}
            y={row.at}
            w={382}
            h={row.height}
            rounded
            dashed={dashed}
            stroke={lit ? accent : INK}
            strokeWidth={lit ? 2.8 : 1.6}
            fill={lit ? accent : undefined}
          />
        );
      })}

      {ROWS.map((row) => (
        <Label key={`role-${row.key}`} x={36} y={row.at + row.height / 2} size={12} mono fill={MUTED}>
          {row.role}
        </Label>
      ))}

      <Label x={82} y={28} size={14} anchor="start">
        {SYSTEM_FIRST}
      </Label>
      <Label x={82} y={50} size={14} anchor="start">
        {SYSTEM_SECOND}
      </Label>

      <Label x={82} y={94} size={15} anchor="start">
        {EXAMPLE_ONE_IN}
      </Label>
      <Label x={82} y={138} size={15} anchor="start" mono={!answersWrong || wrong === 'contradict'} fill={answersWrong ? danger : INK}>
        {answerOne}
      </Label>
      <Label x={82} y={182} size={15} anchor="start">
        {questionTwo}
      </Label>
      <Label x={82} y={226} size={15} anchor="start" mono={wrong !== 'format'} fill={answersWrong ? danger : INK}>
        {answerTwo}
      </Label>
      <Label x={82} y={270} size={15} anchor="start">
        {REAL_QUESTION}
      </Label>

      {wrong === 'contradict' ? (
        <Label x={424} y={182} size={12} fill={danger} anchor="end">
          คำถามเดียวกัน
        </Label>
      ) : null}
      {wrong === 'contradict' ? (
        <Label x={424} y={226} size={12} fill={danger} anchor="end">
          คำตอบกลับด้าน
        </Label>
      ) : null}
      {wrong === 'format' ? (
        <Label x={424} y={226} size={12} fill={danger} anchor="end">
          ตอบเป็นประโยค
        </Label>
      ) : null}

      <SketchArrow seedKey="p15/ladder/arrow" x1={110} y1={290} x2={110} y2={306} stroke={isLit('reply', highlight) ? accent : INK} strokeWidth={1.8} />

      <Label x={82} y={328} size={15} anchor="start" mono={!wrong} weight={isLit('reply', highlight) ? 600 : undefined}>
        {wrong ? '?' : REPLY}
      </Label>
      <Label x={424} y={328} size={12} fill={isLit('reply', highlight) ? accent : MUTED} anchor="end">
        {wrong ? 'เดา' : 'คำตอบที่ได้'}
      </Label>
    </Frame>
  );
}

/**
 * The same review asked twice, in the order `example()` asks it: the first call with no example pair, the second with
 * two. The review card sits on top, and the two answers follow as the first and the second attempt.
 */
export function AnswersBeforeAfter() {
  const accent = roleColour('accent');
  return (
    <Frame
      name="answers-before-after"
      width={460}
      height={330}
      labels="รีวิว ซื้อมาแล้วผิดหวังมาก ครั้งที่หนึ่งไม่มีตัวอย่าง ได้คำตอบยาวที่ถูกตัด ครั้งที่สองมีสองคู่ ได้ negative"
    >
      <SketchRect seedKey="p15/answers/review" x={12} y={8} w={436} h={46} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={28} y={31} size={13} fill={MUTED} anchor="start">
        รีวิว
      </Label>
      <Label x={78} y={31} size={16} anchor="start">
        ซื้อมาแล้วผิดหวังมาก
      </Label>

      <SketchArrow seedKey="p15/answers/arrow" x1={230} y1={56} x2={230} y2={74} stroke={INK} strokeWidth={1.6} />

      <SketchRect seedKey="p15/answers/plain" x={12} y={78} w={436} h={116} rounded stroke={MUTED} strokeWidth={1.6} />
      <Label x={28} y={102} size={13} fill={MUTED} anchor="start">
        ครั้งที่ 1 · ไม่มีตัวอย่าง
      </Label>
      <Label x={28} y={128} size={14} anchor="start">
        ความรู้สึกหลักของรีวิวนี้คือ
      </Label>
      <Label x={28} y={152} size={14} anchor="start" weight={600}>
        เชิงลบ (Negative)
      </Label>
      <Label x={28} y={176} size={12} fill={MUTED} anchor="start">
        ตอบต่ออีกหลายบรรทัด จนชน maxTokens 30
      </Label>

      <SketchRect seedKey="p15/answers/few" x={12} y={212} w={436} h={88} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
      <Label x={28} y={234} size={13} fill={accent} anchor="start" weight={600}>
        ครั้งที่ 2 · มีตัวอย่าง 2 คู่
      </Label>
      <Label x={230} y={272} size={26} mono fill={accent} weight={700}>
        negative
      </Label>

      <Label x={230} y={318} size={12} fill={MUTED}>
        คำตอบของโมเดลทั้งสองครั้ง
      </Label>
    </Frame>
  );
}

/** How many example pairs: every pair is sent every time, while 2 to 5 pairs are usually enough. */
export function ExampleCount() {
  const accent = roleColour('accent');
  const warning = roleColour('warning');
  const rows = [
    { at: 40, count: '0 คู่', note: 'โมเดลเดารูปแบบเอง', bar: 0, colour: MUTED },
    { at: 122, count: '3 คู่', note: 'มักพอ', bar: 70, colour: accent },
    { at: 204, count: '10 คู่', note: 'ได้ไม่คุ้ม token', bar: 232, colour: warning },
  ];
  return (
    <Frame name="example-count" width={460} height={264} labels="ศูนย์คู่ให้โมเดลเดารูปแบบเอง สามคู่มักพอ สิบคู่ได้คำตอบไม่คุ้ม token ที่เพิ่มขึ้น">
      <Label x={16} y={16} size={12} fill={MUTED} anchor="start">
        คู่ตัวอย่าง
      </Label>
      <Label x={444} y={16} size={12} fill={MUTED} anchor="end">
        token ขาเข้า
      </Label>
      <SketchLine seedKey="p15/count/base" x1={210} y1={34} x2={210} y2={246} stroke={MUTED} strokeWidth={1.2} />

      {rows.map((item) => (
        <g key={item.count}>
          <Label x={16} y={item.at + 14} size={17} mono anchor="start">
            {item.count}
          </Label>
          <Label x={16} y={item.at + 40} size={13} fill={MUTED} anchor="start">
            {item.note}
          </Label>
          {item.bar === 0 ? null : (
            <SketchRect seedKey={`p15/count/bar/${item.count}`} x={210} y={item.at} w={item.bar} h={18} stroke={item.colour} strokeWidth={1.8} fill={item.colour} fillStyle="hachure" />
          )}
        </g>
      ))}
    </Frame>
  );
}
