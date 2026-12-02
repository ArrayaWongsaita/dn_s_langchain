// Drawings of Part 22: chapter 06's loop against one call, the wrapper that holds the primary and the fallback, the
// wrapper as a runnable (invoke and pipe), which failures the fallback can save, and the list the option needs.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchLine, SketchPath, SketchRect } from '../components';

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

/**
 * Chapter 06 on the left: our own `try/catch` walking a list of provider cards. Chapter 22 on the right: the same cards
 * inside one `withFallbacks` box. Props light the side a slide is about (`highlight="loop"`), the single call (`"call"`)
 * or the list of cards inside it (`"list"`).
 */
export function LoopOrCall({ highlight }: { highlight?: 'loop' | 'call' | 'list' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const loop = highlight === 'loop';
  const call = highlight === 'call';
  const list = highlight === 'list';
  return (
    <Frame name="loop-or-call" width={480} height={280} labels="ซ้าย: บท 06 เขียน try/catch ไล่การ์ดทีละใบ ขวา: บท 22 การ์ดทั้งสองอยู่ในกล่อง withFallbacks ใบเดียว">
      <SketchRect seedKey="p22/lc/left" x={8} y={28} w={220} h={236} rounded stroke={loop ? accent : INK} strokeWidth={loop ? 2.4 : 1.4} fill={loop ? accent : undefined} />
      <Label x={24} y={50} anchor="start" size={15} fill={MUTED}>
        บท 06
      </Label>
      <SketchRect seedKey="p22/lc/try" x={24} y={64} w={188} h={44} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={118} y={86} size={15} mono>
        try / catch
      </Label>
      <SketchArrow seedKey="p22/lc/down-1" x1={118} y1={110} x2={118} y2={124} stroke={MUTED} strokeWidth={1.8} />
      <SketchRect seedKey="p22/lc/groq-06" x={56} y={128} w={124} h={34} rounded stroke={INK} strokeWidth={1.5} />
      <Label x={118} y={145} size={15} mono>
        groq
      </Label>
      <Label x={196} y={145} size={18} fill={danger} weight={700}>
        ✗
      </Label>
      <SketchArrow seedKey="p22/lc/down-2" x1={118} y1={164} x2={118} y2={178} stroke={MUTED} strokeWidth={1.8} />
      <SketchRect seedKey="p22/lc/tokenme-06" x={56} y={182} w={124} h={34} rounded stroke={INK} strokeWidth={1.5} />
      <Label x={118} y={199} size={15} mono>
        tokenme
      </Label>
      <Label x={196} y={199} size={18} fill={success} weight={700}>
        ✓
      </Label>
      <Label x={118} y={242} size={15} fill={MUTED}>
        ไล่ทีละค่าย
      </Label>

      <SketchRect seedKey="p22/lc/right" x={252} y={28} w={220} h={236} rounded stroke={call ? accent : INK} strokeWidth={call ? 2.4 : 1.4} fill={call ? accent : undefined} />
      <Label x={268} y={50} anchor="start" size={15} fill={MUTED}>
        บท 22
      </Label>
      <SketchRect seedKey="p22/lc/wrapper" x={268} y={64} w={188} h={44} rounded stroke={call ? accent : INK} strokeWidth={call ? 2.6 : 1.6} fill={call ? accent : undefined} />
      <Label x={362} y={86} size={15} mono>
        withFallbacks
      </Label>
      <SketchArrow seedKey="p22/lc/down-3" x1={362} y1={110} x2={362} y2={124} stroke={MUTED} strokeWidth={1.8} />
      <SketchPath seedKey="p22/lc/bracket" d="M288,128 H278 V218 H288" stroke={list ? accent : MUTED} strokeWidth={list ? 2.2 : 1.6} />
      <SketchRect seedKey="p22/lc/groq-22" x={294} y={128} w={138} h={34} rounded stroke={list ? accent : INK} strokeWidth={list ? 2.6 : 1.5} fill={list ? accent : undefined} />
      <Label x={363} y={145} size={15} mono>
        groq
      </Label>
      <Label x={448} y={145} size={18} fill={danger} weight={700}>
        ✗
      </Label>
      <SketchRect seedKey="p22/lc/tokenme-22" x={294} y={182} w={138} h={34} rounded stroke={list ? accent : INK} strokeWidth={list ? 2.6 : 1.5} fill={list ? accent : undefined} />
      <Label x={363} y={199} size={15} mono>
        tokenme
      </Label>
      <Label x={448} y={199} size={18} fill={success} weight={700}>
        ✓
      </Label>
      <Label x={362} y={242} size={15} fill={MUTED}>
        LangChain ห่อให้
      </Label>
    </Frame>
  );
}

/**
 * One call: the question goes into the `withFallbacks` box that holds the broken primary (✗) and the fallback (✓), and an
 * answer comes out. `highlight="walk"` lights the way in, `"answer"` lights the card that answered and the way out.
 */
export function FallbackWrap({ highlight }: { highlight?: 'walk' | 'answer' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const walk = highlight === 'walk';
  const answered = highlight === 'answer';
  return (
    <Frame name="fallback-wrap" width={480} height={300} labels="คำถามเข้าไปในกล่อง withFallbacks ที่มีการ์ด brokenGroq ที่พังกับการ์ด tokenme ที่ตอบได้ แล้วได้คำตอบออกมา">
      <SketchRect seedKey="p22/wrap/question" x={8} y={116} w={84} h={56} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={50} y={144} size={16}>
        คำถาม
      </Label>
      <SketchArrow seedKey="p22/wrap/in" x1={94} y1={144} x2={120} y2={144} stroke={walk ? accent : INK} strokeWidth={walk ? 2.8 : 1.8} />

      <SketchRect seedKey="p22/wrap/box" x={124} y={48} w={232} h={200} rounded stroke={answered ? success : INK} strokeWidth={answered ? 2.4 : 1.8} />
      <Label x={240} y={72} size={15} mono>
        withFallbacks
      </Label>
      <SketchRect seedKey="p22/wrap/primary" x={140} y={88} w={200} h={48} rounded stroke={INK} strokeWidth={1.5} />
      <Label x={240} y={112} size={15} mono>
        brokenGroq
      </Label>
      <Label x={318} y={112} size={17} fill={danger} weight={700}>
        ✗
      </Label>
      <SketchArrow seedKey="p22/wrap/next" x1={240} y1={136} x2={240} y2={154} stroke={walk ? accent : MUTED} strokeWidth={walk ? 2.4 : 1.6} />
      <SketchRect seedKey="p22/wrap/fallback" x={140} y={156} w={200} h={48} rounded stroke={answered ? success : INK} strokeWidth={answered ? 2.8 : 1.5} fill={answered ? success : undefined} />
      <Label x={240} y={180} size={15} mono>
        tokenme
      </Label>
      <Label x={318} y={180} size={17} fill={success} weight={700}>
        ✓
      </Label>

      <SketchArrow seedKey="p22/wrap/out" x1={358} y1={144} x2={388} y2={144} stroke={answered ? success : INK} strokeWidth={answered ? 2.8 : 1.8} />
      <SketchRect seedKey="p22/wrap/answer" x={392} y={116} w={80} h={56} rounded stroke={answered ? success : INK} strokeWidth={answered ? 2.6 : 1.6} />
      <Label x={432} y={144} size={16}>
        คำตอบ
      </Label>
    </Frame>
  );
}

/**
 * What `withFallbacks` returns is still a runnable: it drops into a chain with `.pipe` (pale: chapter 17's idea) and it
 * takes `.invoke` on its own. `highlight="invoke"` lights the direct call, `"pipe"` the chain.
 */
export function RunnableResult({ highlight }: { highlight?: 'invoke' | 'pipe' }) {
  const accent = roleColour('accent');
  const pipe = highlight === 'pipe';
  const invoke = highlight === 'invoke';
  return (
    <Frame name="runnable-result" width={480} height={180} labels="ตัวห่อ withFallbacks ต่อใน chain ด้วย .pipe ระหว่าง prompt กับ parser และเรียกตรงๆ ด้วย .invoke ได้คำตอบ">
      <SketchRect seedKey="p22/run/prompt" x={8} y={44} w={96} h={48} rounded stroke={INK} strokeWidth={1.5} />
      <Label x={56} y={68} size={15} mono>
        prompt
      </Label>
      <SketchArrow seedKey="p22/run/pipe-1" x1={104} y1={68} x2={136} y2={68} stroke={pipe ? accent : MUTED} strokeWidth={pipe ? 2.6 : 1.5} />
      <Label x={120} y={28} size={14} mono fill={pipe ? accent : MUTED}>
        .pipe
      </Label>
      <SketchRect seedKey="p22/run/wrapper" x={140} y={44} w={176} h={48} rounded stroke={invoke ? accent : INK} strokeWidth={invoke ? 2.8 : 1.8} fill={invoke ? accent : undefined} />
      <Label x={228} y={68} size={15} mono>
        withFallbacks
      </Label>
      <SketchArrow seedKey="p22/run/pipe-2" x1={316} y1={68} x2={348} y2={68} stroke={pipe ? accent : MUTED} strokeWidth={pipe ? 2.6 : 1.5} />
      <Label x={332} y={28} size={14} mono fill={pipe ? accent : MUTED}>
        .pipe
      </Label>
      <SketchRect seedKey="p22/run/parser" x={352} y={44} w={120} h={48} rounded stroke={INK} strokeWidth={1.5} />
      <Label x={412} y={68} size={15} mono>
        parser
      </Label>

      <SketchArrow seedKey="p22/run/invoke" x1={228} y1={92} x2={228} y2={112} stroke={invoke ? accent : MUTED} strokeWidth={invoke ? 2.6 : 1.6} />
      <Label x={240} y={102} anchor="start" size={14} mono fill={invoke ? accent : MUTED}>
        .invoke
      </Label>
      <SketchRect seedKey="p22/run/answer" x={180} y={116} w={96} h={48} rounded stroke={INK} strokeWidth={1.5} />
      <Label x={228} y={140} size={16}>
        คำตอบ
      </Label>
    </Frame>
  );
}

/**
 * Two kinds of failure: a provider having trouble (401, 429, 5xx) which the next card may survive, and a bad request
 * (400) which every provider refuses the same way.
 */
export function WhenToFallBack() {
  const danger = roleColour('danger');
  const success = roleColour('success');
  return (
    <Frame name="when-to-fallback" width={480} height={290} labels="ซ้าย: error จากค่าย 401 429 5xx ตัวสำรองช่วยได้ ขวา: คำขอผิด 400 ทุกค่ายปฏิเสธเหมือนกัน">
      <SketchRect seedKey="p22/when/left" x={8} y={24} w={228} h={240} rounded stroke={INK} strokeWidth={1.4} />
      <Label x={122} y={50} size={16} weight={600}>
        ค่ายมีปัญหา
      </Label>
      <SketchRect seedKey="p22/when/c1" x={40} y={76} w={164} h={36} rounded stroke={INK} strokeWidth={1.5} />
      <Label x={122} y={94} size={15}>
        401 key ผิด
      </Label>
      <SketchRect seedKey="p22/when/c2" x={40} y={122} w={164} h={36} rounded stroke={INK} strokeWidth={1.5} />
      <Label x={122} y={140} size={15}>
        429 limit ครบ
      </Label>
      <SketchRect seedKey="p22/when/c3" x={40} y={168} w={164} h={36} rounded stroke={INK} strokeWidth={1.5} />
      <Label x={122} y={186} size={15}>
        5xx ค่ายล่ม
      </Label>
      <SketchArrow seedKey="p22/when/helped" x1={122} y1={208} x2={122} y2={224} stroke={success} strokeWidth={2.2} />
      <Label x={122} y={240} size={15} fill={success} weight={600}>
        ตัวสำรองช่วย
      </Label>

      <SketchRect seedKey="p22/when/right" x={252} y={24} w={220} h={240} rounded stroke={INK} strokeWidth={1.4} />
      <Label x={362} y={50} size={16} weight={600}>
        คำขอผิด
      </Label>
      <SketchRect seedKey="p22/when/c4" x={292} y={76} w={140} h={36} rounded stroke={INK} strokeWidth={1.5} />
      <Label x={362} y={94} size={15} mono>
        400
      </Label>
      <SketchArrow seedKey="p22/when/refused" x1={362} y1={114} x2={362} y2={124} stroke={danger} strokeWidth={2} />
      <Label x={362} y={146} size={30} fill={danger} weight={700}>
        ✗
      </Label>
      <Label x={362} y={240} size={15} fill={danger} weight={600}>
        ทุกค่ายปฏิเสธ
      </Label>
    </Frame>
  );
}

/** The option wants a list: one card straight in fails, the same card inside `[ ]` works. */
export function ListShape() {
  const danger = roleColour('danger');
  const success = roleColour('success');
  return (
    <Frame name="list-shape" width={480} height={210} labels="บน: fallbacks รับการ์ดใบเดียวโดยไม่ใส่วงเล็บ จึงผิด ล่าง: การ์ดอยู่ในวงเล็บเหลี่ยมเป็นรายการ จึงถูก">
      <Label x={8} y={52} anchor="start" size={16} mono>
        fallbacks:
      </Label>
      <SketchRect seedKey="p22/list/one" x={116} y={30} w={116} h={44} rounded stroke={INK} strokeWidth={1.5} />
      <Label x={174} y={52} size={15} mono>
        tokenme
      </Label>
      <Label x={252} y={52} size={22} fill={danger} weight={700}>
        ✗
      </Label>
      <Label x={280} y={52} anchor="start" size={14} fill={danger}>
        ใบเดียว ไม่มีวงเล็บ
      </Label>

      <Label x={8} y={152} anchor="start" size={16} mono>
        fallbacks:
      </Label>
      <Label x={118} y={152} size={26} mono>
        [
      </Label>
      <SketchRect seedKey="p22/list/many" x={136} y={130} w={116} h={44} rounded stroke={INK} strokeWidth={1.5} />
      <Label x={194} y={152} size={15} mono>
        tokenme
      </Label>
      <Label x={270} y={152} size={26} mono>
        ]
      </Label>
      <Label x={294} y={152} size={22} fill={success} weight={700}>
        ✓
      </Label>
      <Label x={320} y={152} anchor="start" size={14} fill={success}>
        รายการ ใส่วงเล็บ
      </Label>

      <SketchLine seedKey="p22/list/rule" x1={8} y1={102} x2={472} y2={102} stroke={MUTED} strokeWidth={1} dashed />
    </Frame>
  );
}
