// Drawings of Part 6: the row of provider cards the question walks along, one round of the loop as a flowchart,
// try nested twice against one loop for any number of providers, and the two shapes of a result.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchPath, SketchRect } from '../components';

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

const CARDS = [
  { name: 'groq', x: 16, center: 78 },
  { name: 'tokenme', x: 168, center: 230 },
  { name: 'ค่ายที่ 3', x: 320, center: 382 },
];
const CARD_Y = 96;
const CARD_W = 124;
const CARD_H = 112;
const MARK_Y = CARD_Y + 26;

/**
 * The providers as a row of cards with the question walking right: a red ✗ on the ones that failed, a ✓ on the one
 * that answered, and the answer dropping out of that card. `answered` is null when none of them answered.
 * `highlight="walk"` lights the arrows, `"stop"` names the card the walk never reaches; `marks` writes the reason a
 * card failed (a `429`) in its corner instead of the ✗.
 */
export function ProviderChain({ failed, answered, highlight, marks }: {
  failed: number[];
  answered: number | null;
  highlight?: 'walk' | 'stop';
  marks?: Record<number, string>;
}) {
  const danger = roleColour('danger');
  const success = roleColour('success');
  const accent = roleColour('accent');
  const walk = highlight === 'walk';
  const stop = highlight === 'stop';
  const answerX = answered === null ? null : CARDS[answered].center;
  return (
    <Frame name="provider-chain" width={460} height={330} labels="แถวการ์ดผู้ให้บริการ: groq ที่พังขึ้นกากบาทแดง, tokenme ที่ตอบได้ และค่ายที่ 3 ที่ยังไม่ถูกเรียก">
      <SketchRect seedKey="p6/chain/question" x={16} y={16} w={CARD_W} h={52} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={78} y={42}>
        คำถาม
      </Label>
      <SketchArrow seedKey="p6/chain/ask" x1={78} y1={70} x2={78} y2={92} stroke={INK} strokeWidth={2} />

      {CARDS.map((card, index) => {
        const failedHere = failed.includes(index);
        const answeredHere = answered === index;
        const ghost = index === CARDS.length - 1;
        const edge = failedHere ? danger : answeredHere ? success : ghost ? MUTED : INK;
        const taken = failed.includes(index) && (answered === null || answered > index);
        const markText = marks?.[index] ?? (failedHere ? '✗' : answeredHere ? '✓' : undefined);
        return (
          <g key={card.name}>
            <SketchRect
              seedKey={`p6/chain/card-${index}`}
              x={card.x}
              y={CARD_Y}
              w={CARD_W}
              h={CARD_H}
              rounded
              stroke={edge}
              strokeWidth={failedHere || answeredHere ? 2.6 : 1.8}
              fill={answeredHere ? success : undefined}
              dashed={ghost}
            />
            <Label x={card.center} y={CARD_Y + 66} mono={!ghost} fill={ghost ? MUTED : INK} size={ghost ? 15 : 17} weight={answeredHere ? 600 : undefined}>
              {card.name}
            </Label>
            {markText ? (
              <Label
                x={card.center + 40}
                y={MARK_Y}
                size={markText.length > 1 ? 15 : 19}
                mono={markText.length > 1}
                fill={failedHere ? danger : success}
                weight={700}
              >
                {markText}
              </Label>
            ) : null}
            {index < CARDS.length - 1 ? (
              <SketchArrow
                seedKey={`p6/chain/walk-${index}`}
                x1={card.x + CARD_W + 2}
                y1={CARD_Y + 56}
                x2={CARDS[index + 1].x - 2}
                y2={CARD_Y + 56}
                stroke={taken ? (walk ? accent : MUTED) : MUTED}
                strokeWidth={taken && walk ? 2.8 : taken ? 2 : 1.4}
                dashed={!taken}
              />
            ) : null}
          </g>
        );
      })}

      {stop ? (
        <Label x={CARDS[2].center} y={CARD_Y + CARD_H + 20} size={14} fill={MUTED}>
          ไม่ถูกเรียก
        </Label>
      ) : null}

      {answerX === null ? (
        <g>
          <SketchArrow seedKey="p6/chain/none" x1={CARDS[2].center} y1={CARD_Y + CARD_H + 2} x2={CARDS[2].center} y2={244} stroke={danger} strokeWidth={2} />
          <SketchRect seedKey="p6/chain/error" x={CARDS[2].center - CARD_W / 2} y={248} w={CARD_W} h={52} rounded stroke={danger} strokeWidth={2.2} dashed />
          <Label x={CARDS[2].center} y={274} fill={danger} weight={600}>
            error
          </Label>
        </g>
      ) : (
        <g>
          <SketchArrow seedKey="p6/chain/answer" x1={answerX} y1={CARD_Y + CARD_H + 2} x2={answerX} y2={244} stroke={success} strokeWidth={2.2} />
          <SketchRect seedKey="p6/chain/answer-box" x={answerX - CARD_W / 2} y={248} w={CARD_W} h={52} rounded stroke={success} strokeWidth={2.4} />
          <Label x={answerX} y={274} fill={success} weight={600}>
            คำตอบ
          </Label>
        </g>
      )}
    </Frame>
  );
}

