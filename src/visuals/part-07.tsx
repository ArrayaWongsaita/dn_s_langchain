// Drawings of Part 7: one question through the ChatGroq adapter, one code base for three providers, the four lines we used
// to write by hand against one line, the three packages, the object an invoke returns, and the two mistakes.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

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

/**
 * One question's way out and back: our code calls the adapter, the adapter builds the HTTP request for Groq, and the JSON
 * comes back as an AIMessage. Props: the box a slide is about (`highlight="adapter"`) or the four things of chapters 01–03
 * that now live inside the adapter (`highlight="rows"`).
 */
export function AdapterCall({ highlight }: { highlight?: 'adapter' | 'rows' }) {
  const accent = roleColour('accent');
  const litAdapter = highlight === 'adapter';
  const litRows = highlight === 'rows';
  const row = (y: number) => ({ stroke: litRows ? accent : INK, strokeWidth: litRows ? 2.4 : 1.4, fill: litRows ? accent : undefined });
  return (
    <Frame name="adapter-call" width={560} height={306} labels="โค้ดของเราเรียก model.invoke, ChatGroq ประกอบ url header body ให้, HTTP ไปที่ Groq, JSON กลับมาเป็น AIMessage ที่อ่าน choices[0] ให้แล้ว">
      <SketchRect seedKey="p7/call/code" x={8} y={24} w={148} h={92} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={82} y={56}>โค้ดของเรา</Label>
      <Label x={82} y={90} size={15} mono>
        model.invoke()
      </Label>

      <SketchArrow seedKey="p7/call/ask" x1={160} y1={70} x2={206} y2={70} stroke={INK} strokeWidth={2} />

      <SketchRect seedKey="p7/call/adapter" x={210} y={8} w={190} h={168} rounded stroke={litAdapter ? accent : INK} strokeWidth={litAdapter ? 2.8 : 1.8} fill={litAdapter ? accent : undefined} />
      <Label x={305} y={30} size={16} mono weight={600}>
        ChatGroq
      </Label>
      <SketchRect seedKey="p7/call/url" x={224} y={46} w={162} h={34} rounded {...row(46)} />
      <Label x={240} y={63} anchor="start" size={15} mono>
        url
      </Label>
      <SketchRect seedKey="p7/call/header" x={224} y={88} w={162} h={34} rounded {...row(88)} />
      <Label x={240} y={105} anchor="start" size={15} mono>
        Authorization
      </Label>
      <SketchRect seedKey="p7/call/body" x={224} y={130} w={162} h={34} rounded {...row(130)} />
      <Label x={240} y={147} anchor="start" size={15} mono>
        body
      </Label>

      <SketchArrow seedKey="p7/call/http" x1={404} y1={70} x2={450} y2={70} stroke={INK} strokeWidth={2} />
      <Label x={427} y={44} size={14} fill={MUTED}>
        HTTP
      </Label>

      <SketchRect seedKey="p7/call/server" x={454} y={24} w={98} h={92} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={503} y={70}>Groq</Label>

      <SketchArrow seedKey="p7/call/json" x1={503} y1={118} x2={503} y2={184} stroke={litRows ? accent : INK} strokeWidth={2} />
      <Label x={486} y={150} anchor="end" size={15} fill={MUTED}>
        JSON
      </Label>

      <SketchRect seedKey="p7/call/message" x={300} y={190} w={252} h={108} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={426} y={222} size={17} mono weight={600}>
        AIMessage
      </Label>
      <Label x={426} y={254} size={15} fill={litRows ? accent : MUTED} weight={litRows ? 600 : undefined}>
        อ่าน choices[0] ให้แล้ว
      </Label>
    </Frame>
  );
}

/** One code base, one adapter, three providers: the reason a library sits between our code and the model's API. */
export function LangChainWhat() {
  const accent = roleColour('accent');
  return (
    <Frame name="langchain-what" width={520} height={300} labels="โค้ดชุดเดียวเรียกผ่าน LangChain แล้วไปได้ทั้ง Groq, TokenMe และ Google">
      <SketchRect seedKey="p7/what/code" x={8} y={110} w={130} h={80} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={73} y={138} size={16}>
        โค้ดของเรา
      </Label>
      <Label x={73} y={166} size={13} mono>
        model.invoke()
      </Label>

      <SketchArrow seedKey="p7/what/to" x1={142} y1={150} x2={182} y2={150} stroke={INK} strokeWidth={2} />

      <SketchRect seedKey="p7/what/langchain" x={186} y={100} w={150} h={100} rounded stroke={accent} strokeWidth={2.8} fill={accent} />
      <Label x={261} y={134} size={17} mono weight={600}>
        LangChain
      </Label>
      <Label x={261} y={168} size={15}>
        ห่อ API ให้
      </Label>

      <SketchArrow seedKey="p7/what/groq" x1={340} y1={142} x2={366} y2={62} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="p7/what/tokenme" x1={340} y1={150} x2={366} y2={150} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="p7/what/google" x1={340} y1={158} x2={366} y2={238} stroke={INK} strokeWidth={1.8} />

      <SketchRect seedKey="p7/what/groq/b" x={370} y={28} w={136} h={64} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={438} y={60}>Groq</Label>
      <SketchRect seedKey="p7/what/tokenme/b" x={370} y={118} w={136} h={64} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={438} y={150}>TokenMe</Label>
      <SketchRect seedKey="p7/what/google/b" x={370} y={208} w={136} h={64} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={438} y={240}>Google</Label>
    </Frame>
  );
}

