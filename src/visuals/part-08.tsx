// Drawings of Part 8: the AIMessage as a box with three named fields, the raw JSON path that now lands in `.content`,
// one sentence cut into tokens, and the two shapes a mistake takes.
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

const FIELDS = [
  { id: 'content', value: 'สวัสดีครับ ยินดี…' },
  { id: 'usage_metadata', value: 'input · output · total' },
  { id: 'response_metadata', value: 'finish_reason: "stop"' },
];

/**
 * An AIMessage as one box with three named fields. Props: the field a slide is about (`highlight`), or the whole box
 * printed out, the mistake of chapter 8's first watchout (`printed`).
 */
export function MessageBox({ highlight, printed }: { highlight?: 'content' | 'usage' | 'response'; printed?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const lit = { content: 'content', usage: 'usage_metadata', response: 'response_metadata' };
  return (
    <Frame name="message-box" width={480} height={300} labels="AIMessage เป็นกล่องหนึ่งก้อน มีสามช่อง: content, usage_metadata, response_metadata">
      <SketchRect seedKey="p8/box/outer" x={8} y={8} w={464} h={284} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={240} y={38} size={18} mono weight={600}>
        AIMessage
      </Label>
      {FIELDS.map((field, index) => {
        const y = 64 + index * 76;
        const on = !printed && highlight !== undefined && lit[highlight] === field.id;
        return (
          <g key={field.id}>
            <SketchRect
              seedKey={`p8/box/${field.id}`}
              x={24}
              y={y}
              w={432}
              h={64}
              rounded
              stroke={printed ? danger : on ? accent : INK}
              strokeWidth={printed ? 2.2 : on ? 2.8 : 1.5}
              fill={printed ? danger : on ? accent : undefined}
            />
            <Label x={40} y={y + 32} anchor="start" size={16} mono weight={on || printed ? 600 : undefined} fill={printed ? danger : INK}>
              {field.id}
            </Label>
            <Label x={440} y={y + 32} anchor="end" size={15} fill={printed ? danger : MUTED} mono={index > 0}>
              {field.value}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

const PATH = ['choices', '[0]', 'message', 'content'];

/**
 * The path chapters 01–02 walked by hand, and the one field it now arrives in. Props: `highlight="content"` marks the
 * last step of the path and the field it lands in.
 */
export function RawToField({ highlight }: { highlight?: 'content' }) {
  const accent = roleColour('accent');
  const on = highlight === 'content';
  return (
    <Frame name="raw-to-field" width={460} height={250} labels="path choices, [0], message, content ใน JSON ดิบ ถูกเก็บมาไว้ที่ช่อง .content ของ AIMessage">
      <SketchRect seedKey="p8/raw/box" x={8} y={40} w={196} h={200} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={106} y={64} size={16} fill={MUTED}>
        JSON ดิบ
      </Label>
      {PATH.map((step, index) => {
        const last = index === PATH.length - 1;
        const y = 84 + index * 30;
        return (
          <g key={step}>
            <SketchRect
              seedKey={`p8/raw/${step}`}
              x={20}
              y={y}
              w={172}
              h={26}
              rounded
              stroke={last && on ? accent : INK}
              strokeWidth={last && on ? 2.4 : 1.3}
              fill={last && on ? accent : undefined}
            />
            <Label x={106} y={y + 13} size={15} mono weight={last && on ? 600 : undefined}>
              {step}
            </Label>
          </g>
        );
      })}

      <SketchArrow seedKey="p8/raw/arrow" x1={208} y1={140} x2={250} y2={140} stroke={on ? accent : INK} strokeWidth={2} />
      <Label x={229} y={120} size={14} fill={MUTED}>
        เก็บให้
      </Label>

      <SketchRect seedKey="p8/raw/message" x={256} y={40} w={196} h={200} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={354} y={70} size={16} mono weight={600}>
        AIMessage
      </Label>
      <SketchRect
        seedKey="p8/raw/field"
        x={268}
        y={126}
        w={172}
        h={32}
        rounded
        stroke={on ? accent : INK}
        strokeWidth={on ? 2.6 : 1.4}
        fill={on ? accent : undefined}
      />
      <Label x={354} y={142} size={15} mono weight={on ? 600 : undefined}>
        .content
      </Label>
    </Frame>
  );
}

const PIECES = ['I', 'love', 'this', 'app'];

/** One short sentence cut into pieces, one of them named: this is what a token is. */
export function TokenCut() {
  const accent = roleColour('accent');
  return (
    <Frame name="token-cut" width={460} height={220} labels="ประโยคสั้นๆ ถูกตัดเป็นชิ้นๆ แต่ละชิ้นคือหนึ่ง token">
      <SketchRect seedKey="p8/token/sentence" x={8} y={16} w={444} h={56} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={230} y={44} size={17} mono>
        &quot;I love this app&quot;
      </Label>

      <SketchArrow seedKey="p8/token/cut" x1={230} y1={78} x2={230} y2={104} stroke={INK} strokeWidth={2} />

      {PIECES.map((piece, index) => {
        const x = 20 + index * 108;
        return (
          <g key={piece}>
            <SketchRect seedKey={`p8/token/${piece}`} x={x} y={110} w={96} h={52} rounded stroke={INK} strokeWidth={1.6} />
            <Label x={x + 48} y={136} size={17} mono>
              {piece}
            </Label>
          </g>
        );
      })}
      <Label x={176} y={190} size={15} fill={accent} mono weight={600}>
        1 token
      </Label>
    </Frame>
  );
}

/** The answer's text is usually a string, but a reply in several parts arrives as a list of blocks. */
export function ContentShape() {
  const accent = roleColour('accent');
  return (
    <Frame name="content-shape" width={460} height={250} labels=".content มักเป็น string แต่บางครั้งเป็น array ของ block">
      <SketchRect seedKey="p8/shape/field" x={8} y={94} w={124} h={56} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={70} y={122} size={15} mono>
        .content
      </Label>

      <SketchArrow seedKey="p8/shape/up" x1={136} y1={112} x2={206} y2={68} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="p8/shape/down" x1={136} y1={132} x2={206} y2={186} stroke={INK} strokeWidth={1.8} />

      <SketchRect seedKey="p8/shape/string" x={210} y={32} w={242} h={76} rounded stroke={accent} strokeWidth={2.6} fill={accent} />
      <Label x={331} y={56} size={15} mono weight={600}>
        string
      </Label>
      <Label x={331} y={86} size={14} fill={MUTED}>
        &quot;สวัสดีครับ&quot;
      </Label>

      <SketchRect seedKey="p8/shape/blocks" x={210} y={158} w={242} h={76} rounded stroke={MUTED} strokeWidth={1.5} dashed />
      <Label x={331} y={182} size={15} mono fill={MUTED}>
        ContentBlock[]
      </Label>
      <Label x={331} y={212} size={14} fill={MUTED}>
        ข้อความ + รูป
      </Label>
    </Frame>
  );
}

/** The two ways to read a token count: the one that breaks when the provider sent none, and the guarded one. */
export function UsageGuard() {
  const success = roleColour('success');
  const danger = roleColour('danger');
  const row = (y: number, guarded: boolean) => {
    const colour = guarded ? success : danger;
    return (
      <g key={String(y)}>
        <SketchRect seedKey={`p8/guard/a/${y}`} x={8} y={y} w={104} h={48} rounded stroke={INK} strokeWidth={1.5} />
        <Label x={60} y={y + 25} size={14} mono>
          message
        </Label>
        <Label x={121} y={y + 24} size={16} mono>
          .
        </Label>
        <SketchRect
          seedKey={`p8/guard/b/${y}`}
          x={132}
          y={y}
          w={170}
          h={48}
          rounded
          stroke={colour}
          strokeWidth={guarded ? 2.6 : 2}
          dashed={!guarded}
        />
        <Label x={217} y={y + 25} size={14} mono fill={guarded ? INK : danger}>
          usage_metadata
        </Label>
        <Label x={313} y={y + 24} size={16} mono fill={guarded ? success : MUTED} weight={guarded ? 600 : undefined}>
          {guarded ? '?.' : '.'}
        </Label>
        <SketchRect seedKey={`p8/guard/c/${y}`} x={326} y={y} w={126} h={48} rounded stroke={INK} strokeWidth={1.5} />
        <Label x={389} y={y + 25} size={14} mono>
          total_tokens
        </Label>
      </g>
    );
  };
  return (
    <Frame name="usage-guard" width={460} height={220} labels="แถวบนอ่าน message.usage_metadata.total_tokens ซึ่งพังเมื่อไม่มีช่องนั้น แถวล่างใช้ ?. ซึ่งปลอดภัย">
      <Label x={8} y={18} anchor="start" size={14} fill={danger}>
        อ่านตรงๆ
      </Label>
      {row(32, false)}
      <Label x={8} y={134} anchor="start" size={14} fill={success}>
        เผื่อไว้
      </Label>
      {row(148, true)}
    </Frame>
  );
}
