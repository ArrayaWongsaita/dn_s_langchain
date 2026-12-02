// Drawings of Part 1: the exchange with the server, one request's three parts, the reply as one object, and where the key lives.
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

/** One POST goes out, one JSON comes back: the model is a service on the provider's server. */
export function Exchange({ highlight }: { highlight?: 'server' }) {
  const request = roleColour('primary');
  const reply = roleColour('accent');
  const lit = highlight === 'server';
  return (
    <Frame name="exchange" width={460} height={240} labels="โปรแกรมของเรา, เซิร์ฟเวอร์ Groq, POST + JSON, JSON กลับมา">
      <SketchRect seedKey="exchange/client" x={8} y={56} w={146} h={112} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={81} y={98}>โปรแกรม</Label>
      <Label x={81} y={126}>ของเรา</Label>
      <SketchRect seedKey="exchange/server" x={306} y={56} w={146} h={112} rounded stroke={lit ? reply : INK} strokeWidth={lit ? 2.8 : 1.8} fill={lit ? reply : undefined} />
      <Label x={379} y={98} weight={lit ? 600 : undefined}>เซิร์ฟเวอร์</Label>
      <Label x={379} y={126} weight={lit ? 600 : undefined}>Groq</Label>
      <SketchArrow seedKey="exchange/to" x1={160} y1={90} x2={300} y2={90} stroke={request} strokeWidth={2.2} />
      <Label x={230} y={68} size={16} fill={request} mono>
        POST + JSON
      </Label>
      <SketchArrow seedKey="exchange/back" x1={300} y1={136} x2={160} y2={136} stroke={reply} strokeWidth={2.2} />
      <Label x={230} y={160} size={16} fill={reply}>
        JSON กลับมา
      </Label>
    </Frame>
  );
}

const HEADER_WRONG = 'Authorization: gsk_9f3…';
const HEADER_RIGHT = 'Authorization: Bearer gsk_9f3…';

/** The request opened up: a POST that carries a URL, a header and a JSON body. */
export function RequestAnatomy({ highlight, wrong }: { highlight?: 'request' | 'url' | 'header' | 'body'; wrong?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const lit = (name: string) => highlight === name;
  const stroke = (name: string) => (name === 'header' && wrong ? danger : lit(name) ? accent : INK);
  const width = (name: string) => (lit(name) || (name === 'header' && wrong) ? 2.6 : 1.6);
  const fill = (name: string) => (lit(name) ? accent : undefined);
  return (
    <Frame name="request" width={520} height={356} labels="POST, URL, header, body">
      <SketchRect seedKey="req/outer" x={10} y={10} w={500} h={336} rounded stroke={lit('request') ? accent : MUTED} strokeWidth={lit('request') ? 2.6 : 1.6} fill={fill('request')} />
      <Label x={30} y={40} anchor="start" size={17} mono weight={600}>
        POST
      </Label>

      <SketchRect seedKey="req/url" x={26} y={58} w={468} h={84} rounded stroke={stroke('url')} strokeWidth={width('url')} fill={fill('url')} />
      <Label x={42} y={80} anchor="start" weight={lit('url') ? 600 : undefined}>
        URL
      </Label>
      <Label x={42} y={110} anchor="start" size={16} mono>
        api.groq.com/openai/v1/chat/completions
      </Label>

      <SketchRect seedKey="req/header" x={26} y={150} w={468} h={84} rounded stroke={stroke('header')} strokeWidth={width('header')} fill={fill('header')} />
      <Label x={42} y={172} anchor="start" weight={lit('header') ? 600 : undefined}>
        header
      </Label>
      <Label x={42} y={202} anchor="start" size={16} mono fill={wrong ? danger : INK}>
        {wrong ? HEADER_WRONG : HEADER_RIGHT}
      </Label>

      <SketchRect seedKey="req/body" x={26} y={242} w={468} h={94} rounded stroke={stroke('body')} strokeWidth={width('body')} fill={fill('body')} />
      <Label x={42} y={264} anchor="start" weight={lit('body') ? 600 : undefined}>
        body
      </Label>
      <Label x={42} y={292} anchor="start" size={16} mono>
        {'{ "model": "qwen/qwen3.8-27b",'}
      </Label>
      <Label x={42} y={318} anchor="start" size={16} mono>
        {'  "messages": [ … ] }'}
      </Label>
    </Frame>
  );
}

/** What comes back: one JSON object with more in it than the answer itself. */
export function ReplyShape({ highlight }: { highlight?: 'object' }) {
  const accent = roleColour('accent');
  const lit = highlight === 'object';
  return (
    <Frame name="reply" width={520} height={330} labels="JSON, object, model, choices">
      <SketchRect seedKey="reply/outer" x={12} y={12} w={496} h={306} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.8} fill={lit ? accent : undefined} />
      <Label x={30} y={42} anchor="start" size={17} mono weight={600}>
        JSON
      </Label>
      <SketchRect seedKey="reply/object" x={30} y={64} w={460} h={54} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={48} y={91} anchor="start" size={16} mono>
        &quot;object&quot;: &quot;chat.completion&quot;
      </Label>
      <SketchRect seedKey="reply/model" x={30} y={132} w={460} h={54} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={48} y={159} anchor="start" size={16} mono>
        &quot;model&quot;: &quot;qwen/qwen3.8-27b&quot;
      </Label>
      <SketchRect seedKey="reply/choices" x={30} y={200} w={460} h={54} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={48} y={227} anchor="start" size={16} mono>
        &quot;choices&quot;: [ … ]
      </Label>
      <Label x={48} y={284} anchor="start" size={22} fill={MUTED}>
        …
      </Label>
    </Frame>
  );
}

/** Where the key lives: not in the code that goes up to Git, but in .env, read through process.env. */
export function KeyPlace() {
  const danger = roleColour('danger');
  const success = roleColour('success');
  return (
    <Frame name="key-place" width={460} height={330} labels="lesson.ts, commit, Git repo, .env, process.env, ไม่ขึ้น Git">
      <SketchRect seedKey="key/code" x={16} y={20} w={224} h={104} rounded stroke={danger} strokeWidth={2.2} />
      <Label x={128} y={58} mono size={17} weight={600}>
        lesson.ts
      </Label>
      <Label x={128} y={88} mono size={16} fill={danger}>
        const KEY = &quot;gsk_…&quot;
      </Label>
      <SketchArrow seedKey="key/commit" x1={248} y1={72} x2={314} y2={72} stroke={danger} strokeWidth={2.2} />
      <Label x={281} y={50} size={16} fill={danger}>
        commit
      </Label>
      <SketchRect seedKey="key/repo" x={320} y={20} w={124} h={104} rounded stroke={danger} strokeWidth={2.2} />
      <Label x={382} y={72} mono size={17}>
        Git repo
      </Label>

      <SketchRect seedKey="key/env" x={16} y={176} w={224} h={104} rounded stroke={success} strokeWidth={2.2} />
      <Label x={128} y={214} mono size={17} weight={600}>
        .env
      </Label>
      <Label x={128} y={244} mono size={16} fill={success}>
        GROQ_API_KEY=gsk_…
      </Label>
      <SketchArrow seedKey="key/read" x1={248} y1={228} x2={314} y2={228} stroke={success} strokeWidth={2.2} />
      <SketchRect seedKey="key/process" x={320} y={176} w={124} h={104} rounded stroke={success} strokeWidth={2.2} />
      <Label x={382} y={228} mono size={16}>
        process.env
      </Label>
      <Label x={128} y={310} size={16} fill={success}>
        ไม่ขึ้น Git
      </Label>
    </Frame>
  );
}
