// Drawings of Part 3: the message list as a stack of chat cards, one card opened into its two fields,
// the cards against their JSON, the same question with and without a system card, and the role names the API accepts.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

const SYSTEM_TEXT = '"คุณคือโจรสลัด ตอบสั้นๆ…"';
const USER_TEXT = '"ตอบสั้นๆ: ฟ้าสีอะไร"';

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

/** One chat card: a role badge on top and the message under it. The shape every picture of this Part is built from. */
function Card({ seed, x, y, w, h, role, content, stroke = INK, strokeWidth = 1.6, fill, contentFill = INK, badgeSize = 12, contentSize = 13 }: {
  seed: string;
  x: number;
  y: number;
  w: number;
  h: number;
  role: string;
  content: string;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
  contentFill?: string;
  badgeSize?: number;
  contentSize?: number;
}) {
  const badgeW = 24 + role.length * badgeSize * 0.63;
  const badgeH = badgeSize + 14;
  return (
    <g>
      <SketchRect seedKey={`${seed}/card`} x={x} y={y} w={w} h={h} rounded stroke={stroke} strokeWidth={strokeWidth} fill={fill} />
      <SketchRect seedKey={`${seed}/badge`} x={x + 14} y={y + 12} w={badgeW} h={badgeH} rounded stroke={stroke} strokeWidth={1.2} />
      <Label x={x + 14 + badgeW / 2} y={y + 12 + badgeH / 2} size={badgeSize} mono>
        {role}
      </Label>
      <Label x={x + 14} y={y + h - 24} anchor="start" size={contentSize} fill={contentFill}>
        {content}
      </Label>
    </g>
  );
}

/**
 * The message list as cards on their way to the model. Props: one card only (`only="user"`, the recap of chapter 01),
 * an empty dashed card above it (`ghost`), the card a slide is about (`highlight`), numbered order (`numbers`),
 * or the beginner's wrong order (`wrong="order"`).
 */
export function CardsToModel({ only, ghost, highlight, numbers, wrong }: {
  only?: 'user';
  ghost?: boolean;
  highlight?: 'system' | 'user';
  numbers?: boolean;
  wrong?: 'order';
}) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const lit = (card: 'system' | 'user') => highlight === card;
  const cardX = numbers ? 40 : 10;
  const cardW = numbers ? 240 : 268;
  const modelX = 386;
  const modelY = 116;

  const cards: { key: 'system' | 'user'; y: number; n: number }[] = only === 'user'
    ? [{ key: 'user', y: ghost ? 180 : 96, n: 1 }]
    : wrong === 'order'
      ? [{ key: 'user', y: 16, n: 1 }, { key: 'system', y: 144, n: 2 }]
      : [{ key: 'system', y: 16, n: 1 }, { key: 'user', y: 144, n: 2 }];
  const lowest = Math.max(...cards.map((card) => card.y)) + 112;

  return (
    <Frame name="cards-to-model" width={520} height={330} labels="messages เป็นกองการ์ด role system กับ user, ลูกศรส่งไป, โมเดล">
      {ghost ? (
        <g>
          <SketchRect seedKey="p3/cards/ghost" x={cardX} y={68} w={cardW} h={96} rounded stroke={MUTED} strokeWidth={1.6} dashed />
          <Label x={cardX + cardW / 2} y={116} size={26} fill={MUTED}>
            ?
          </Label>
        </g>
      ) : null}

      {cards.map((card) => (
        <Card
          key={card.key}
          seed={`p3/cards/${card.key}`}
          x={cardX}
          y={card.y}
          w={cardW}
          h={112}
          role={card.key === 'system' ? 'role: "system"' : 'role: "user"'}
          content={card.key === 'system' ? SYSTEM_TEXT : USER_TEXT}
          stroke={wrong === 'order' && card.key === 'system' ? danger : lit(card.key) ? accent : INK}
          strokeWidth={wrong === 'order' && card.key === 'system' ? 2.6 : lit(card.key) ? 2.6 : 1.6}
          fill={lit(card.key) ? accent : undefined}
        />
      ))}

      {numbers
        ? cards.map((card) => (
            <g key={`${card.key}-n`}>
              <SketchRect seedKey={`p3/cards/n${card.n}`} x={cardX - 34} y={card.y + 42} w={26} h={26} rounded stroke={INK} strokeWidth={1.4} />
              <Label x={cardX - 21} y={card.y + 55} size={14} mono>
                {card.n}
              </Label>
            </g>
          ))
        : null}

      <SketchArrow seedKey="p3/cards/arrow" x1={cardX + cardW + 8} y1={170} x2={modelX - 10} y2={170} stroke={INK} strokeWidth={2} />
      <Label x={(cardX + cardW + modelX) / 2} y={148} size={13} fill={MUTED}>
        ส่งไป
      </Label>
      <SketchRect seedKey="p3/cards/model" x={modelX} y={modelY} w={122} h={104} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={modelX + 61} y={modelY + 52} size={16}>
        โมเดล
      </Label>

      <Label x={cardX + cardW / 2} y={lowest + 26} size={13} fill={wrong === 'order' ? danger : MUTED} mono={wrong !== 'order'}>
        {wrong === 'order' ? 'system อยู่ล่างสุด' : 'messages'}
      </Label>
    </Frame>
  );
}

