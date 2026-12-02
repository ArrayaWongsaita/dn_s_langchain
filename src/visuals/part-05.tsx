// Drawings of Part 5: one program with a swappable Provider card between two servers, the reply JSON both providers share,
// the three fields compared with placeholders, the curl of a provider's docs with its three lift-outs, and the two mistakes.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

const GROQ_URL = 'api.groq.com/…';
const GROQ_MODEL = 'qwen/qwen3.8-27b';
const GROQ_KEY = 'GROQ_API_KEY';
const TOKENME_MODEL = 'deepseek-ai/deepseek-v4.1-flash-1017';
const TOKENME_MODEL_HALF = 'deepseek-v4.1-flash';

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

/**
 * The same program and the same Provider card, with two servers behind it. Props: the card a slide is about (`highlight="provider"`)
 * or the two servers whose request shape is the same (`highlight="servers"`).
 */
export function SwapProvider({ highlight }: { highlight?: 'provider' | 'servers' }) {
  const accent = roleColour('accent');
  const litCard = highlight === 'provider';
  const litServers = highlight === 'servers';
  const server = (lit: boolean) => ({ stroke: lit ? accent : INK, strokeWidth: lit ? 2.6 : 1.8, fill: lit ? accent : undefined });
  return (
    <Frame name="swap-provider" width={560} height={340} labels="askChat โค้ดเดิม, การ์ด Provider ที่มี url model apiKey, เซิร์ฟเวอร์ Groq และ TokenMe">
      <SketchRect seedKey="p5/swap/program" x={8} y={116} w={152} h={108} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={84} y={158} size={17} mono weight={600}>
        askChat
      </Label>
      <Label x={84} y={192} size={14} fill={MUTED}>
        โค้ดเดิม
      </Label>

      <SketchRect seedKey="p5/swap/card" x={200} y={76} w={156} h={188} rounded stroke={litCard ? accent : INK} strokeWidth={litCard ? 2.8 : 1.8} fill={litCard ? accent : undefined} />
      <Label x={278} y={106} size={16} mono weight={600}>
        Provider
      </Label>
      <Label x={278} y={146} size={16} mono>
        url
      </Label>
      <Label x={278} y={186} size={16} mono>
        model
      </Label>
      <Label x={278} y={226} size={16} mono>
        apiKey
      </Label>

      <SketchRect seedKey="p5/swap/groq" x={396} y={40} w={152} h={88} rounded {...server(litServers)} />
      <Label x={472} y={84} size={17} weight={litServers ? 600 : undefined}>
        Groq
      </Label>
      <SketchRect seedKey="p5/swap/tokenme" x={396} y={212} w={152} h={88} rounded {...server(litServers)} />
      <Label x={472} y={256} size={17} weight={litServers ? 600 : undefined}>
        TokenMe
      </Label>

      <SketchArrow seedKey="p5/swap/use" x1={164} y1={170} x2={196} y2={170} stroke={INK} strokeWidth={2} />
      <SketchArrow seedKey="p5/swap/to-groq" x1={358} y1={168} x2={392} y2={96} stroke={MUTED} strokeWidth={1.8} />
      <SketchArrow seedKey="p5/swap/to-tokenme" x1={358} y1={172} x2={392} y2={244} stroke={MUTED} strokeWidth={1.8} />
    </Frame>
  );
}

/** The reply both providers send: choices[0] holds message, and message holds content — with TokenMe's extra reasoning beside it. */
export function ReplyPath() {
  const accent = roleColour('accent');
  return (
    <Frame name="reply-path" width={520} height={288} labels="คำตอบ JSON: choices[0] แล้ว message ข้างในมี content ของทั้งสองค่าย และ reasoning ของ TokenMe">
      <SketchRect seedKey="p5/reply/choices" x={8} y={8} w={504} h={264} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={24} y={30} anchor="start" size={15} mono fill={MUTED}>
        choices[0]
      </Label>

      <SketchRect seedKey="p5/reply/message" x={28} y={52} w={464} h={196} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={44} y={74} anchor="start" size={15} mono fill={MUTED}>
        message
      </Label>

      <SketchRect seedKey="p5/reply/content" x={52} y={92} w={416} h={52} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
      <Label x={68} y={118} anchor="start" size={15} mono weight={600}>
        content
      </Label>
      <Label x={452} y={118} anchor="end" size={13} fill={accent}>
        สองค่าย
      </Label>

      <SketchRect seedKey="p5/reply/reasoning" x={52} y={162} w={416} h={52} rounded stroke={MUTED} strokeWidth={1.6} dashed />
      <Label x={68} y={188} anchor="start" size={15} mono fill={MUTED}>
        reasoning
      </Label>
      <Label x={452} y={188} anchor="end" size={13} fill={MUTED}>
        TokenMe
      </Label>
    </Frame>
  );
}

/**
 * The three fields of a Provider, side by side: Groq's values and the placeholders of the provider being added.
 * Props: the row a slide is about (`highlight`).
 */
