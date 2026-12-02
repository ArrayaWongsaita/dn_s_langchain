// Drawings of Part 35: the agent's one model socket with two cards that fit it, the script as a queue of cards
// the fake model plays in order, and the four reasons a test wants a fake instead of a real model.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchEllipse, SketchPath, SketchRect } from '../components';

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

type SocketLit = 'slot' | 'fake' | 'blind' | 'unplugged';

/**
 * The one picture of this Part: the agent box with a single socket named `model`, and two cards that fit it —
 * the real `ChatGroq` and the fake `fakeModel()`. `highlight` lights the socket (`slot`), the fake card plugged in
 * (`fake`), the real card the fake never asks (`blind`), or a real card left out of the project (`unplugged`).
 */
export function Socket({ highlight }: { highlight?: SocketLit }) {
  const accent = roleColour('accent');
  const warning = roleColour('warning');
  const danger = roleColour('danger');
  const slot = highlight === 'slot';
  const fake = highlight === 'fake';
  const blind = highlight === 'blind';
  const unplugged = highlight === 'unplugged';

  return (
    <Frame
      name="socket"
      width={460}
      height={330}
      labels="กล่อง agent ที่มีช่อง model ช่องเดียว และการ์ดสองใบที่เสียบช่องเดียวกันได้: โมเดลจริง ChatGroq กับโมเดลปลอม fakeModel()"
    >
      <SketchRect seedKey="p35/socket/agent" x={16} y={104} w={150} h={118} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={91} y={147} size={17}>
        agent
      </Label>
      <Label x={91} y={176} size={13} mono fill={MUTED}>
        createAgent
      </Label>

      <SketchRect
        seedKey="p35/socket/slot"
        x={166}
        y={140}
        w={54}
        h={40}
        rounded
        stroke={slot ? accent : INK}
        strokeWidth={slot ? 2.6 : 1.6}
        fill={slot ? accent : undefined}
      />
      <Label x={193} y={160} size={12} mono fill={INK} weight={slot ? 600 : undefined}>
        model
      </Label>

      <SketchRect
        seedKey="p35/socket/real"
        x={252}
        y={72}
        w={194}
        h={62}
        rounded
        stroke={unplugged ? MUTED : INK}
        strokeWidth={unplugged || blind ? 2.2 : 1.6}
        dashed={unplugged}
      />
      <Label x={349} y={96} size={17} fill={unplugged ? MUTED : INK}>
        โมเดลจริง
      </Label>
      <Label x={349} y={121} size={13} mono fill={MUTED}>
        ChatGroq
      </Label>

      <SketchRect
        seedKey="p35/socket/fake"
        x={252}
        y={196}
        w={194}
        h={62}
        rounded
        stroke={fake ? accent : INK}
        strokeWidth={fake ? 2.8 : 1.6}
        fill={fake ? accent : undefined}
      />
      <Label x={349} y={220} size={17} weight={fake ? 600 : undefined}>
        โมเดลปลอม
      </Label>
      <Label x={349} y={245} size={13} mono fill={MUTED}>
        fakeModel()
      </Label>

      <SketchPath
        seedKey="p35/socket/plug-fake"
        d="M252,227 L234,227 L234,160 L218,160"
        stroke={fake ? accent : INK}
        strokeWidth={fake ? 2.6 : 1.6}
      />
      {unplugged ? null : (
        <SketchPath
          seedKey="p35/socket/plug-real"
          d="M252,103 L234,103 L234,160"
          stroke={MUTED}
          strokeWidth={1.4}
          dashed
        />
      )}

      {blind ? (
        <g>
          <SketchEllipse seedKey="p35/socket/question" cx={430} cy={96} w={26} h={26} stroke={warning} strokeWidth={2} fill={warning} />
          <Label x={430} y={96} size={15} fill={warning} weight={600}>
            ?
          </Label>
          <Label x={349} y={160} size={14} fill={warning} weight={600}>
            ไม่ถูกถาม
          </Label>
        </g>
      ) : null}
      {unplugged ? (
        <Label x={349} y={160} size={14} fill={danger} weight={600}>
          ไม่มีเลย
        </Label>
      ) : null}
    </Frame>
  );
}

type ScriptLit = 'order' | 'tool' | 'respond';

/**
 * The script as a queue of cards: card 1 asks the `add` tool, card 2 answers. `highlight` lights the order
 * (`order`), card 1's `tool_calls` line (`tool`), or the `respond()` call that appends a card at the tail (`respond`).
 */