/** One message opened up: the two fields `role` and `content`, with the field a slide is about marked. */
export function MessageCloseup({ highlight }: { highlight?: 'role' | 'content' }) {
  const accent = roleColour('accent');
  const lit = (field: 'role' | 'content') => highlight === field;
  return (
    <Frame name="message-closeup" width={460} height={320} labels="ข้อความหนึ่งใบมีสองช่อง: role กับ content">
      <SketchRect seedKey="p3/closeup/card" x={14} y={24} w={432} h={272} rounded stroke={INK} strokeWidth={1.8} />
      <SketchLine seedKey="p3/closeup/divider" x1={32} y1={156} x2={428} y2={156} stroke={MUTED} strokeWidth={1.2} dashed />

      <Label x={32} y={62} anchor="start" size={13} fill={MUTED} mono>
        role
      </Label>
      <SketchRect seedKey="p3/closeup/pill" x={32} y={80} w={180} h={36} rounded stroke={lit('role') ? accent : INK} strokeWidth={lit('role') ? 2.6 : 1.4} fill={lit('role') ? accent : undefined} />
      <Label x={122} y={98} size={15} mono weight={lit('role') ? 600 : undefined}>
        &quot;system&quot;
      </Label>

      <Label x={32} y={196} anchor="start" size={13} fill={MUTED} mono>
        content
      </Label>
      <Label x={32} y={234} anchor="start" size={15} fill={lit('content') ? accent : INK} weight={lit('content') ? 600 : undefined}>
        &quot;คุณคือโจรสลัด ตอบภาษาไทยสั้นๆ&quot;
      </Label>
    </Frame>
  );
}

/** The same two cards and the JSON they become: `messages` is an array of `{ role, content }` objects. */
export function CardsToJson() {
  return (
    <Frame name="cards-to-json" width={520} height={330} labels="การ์ดสองใบเทียบกับ JSON: messages เป็น array ของ object ที่มี role กับ content">
      <Label x={388} y={28} size={13} fill={MUTED} mono>
        messages
      </Label>

      <Card seed="p3/json/system" x={8} y={48} w={196} h={100} role='role: "system"' content={'"คุณคือโจรสลัด"'} badgeSize={11} contentSize={12} />
      <Card seed="p3/json/user" x={8} y={172} w={196} h={100} role='role: "user"' content={USER_TEXT} badgeSize={11} contentSize={12} />

      <SketchLine seedKey="p3/json/link1" x1={210} y1={98} x2={264} y2={112} stroke={MUTED} strokeWidth={1.4} dashed />
      <SketchLine seedKey="p3/json/link2" x1={210} y1={222} x2={264} y2={188} stroke={MUTED} strokeWidth={1.4} dashed />

      <Label x={276} y={64} anchor="start" size={12} mono>
        {'['}
      </Label>
      <Label x={276} y={92} anchor="start" size={12} mono>
        {'{ "role": "system",'}
      </Label>
      <Label x={290} y={116} anchor="start" size={12} mono>
        {'"content": "…" },'}
      </Label>
      <Label x={276} y={144} anchor="start" size={12} mono>
        {'{ "role": "user",'}
      </Label>
      <Label x={290} y={168} anchor="start" size={12} mono>
        {'"content": "…" }'}
      </Label>
      <Label x={276} y={196} anchor="start" size={12} mono>
        {']'}
      </Label>
    </Frame>
  );
}

