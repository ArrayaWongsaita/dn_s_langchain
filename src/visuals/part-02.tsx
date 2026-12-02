// Drawings of Part 2: the JSON of chapter 01, the same object opened one layer at a time, array against object,
// and the chat field against the field of the old text-completion API.
import type { ReactNode } from 'react';
import { roleColour, SketchRect } from '../components';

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

/** The JSON of chapter 01 as the learner last saw it: one box, a few keys, and `choices` inside. */
export function JsonShell({ question }: { question?: boolean }) {
  const accent = roleColour('accent');
  return (
    <Frame name="json-shell" width={460} height={300} labels="ก้อน JSON, object, model, choices">
      <SketchRect seedKey="p2/shell/outer" x={12} y={12} w={436} h={276} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={30} y={38} anchor="start" size={16} mono weight={600}>
        JSON
      </Label>
      <SketchRect seedKey="p2/shell/object" x={28} y={54} w={404} h={50} rounded stroke={INK} strokeWidth={1.5} />
      <Label x={44} y={79} anchor="start" size={15} mono>
        {'"object": "chat.completion"'}
      </Label>
      <SketchRect seedKey="p2/shell/model" x={28} y={112} w={404} h={50} rounded stroke={INK} strokeWidth={1.5} />
      <Label x={44} y={137} anchor="start" size={15} mono>
        {'"model": "qwen/qwen3.8-27b"'}
      </Label>
      <SketchRect
        seedKey="p2/shell/choices"
        x={28}
        y={170}
        w={404}
        h={58}
        rounded
        stroke={question ? accent : INK}
        strokeWidth={question ? 2.6 : 1.5}
        fill={question ? accent : undefined}
      />
      <Label x={44} y={199} anchor="start" size={15} mono weight={question ? 600 : undefined}>
        {question ? '"choices": [ ? ]' : '"choices": [ … ]'}
      </Label>
      <Label x={44} y={258} anchor="start" size={22} fill={MUTED}>
        …
      </Label>
    </Frame>
  );
}

export type Layer = 'choices' | 'index0' | 'message' | 'content';