export function ScriptCards({ highlight }: { highlight?: ScriptLit }) {
  const accent = roleColour('accent');
  const order = highlight === 'order';
  const tool = highlight === 'tool';
  const respond = highlight === 'respond';

  return (
    <Frame
      name="script-cards"
      width={460}
      height={330}
      labels="สคริปต์ของการ์ดสองใบ: ใบแรก AI ขอเรียก add ด้วย tool_calls, ใบที่สอง AI ตอบว่าผลลัพธ์คือ 42 และ respond() ต่อท้ายคิว"
    >
      <Label x={12} y={20} anchor="start" size={14} mono fill={MUTED}>
        สคริปต์
      </Label>

      <Label x={66} y={92} anchor="end" size={14} fill={order ? accent : MUTED} weight={order ? 600 : undefined}>
        ครั้งที่ 1
      </Label>
      <SketchRect
        seedKey="p35/script/card1"
        x={76}
        y={44}
        w={364}
        h={96}
        rounded
        stroke={tool ? accent : INK}
        strokeWidth={tool ? 2.8 : 1.6}
        fill={tool ? accent : undefined}
      />
      <Label x={258} y={80} size={17} weight={tool ? 600 : undefined}>
        AI: ขอเรียก add
      </Label>
      <Label x={258} y={108} size={13} mono fill={tool ? accent : MUTED} weight={tool ? 600 : undefined}>
        tool_calls: add(12, 30)
      </Label>

      <Label x={66} y={218} anchor="end" size={14} fill={order ? accent : MUTED} weight={order ? 600 : undefined}>
        ครั้งที่ 2
      </Label>
      <SketchRect
        seedKey="p35/script/card2"
        x={76}
        y={170}
        w={364}
        h={96}
        rounded
        stroke={respond ? accent : INK}
        strokeWidth={respond ? 2.8 : 1.6}
        fill={respond ? accent : undefined}
      />
      <Label x={258} y={206} size={17} weight={respond ? 600 : undefined}>
        AI: ตอบ
      </Label>
      <Label x={258} y={234} size={13} mono fill={MUTED}>
        content: &quot;ผลลัพธ์คือ 42&quot;
      </Label>

      <SketchRect
        seedKey="p35/script/respond"
        x={300}
        y={286}
        w={140}
        h={30}
        rounded
        stroke={respond ? accent : MUTED}
        strokeWidth={respond ? 2.4 : 1.4}
        fill={respond ? accent : undefined}
      />
      <Label x={370} y={301} size={13} mono fill={respond ? accent : MUTED} weight={respond ? 600 : undefined}>
        respond()
      </Label>
      <SketchArrow seedKey="p35/script/append" x1={370} y1={284} x2={370} y2={268} stroke={respond ? accent : MUTED} strokeWidth={respond ? 2.2 : 1.4} head={8} />
    </Frame>
  );
}

/**
 * Why a test wants a fake: four things the fake gives up waiting for — no network, no quota spent, no rate limit,
 * and the same answer every run.
 */
export function WhyFake() {
  const tiles = [
    { x: 12, y: 12, title: 'เร็ว', note: 'ไม่มีเครือข่าย' },
    { x: 242, y: 12, title: 'ฟรี', note: 'ไม่กินโควตา' },
    { x: 12, y: 172, title: 'ไม่ติด limit', note: 'ยิงกี่ครั้งก็ได้' },
    { x: 242, y: 172, title: 'ผลซ้ำเดิม', note: 'เทสต์ไม่กระพริบ' },
  ];

  return (
    <Frame name="why-fake" width={460} height={330} labels="สี่ข้อที่ได้จากโมเดลปลอม: เร็ว ฟรี ไม่ติด limit และผลซ้ำเดิมทุกครั้ง">
      {tiles.map((tile, index) => (
        <g key={tile.title}>
          <SketchRect seedKey={`p35/why/tile/${index}`} x={tile.x} y={tile.y} w={206} h={140} rounded stroke={INK} strokeWidth={1.6} />
          <Label x={tile.x + 103} y={tile.y + 54} size={18} weight={600}>
            {tile.title}
          </Label>
          <Label x={tile.x + 103} y={tile.y + 88} size={14} fill={MUTED}>
            {tile.note}
          </Label>
        </g>
      ))}
    </Frame>
  );
}