/** The same question asked twice: without a system card and with one, and the two answers the run printed. */
export function BeforeAfter() {
  const accent = roleColour('accent');
  return (
    <Frame name="before-after" width={460} height={340} labels="คำถามเดิม ไม่มี system ได้ ฟ้าเป็นสีน้ำเงิน, มี system เป็นโจรสลัด ได้ ฟ้ามันสีฟ้าไงไอ้ทวด">
      <Card seed="p3/compare/question" x={130} y={12} w={200} h={74} role='role: "user"' content={USER_TEXT} badgeSize={10} contentSize={11} />
      <SketchArrow seedKey="p3/compare/left" x1={206} y1={92} x2={124} y2={126} stroke={MUTED} strokeWidth={1.6} />
      <SketchArrow seedKey="p3/compare/right" x1={254} y1={92} x2={336} y2={126} stroke={MUTED} strokeWidth={1.6} />

      <SketchRect seedKey="p3/compare/plain" x={10} y={134} w={204} h={142} rounded stroke={MUTED} strokeWidth={1.6} />
      <Label x={112} y={158} size={13} fill={MUTED}>
        ไม่มี system
      </Label>
      <Label x={112} y={182} size={12} fill={MUTED}>
        พฤติกรรมปกติ
      </Label>
      <Label x={112} y={230} size={13} fill={accent} weight={600}>
        &quot;ฟ้าเป็นสีน้ำเงิน&quot;
      </Label>

      <SketchRect seedKey="p3/compare/system" x={246} y={134} w={204} h={142} rounded stroke={accent} strokeWidth={2.2} />
      <Label x={348} y={158} size={13}>
        มี system
      </Label>
      <Label x={348} y={182} size={12} fill={MUTED}>
        โจรสลัด
      </Label>
      <Label x={348} y={230} size={12} fill={accent} weight={600}>
        &quot;ฟ้ามันสีฟ้าไงไอ้ทวด!&quot;
      </Label>

      <Label x={230} y={308} size={13} fill={MUTED}>
        คำตอบของโมเดล
      </Label>
    </Frame>
  );
}

/** The role names the API knows, and the two spellings a beginner writes instead. */
export function RoleSpelling() {
  const success = roleColour('success');
  const danger = roleColour('danger');
  const chips = [
    { y: 24, role: 'role: "system"', stroke: success, note: 'ใช้ได้', noteColour: success },
    { y: 104, role: 'role: "System"', stroke: danger, note: 'ใช้ไม่ได้', noteColour: danger },
    { y: 184, role: 'role: "sytem"', stroke: danger, note: 'ใช้ไม่ได้', noteColour: danger },
  ];
  return (
    <Frame name="role-spelling" width={460} height={270} labels="role system ใช้ได้, System ใช้ไม่ได้, sytem ใช้ไม่ได้">
      {chips.map((chip) => (
        <g key={chip.role}>
          <SketchRect seedKey={`p3/spell/${chip.role}`} x={16} y={chip.y} w={428} h={60} rounded stroke={chip.stroke} strokeWidth={2.2} />
          <Label x={32} y={chip.y + 30} anchor="start" size={15} mono>
            {chip.role}
          </Label>
          <Label x={428} y={chip.y + 30} anchor="end" size={13} fill={chip.noteColour}>
            {chip.note}
          </Label>
        </g>
      ))}
    </Frame>
  );
}