const HAND_ROWS = [
  { n: 1, name: 'URL', gloss: 'ที่อยู่' },
  { n: 2, name: 'Authorization', gloss: 'พา key ไป' },
  { n: 3, name: 'body', gloss: 'JSON ที่ส่ง' },
  { n: 4, name: 'choices[0]', gloss: 'อ่านคำตอบ' },
];

/** What chapters 01–03 wrote by hand, four lines, and what is left of them: one line of ChatGroq. */
export function HandWritten() {
  const accent = roleColour('accent');
  const success = roleColour('success');
  return (
    <Frame name="hand-written" width={540} height={306} labels="สี่อย่างที่เขียนเอง: URL, Authorization, body และการอ่าน choices[0] — เหลือบรรทัดเดียวคือ await model.invoke(question)">
      <Label x={8} y={20} anchor="start" size={15} fill={MUTED}>
        เขียนเองในบท 01–03
      </Label>
      {HAND_ROWS.map((item, index) => {
        const y = 40 + index * 66;
        return (
          <g key={item.n}>
            <SketchRect seedKey={`p7/hand/${item.n}`} x={8} y={y} w={264} h={56} rounded stroke={INK} strokeWidth={1.5} />
            <SketchRect seedKey={`p7/hand/${item.n}/n`} x={20} y={y + 15} w={22} h={22} rounded stroke={accent} strokeWidth={1.6} />
            <Label x={31} y={y + 26} size={13} mono fill={accent} weight={600}>
              {item.n}
            </Label>
            <Label x={52} y={y + 28} anchor="start" size={15} mono>
              {item.name}
            </Label>
            <Label x={262} y={y + 28} anchor="end" size={13} fill={MUTED}>
              {item.gloss}
            </Label>
          </g>
        );
      })}

      <SketchArrow seedKey="p7/hand/to" x1={280} y1={150} x2={296} y2={150} stroke={success} strokeWidth={2.2} />

      <SketchRect seedKey="p7/hand/one" x={300} y={106} w={232} h={88} rounded stroke={success} strokeWidth={2.6} fill={success} />
      <Label x={416} y={136} size={14} mono>
        model.invoke(question)
      </Label>
      <Label x={416} y={172} size={15}>
        ที่เหลือบรรทัดนี้
      </Label>
    </Frame>
  );
}

/** The three packages: the framework, the shared types, the adapter of one provider — and every provider has its own. */
export function Packages() {
  const accent = roleColour('accent');
  const rows = [
    { name: 'langchain', note: 'เฟรมเวิร์ก: chain, agent ของบทหลัง', lit: false },
    { name: '@langchain/core', note: 'type และคลาสกลางที่ทุกค่ายใช้', lit: false },
    { name: '@langchain/groq', note: 'adapter ของ Groq — ตัวที่บทนี้ใช้', lit: true },
  ];
  return (
    <Frame name="packages" width={520} height={328} labels="สามแพ็กเกจ: langchain, @langchain/core, @langchain/groq และแพ็กเกจของค่ายอื่น">
      {rows.map((row, index) => {
        const y = 10 + index * 90;
        return (
          <g key={row.name}>
            <SketchRect seedKey={`p7/pkg/${index}`} x={8} y={y} w={504} h={80} rounded stroke={row.lit ? accent : INK} strokeWidth={row.lit ? 2.6 : 1.6} fill={row.lit ? accent : undefined} />
            <Label x={24} y={y + 30} anchor="start" size={16} mono weight={600}>
              {row.name}
            </Label>
            <Label x={24} y={y + 62} anchor="start" size={15} fill={MUTED}>
              {row.note}
            </Label>
          </g>
        );
      })}
      <SketchRect seedKey="p7/pkg/others" x={8} y={278} w={504} h={42} rounded stroke={MUTED} strokeWidth={1.4} dashed />
      <Label x={24} y={299} anchor="start" size={13} mono fill={MUTED}>
        @langchain/openai · @langchain/google-genai
      </Label>
    </Frame>
  );
}