/** One round of the fallback: call a provider, ask whether it answered, return, move to the next one, or throw at the end. */
export function FallbackFlow() {
  const danger = roleColour('danger');
  return (
    <Frame name="fallback-flow" width={460} height={308} labels="หนึ่งรอบของ fallback: เรียกค่ายหนึ่ง แล้วถามว่าสำเร็จไหม สำเร็จคืนผล ไม่สำเร็จไปค่ายถัดไป จนหมดแล้วโยน error">
      <SketchRect seedKey="p6/flow/call" x={114} y={14} w={200} h={46} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={214} y={37}>
        เรียกค่ายหนึ่ง
      </Label>
      <SketchArrow seedKey="p6/flow/to-question" x1={214} y1={62} x2={214} y2={74} stroke={INK} strokeWidth={2} />

      <SketchPath seedKey="p6/flow/question" d="M114,110 L214,76 L314,110 L214,144 Z" stroke={INK} strokeWidth={1.8} />
      <Label x={214} y={110}>
        สำเร็จไหม
      </Label>

      <SketchArrow seedKey="p6/flow/yes" x1={316} y1={110} x2={338} y2={110} stroke={INK} strokeWidth={2} />
      <Label x={327} y={94} size={14} fill={MUTED}>
        ใช่
      </Label>
      <SketchRect seedKey="p6/flow/return" x={344} y={86} w={108} h={48} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={398} y={110}>
        คืนผล
      </Label>

      <SketchArrow seedKey="p6/flow/no" x1={214} y1={146} x2={214} y2={166} stroke={INK} strokeWidth={2} />
      <Label x={228} y={156} anchor="start" size={14} fill={MUTED}>
        ไม่สำเร็จ
      </Label>
      <SketchRect seedKey="p6/flow/next" x={114} y={170} w={200} h={46} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={214} y={193}>
        ค่ายถัดไป
      </Label>

      <SketchPath seedKey="p6/flow/loop" d="M114,193 H64 V37" stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="p6/flow/loop-head" x1={64} y1={37} x2={110} y2={37} stroke={INK} strokeWidth={2} />
      <Label x={60} y={20} size={14} fill={MUTED}>
        วนกลับ
      </Label>

      <SketchArrow seedKey="p6/flow/none" x1={214} y1={218} x2={214} y2={244} stroke={danger} strokeWidth={2} />
      <Label x={228} y={230} anchor="start" size={14} fill={MUTED}>
        หมดแล้ว
      </Label>
      <SketchRect seedKey="p6/flow/error" x={114} y={248} w={200} h={48} rounded stroke={danger} strokeWidth={2.2} dashed />
      <Label x={214} y={272} fill={danger} weight={600}>
        โยน error
      </Label>
    </Frame>
  );
}