/** The same JSON opened: the answer sits under `choices`, then `[0]`, then `message`, then `content`. */
export function JsonLayers({ highlight = [], wrong }: { highlight?: Layer[]; wrong?: 'skipIndex' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const lit = (layer: Layer) => highlight.includes(layer);
  const skipped = (layer: Layer) => wrong === 'skipIndex' && layer === 'index0';
  const stroke = (layer: Layer) => (skipped(layer) ? danger : lit(layer) ? accent : INK);
  const width = (layer: Layer) => (skipped(layer) || lit(layer) ? 2.6 : 1.5);
  // One lit layer gets the tint; on the slide of the whole route the frames alone carry it, so the labels stay readable.
  const fill = (layer: Layer) => (highlight.length === 1 && lit(layer) ? accent : undefined);
  return (
    <Frame name="json-layers" width={520} height={384} labels="JSON, choices เป็น array, สมาชิกตัวแรก [0], message, content">
      <SketchRect seedKey="p2/layers/json" x={12} y={12} w={496} h={360} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={28} y={38} anchor="start" size={15} mono weight={600}>
        JSON
      </Label>

      <SketchRect seedKey="p2/layers/choices" x={26} y={52} w={468} h={242} rounded stroke={stroke('choices')} strokeWidth={width('choices')} fill={fill('choices')} />
      <Label x={40} y={78} anchor="start" size={15} weight={lit('choices') ? 600 : undefined}>
        ชั้นที่ 1: <tspan fontFamily="var(--rs-mono)">&quot;choices&quot;</tspan>
      </Label>
      <Label x={480} y={78} anchor="end" size={13} fill={MUTED} mono>
        array
      </Label>

      <SketchRect seedKey="p2/layers/index0" x={40} y={92} w={440} h={188} rounded stroke={stroke('index0')} strokeWidth={width('index0')} fill={fill('index0')} />
      <Label x={54} y={118} anchor="start" size={15} weight={lit('index0') ? 600 : undefined}>
        ชั้นที่ 2: <tspan fontFamily="var(--rs-mono)">[0]</tspan>
      </Label>
      {skipped('index0') ? (
        <Label x={466} y={118} anchor="end" size={13} fill={danger}>
          ไม่ได้หยิบ [0]
        </Label>
      ) : (
        <Label x={466} y={118} anchor="end" size={13} fill={MUTED} mono>
          object
        </Label>
      )}
      <Label x={54} y={140} anchor="start" size={13} fill={MUTED} mono>
        {'"index": 0 · "finish_reason": "stop"'}
      </Label>

      <SketchRect seedKey="p2/layers/message" x={54} y={150} w={412} h={116} rounded stroke={stroke('message')} strokeWidth={width('message')} fill={fill('message')} />
      <Label x={68} y={176} anchor="start" size={15} weight={lit('message') ? 600 : undefined}>
        ชั้นที่ 3: <tspan fontFamily="var(--rs-mono)">&quot;message&quot;</tspan>
      </Label>
      <Label x={452} y={176} anchor="end" size={13} fill={MUTED} mono>
        object
      </Label>

      <SketchRect seedKey="p2/layers/content" x={68} y={192} w={384} h={62} rounded stroke={stroke('content')} strokeWidth={width('content')} fill={fill('content')} />
      <Label x={82} y={210} anchor="start" size={14} weight={lit('content') ? 600 : undefined}>
        ชั้นที่ 4: <tspan fontFamily="var(--rs-mono)">&quot;content&quot;</tspan>
      </Label>
      <Label x={82} y={238} anchor="start" size={13} fill={MUTED} mono>
        {'"สวัสดีครับ ยินดีที่ได้รู้จัก!"'}
      </Label>

      <Label x={28} y={330} anchor="start" size={13} fill={MUTED} mono>
        {'"id" · "object" · "created" · "model"'}
      </Label>
    </Frame>
  );
}

/** Two containers, read two ways: `[ ]` by position, `{ }` by field name. */
export function ArrayVsObject() {
  const accent = roleColour('accent');
  return (
    <Frame name="array-object" width={460} height={300} labels="array อ่านด้วยตำแหน่ง, object อ่านด้วยชื่อฟิลด์">
      <Label x={116} y={30} size={18} mono weight={600}>
        array
      </Label>
      <SketchRect seedKey="p2/ao/array" x={20} y={48} w={192} h={164} rounded stroke={accent} strokeWidth={2.4} />
      <Label x={38} y={130} anchor="start" size={38} mono fill={MUTED}>
        [
      </Label>
      <Label x={194} y={130} anchor="end" size={38} mono fill={MUTED}>
        ]
      </Label>
      <Label x={116} y={112} size={16}>
        รายการ
      </Label>
      <Label x={116} y={140} size={16}>
        มีลำดับ
      </Label>
      <Label x={116} y={242} size={13} fill={MUTED}>
        อ่านด้วยตำแหน่ง [0]
      </Label>

      <Label x={344} y={30} size={18} mono weight={600}>
        object
      </Label>
      <SketchRect seedKey="p2/ao/object" x={250} y={48} w={190} h={164} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={266} y={130} anchor="start" size={35} mono fill={MUTED}>
        {'{'}
      </Label>
      <Label x={424} y={130} anchor="end" size={35} mono fill={MUTED}>
        {'}'}
      </Label>
      <Label x={345} y={112} size={16}>
        กล่อง
      </Label>
      <Label x={345} y={140} size={16}>
        มีชื่อฟิลด์
      </Label>
      <Label x={345} y={242} size={13} fill={MUTED}>
        อ่านด้วยชื่อ .model
      </Label>
    </Frame>
  );
}

/** The same place in the reply, two shapes: today's `message` and the `text` of the old completions API. */
export function FieldCompare() {
  const success = roleColour('success');
  const danger = roleColour('danger');
  return (
    <Frame name="field-ahead" width={460} height={280} labels="รูปแบบแชทมี message, รูปแบบเก่ามี text">
      <Label x={120} y={26} size={14} fill={success}>
        รูปแบบแชท (ที่เราเรียก)
      </Label>
      <SketchRect seedKey="p2/field/chat" x={18} y={44} w={204} h={154} rounded stroke={success} strokeWidth={2.4} />
      <Label x={32} y={93} anchor="start" size={13} mono>
        {'"message": {'}
      </Label>
      <Label x={46} y={121} anchor="start" size={13} mono>
        {'"content": "สวัสดีครับ…"'}
      </Label>
      <Label x={32} y={149} anchor="start" size={13} mono>
        {'}'}
      </Label>
      <Label x={120} y={228} size={14} fill={success}>
        อ่าน content ได้
      </Label>

      <Label x={344} y={26} size={14} fill={danger}>
        รูปแบบเก่า (text completion)
      </Label>
      <SketchRect seedKey="p2/field/text" x={240} y={44} w={204} h={154} rounded stroke={danger} strokeWidth={2.4} />
      <Label x={254} y={121} anchor="start" size={13} mono fill={danger}>
        {'"text": "สวัสดีครับ…"'}
      </Label>
      <Label x={344} y={228} size={14} fill={danger}>
        ไม่มี content
      </Label>
    </Frame>
  );
}