/** What `invoke` hands back: an object named AIMessage — not a string. */
export function MessageShape() {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  return (
    <Frame name="message-shape" width={520} height={280} labels="ผลที่ได้เป็น object ชื่อ AIMessage ไม่ใช่ string ข้อความ">
      <SketchRect seedKey="p7/msg/object" x={8} y={12} w={296} h={200} rounded stroke={accent} strokeWidth={2.6} fill={accent} />
      <Label x={156} y={60} size={18} mono weight={600}>
        AIMessage
      </Label>
      <SketchRect seedKey="p7/msg/inside" x={28} y={96} w={256} h={92} rounded stroke={MUTED} strokeWidth={1.4} dashed />
      <Label x={156} y={142} size={15} fill={MUTED}>
        บท 08 เปิดให้ดู
      </Label>
      <Label x={156} y={240} size={16} fill={accent} weight={600}>
        object
      </Label>

      <SketchRect seedKey="p7/msg/string" x={320} y={12} w={192} h={120} rounded stroke={MUTED} strokeWidth={1.6} dashed />
      <Label x={416} y={44} size={16} mono fill={MUTED}>
        &quot;สวัสดีครับ&quot;
      </Label>
      <SketchLine seedKey="p7/msg/wrong-a" x1={366} y1={76} x2={466} y2={112} stroke={danger} strokeWidth={2.4} />
      <SketchLine seedKey="p7/msg/wrong-b" x1={466} y1={76} x2={366} y2={112} stroke={danger} strokeWidth={2.4} />
      <Label x={416} y={160} size={16} fill={MUTED}>
        string
      </Label>
    </Frame>
  );
}

/** The key: ChatGroq reads GROQ_API_KEY from .env by itself, so the code holds no key. */
export function KeyFlow() {
  const success = roleColour('success');
  return (
    <Frame name="key-flow" width={520} height={246} labels="ไฟล์ .env มี GROQ_API_KEY, ChatGroq อ่าน key ให้เอง, และโค้ดไม่มี key">
      <SketchRect seedKey="p7/key/env" x={8} y={16} w={200} h={96} rounded stroke={success} strokeWidth={2.4} />
      <Label x={108} y={48} size={16} mono weight={600}>
        .env
      </Label>
      <Label x={108} y={84} size={13} mono fill={success}>
        GROQ_API_KEY=gsk_…
      </Label>

      <SketchArrow seedKey="p7/key/read" x1={212} y1={64} x2={268} y2={64} stroke={success} strokeWidth={2.2} />

      <SketchRect seedKey="p7/key/model" x={272} y={16} w={240} h={96} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={392} y={48} size={16} mono weight={600}>
        ChatGroq
      </Label>
      <Label x={392} y={84} size={15} fill={success}>
        อ่าน key ให้เอง
      </Label>

      <SketchRect seedKey="p7/key/code" x={8} y={150} w={504} h={84} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={24} y={178} anchor="start" size={13} mono>
        {'new ChatGroq({ model: "qwen/qwen3.8-27b" })'}
      </Label>
      <Label x={24} y={210} anchor="start" size={15} fill={MUTED}>
        ไม่มี key ในโค้ด
      </Label>
    </Frame>
  );
}

/** The model's name: the option is `model`, and its value is the provider's id, copied whole. */
export function ModelName() {
  const danger = roleColour('danger');
  const success = roleColour('success');
  return (
    <Frame name="model-name" width={520} height={200} labels="ช่องชื่อ model กับ id ที่ถูกต้อง เทียบกับ modelName และ id ที่ผิด">
      <SketchRect seedKey="p7/model/right" x={8} y={8} w={504} h={80} rounded stroke={success} strokeWidth={2.4} />
      <Label x={24} y={32} anchor="start" size={15} mono>
        model: &quot;qwen/qwen3.8-27b&quot;
      </Label>
      <Label x={24} y={62} anchor="start" size={14} fill={success}>
        ชื่อช่องนี้ และ id ตรงเป๊ะ
      </Label>

      <SketchRect seedKey="p7/model/wrong" x={8} y={112} w={504} h={80} rounded stroke={danger} strokeWidth={2.2} dashed />
      <Label x={24} y={136} anchor="start" size={15} mono fill={danger}>
        modelName: &quot;qwen3.8-27b&quot;
      </Label>
      <Label x={24} y={166} anchor="start" size={14} fill={danger}>
        ชื่อช่องผิด และ id ไม่ครบ
      </Label>
      <SketchLine seedKey="p7/model/wrong-a" x1={400} y1={126} x2={464} y2={178} stroke={danger} strokeWidth={2.4} />
      <SketchLine seedKey="p7/model/wrong-b" x1={464} y1={126} x2={400} y2={178} stroke={danger} strokeWidth={2.4} />
    </Frame>
  );
}