/** try nested twice (a third provider means a third layer) beside one loop that takes any number of providers. */
export function NestOrLoop() {
  const accent = roleColour('accent');
  const chips = [
    { label: 'groq', y: 88 },
    { label: 'tokenme', y: 132 },
    { label: '…', y: 176 },
  ];
  return (
    <Frame name="nest-or-loop" width={460} height={280} labels="ซ้าย: try ซ้อนสามชั้นเมื่อมีสามค่าย ขวา: loop เดียวที่รับได้ทุกจำนวนค่าย">
      <Label x={106} y={18} size={15} fill={MUTED}>
        try ซ้อน
      </Label>
      <Label x={346} y={18} size={15} fill={MUTED}>
        loop เดียว
      </Label>

      <SketchRect seedKey="p6/nest/outer" x={16} y={44} w={180} h={180} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={30} y={62} anchor="start" size={14} mono>
        try 1
      </Label>
      <SketchRect seedKey="p6/nest/middle" x={42} y={78} w={128} h={118} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={56} y={94} anchor="start" size={14} mono>
        try 2
      </Label>
      <SketchRect seedKey="p6/nest/inner" x={68} y={112} w={76} h={60} rounded stroke={MUTED} strokeWidth={1.6} dashed />
      <Label x={80} y={128} anchor="start" size={14} mono fill={MUTED}>
        try 3
      </Label>

      <SketchRect seedKey="p6/loop/box" x={248} y={44} w={196} h={180} rounded stroke={accent} strokeWidth={2.6} />
      <Label x={346} y={70} size={15} mono fill={accent} weight={600}>
        loop
      </Label>
      {chips.map((chip) => (
        <g key={chip.label}>
          <SketchRect seedKey={`p6/loop/chip-${chip.label}`} x={266} y={chip.y} w={160} h={36} rounded stroke={INK} strokeWidth={1.4} />
          <Label x={346} y={chip.y + 18} mono size={15}>
            {chip.label}
          </Label>
        </g>
      ))}

      <Label x={106} y={248} size={14} fill={MUTED}>
        ค่ายที่ 3 → ชั้นที่ 3
      </Label>
      <Label x={346} y={248} size={14} fill={MUTED}>
        กี่ค่ายก็หนึ่ง loop
      </Label>
    </Frame>
  );
}

/** A result that carries only the text (nobody can tell who answered) beside one that also carries usedProvider. */
export function WhoAnswered() {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  return (
    <Frame name="who-answered" width={460} height={270} labels="ซ้าย: ผลลัพธ์ที่มีแค่ text จึงไม่รู้ว่าใครตอบ ขวา: ผลลัพธ์ที่มี text กับ usedProvider">
      <SketchRect seedKey="p6/result/left" x={8} y={12} w={212} h={236} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={114} y={40} size={15} fill={MUTED}>
        คืนแค่ text
      </Label>
      <SketchRect seedKey="p6/result/text" x={28} y={64} w={172} h={48} rounded stroke={INK} strokeWidth={1.5} />
      <Label x={114} y={88} mono size={15}>
        text
      </Label>
      <Label x={114} y={152} size={30} fill={danger} weight={700}>
        ?
      </Label>
      <Label x={114} y={208} size={14} fill={danger}>
        ใครตอบ ไม่รู้
      </Label>

      <SketchRect seedKey="p6/result/right" x={240} y={12} w={212} h={236} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={346} y={40} size={15} fill={MUTED}>
        คืน text + usedProvider
      </Label>
      <SketchRect seedKey="p6/result/text2" x={260} y={64} w={172} h={48} rounded stroke={INK} strokeWidth={1.5} />
      <Label x={346} y={88} mono size={15}>
        text
      </Label>
      <SketchRect seedKey="p6/result/used" x={260} y={124} w={172} h={48} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
      <Label x={346} y={148} mono size={15} weight={600}>
        usedProvider
      </Label>
      <Label x={346} y={208} size={14} fill={success}>
        รู้ว่าใครตอบ
      </Label>
    </Frame>
  );
}