export function FieldCompare({ highlight }: { highlight?: 'url' | 'model' | 'apiKey' }) {
  const accent = roleColour('accent');
  const rows: { field: 'url' | 'model' | 'apiKey'; y: number; groq: string; placeholder: string }[] = [
    { field: 'url', y: 36, groq: GROQ_URL, placeholder: '<url>' },
    { field: 'model', y: 106, groq: GROQ_MODEL, placeholder: '<model>' },
    { field: 'apiKey', y: 176, groq: GROQ_KEY, placeholder: '<key>' },
  ];
  return (
    <Frame name="field-compare" width={520} height={252} labels="สามช่องของ Provider เทียบสองค่าย: url, model, apiKey ต่างกันทั้งสามช่อง">
      <Label x={189} y={16} size={14} fill={MUTED}>
        Groq
      </Label>
      <Label x={425} y={16} size={14} fill={MUTED}>
        TokenMe
      </Label>
      {rows.map((row) => {
        const lit = highlight === row.field;
        return (
          <g key={row.field}>
            <Label x={14} y={row.y + 29} anchor="start" size={15} mono fill={lit ? accent : INK} weight={lit ? 600 : undefined}>
              {row.field}
            </Label>
            <SketchRect seedKey={`p5/fields/${row.field}/groq`} x={84} y={row.y} w={210} h={58} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.6 : 1.5} fill={lit ? accent : undefined} />
            <Label x={98} y={row.y + 29} anchor="start" size={14} mono>
              {row.groq}
            </Label>
            <Label x={320} y={row.y + 29} size={20} fill={MUTED}>
              ≠
            </Label>
            <SketchRect seedKey={`p5/fields/${row.field}/other`} x={346} y={row.y} w={158} h={58} rounded stroke={lit ? accent : MUTED} strokeWidth={lit ? 2.6 : 1.5} dashed={!lit} fill={lit ? accent : undefined} />
            <Label x={362} y={row.y + 29} anchor="start" size={14} mono fill={lit ? INK : MUTED}>
              {row.placeholder}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

/** A provider's curl from its docs, cut into the three lines a Provider is lifted from, each with the field it fills. */
export function CurlRead() {
  const accent = roleColour('accent');
  const rows = [
    { n: 1, field: 'url', line: 'curl https://api.tokenme.limited/api/v1/chat/completions \\' },
    { n: 2, field: 'apiKey', line: '-H "Authorization: Bearer $TOKENME_API_KEY" \\' },
    { n: 3, field: 'model', line: '-d \'{"model":"deepseek-ai/deepseek-v4.1-flash-1017",…}\'' },
  ];
  return (
    <Frame name="curl-read" width={560} height={306} labels="curl ในเอกสารของค่าย สามบรรทัดที่มี url, key และชื่อโมเดล">
      {rows.map((row, index) => {
        const y = 16 + index * 96;
        return (
          <g key={row.n}>
            <SketchRect seedKey={`p5/curl/${row.n}`} x={8} y={y} w={492} h={84} rounded stroke={INK} strokeWidth={1.5} />
            <SketchRect seedKey={`p5/curl/${row.n}/n`} x={22} y={y + 14} w={22} h={22} rounded stroke={accent} strokeWidth={1.6} />
            <Label x={33} y={y + 25} size={13} mono fill={accent} weight={600}>
              {row.n}
            </Label>
            <Label x={54} y={y + 25} anchor="start" size={15} mono fill={accent} weight={600}>
              {row.field}
            </Label>
            <Label x={22} y={y + 62} anchor="start" size={12} mono>
              {row.line}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

/** The beginner's key: the .env row of one provider read into the card of the other. */
export function KeyMistake() {
  const danger = roleColour('danger');
  const success = roleColour('success');
  return (
    <Frame name="key-mistake" width={520} height={236} labels="ไฟล์ .env มี GROQ_API_KEY กับ TOKENME_API_KEY, การ์ด tokenme อ่าน key จากแถวของ Groq">
      <SketchRect seedKey="p5/key/env" x={8} y={28} w={224} h={180} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={24} y={54} anchor="start" size={15} mono fill={MUTED}>
        .env
      </Label>
      <Label x={24} y={114} anchor="start" size={14} mono>
        {GROQ_KEY}
      </Label>
      <Label x={24} y={178} anchor="start" size={14} mono fill={success}>
        TOKENME_API_KEY
      </Label>

      <SketchArrow seedKey="p5/key/wrong" x1={234} y1={114} x2={268} y2={142} stroke={danger} strokeWidth={2.2} />

      <SketchRect seedKey="p5/key/card" x={272} y={62} w={240} h={132} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={288} y={90} anchor="start" size={15} mono weight={600}>
        tokenme
      </Label>
      <Label x={288} y={150} anchor="start" size={13} mono fill={danger}>
        apiKey: GROQ_API_KEY
      </Label>
    </Frame>
  );
}

/** A model name copied by half: the whole name from the docs, and the piece a beginner keeps. */
export function ModelCut() {
  const danger = roleColour('danger');
  return (
    <Frame name="model-cut" width={520} height={208} labels="ชื่อโมเดลเต็มจาก curl กับชื่อที่คัดลอกมาครึ่งเดียว">
      <SketchRect seedKey="p5/model/full" x={8} y={16} w={504} h={64} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={24} y={48} anchor="start" size={14} mono>
        {TOKENME_MODEL}
      </Label>
      <Label x={496} y={48} anchor="end" size={13} fill={MUTED}>
        จาก curl
      </Label>

      <SketchArrow seedKey="p5/model/copy" x1={256} y1={84} x2={256} y2={126} stroke={danger} strokeWidth={2.2} />
      <Label x={272} y={105} anchor="start" size={13} fill={danger}>
        คัดลอกไม่ครบ
      </Label>

      <SketchRect seedKey="p5/model/half" x={8} y={132} w={504} h={64} rounded stroke={danger} strokeWidth={2.2} dashed />
      <Label x={24} y={164} anchor="start" size={14} mono fill={danger}>
        {TOKENME_MODEL_HALF}
      </Label>
      <Label x={496} y={164} anchor="end" size={13} fill={danger}>
        ที่คัดลอกมา
      </Label>
    </Frame>
  );
}
