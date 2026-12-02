// Drawings of Part 4: one request that ends four ways, axios's rule over those ways, the error object axios
// throws (with or without the server's answer), and try/catch drawn as a net under the call.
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

type Way = 'ok' | 'client' | 'server' | 'none';

const WAYS: { key: Way; y: number; text: string }[] = [
  { key: 'ok', y: 34, text: '200 · สำเร็จ' },
  { key: 'client', y: 102, text: '4xx · เราส่งผิด' },
  { key: 'server', y: 170, text: '5xx · เซิร์ฟเวอร์พัง' },
  { key: 'none', y: 238, text: 'ไม่ตอบ · เน็ตหลุด' },
];

/**
 * One request leaving the program and the four answers it can meet: 200, 4xx (our mistake), 5xx (the server broke),
 * or nothing at all. `highlight` lights the way the slide is about.
 */
export function Outcomes({ highlight }: { highlight?: Way }) {
  const accent = roleColour('accent');
  return (
    <Frame name="outcomes" width={460} height={330} labels="คำขอหนึ่งครั้งแยกได้สี่ทาง: 200 สำเร็จ, 4xx เราส่งผิด, 5xx เซิร์ฟเวอร์พัง, ไม่ตอบ เน็ตหลุด">
      <SketchRect seedKey="p4/ways/request" x={12} y={136} w={84} h={56} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={54} y={164}>คำขอ</Label>

      <SketchPath seedKey="p4/ways/trunk" d="M96,164 H150" stroke={INK} strokeWidth={1.8} />
      <SketchPath seedKey="p4/ways/spine" d="M150,62 V266" stroke={INK} strokeWidth={1.8} />

      {WAYS.map((way) => {
        const lit = highlight === way.key;
        const missing = way.key === 'none';
        return (
          <g key={way.key}>
            <SketchArrow seedKey={`p4/ways/arrow-${way.key}`} x1={150} y1={way.y + 28} x2={204} y2={way.y + 28} stroke={lit ? accent : INK} strokeWidth={lit ? 2.4 : 1.6} />
            <SketchRect
              seedKey={`p4/ways/box-${way.key}`}
              x={206}
              y={way.y}
              w={242}
              h={56}
              rounded
              stroke={lit ? accent : missing ? MUTED : INK}
              strokeWidth={lit ? 2.6 : 1.6}
              fill={lit ? accent : undefined}
              dashed={missing}
            />
            <Label x={327} y={way.y + 28} fill={lit ? accent : missing ? MUTED : INK} weight={lit ? 600 : undefined}>
              {way.text}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

/**
 * axios's rule drawn as one split: a 2xx answer comes back as a value, every other answer is thrown.
 * The `fetch` comparison lives in the slide's text, not here.
 */
export function AxiosRule() {
  const success = roleColour('success');
  const danger = roleColour('danger');
  return (
    <Frame name="axios-rule" width={460} height={300} labels="คำขอหนึ่งครั้ง: ตอบ 2xx ได้ response กลับมา, ตอบอย่างอื่น axios โยน error ออกมา">
      <SketchRect seedKey="p4/rule/request" x={12} y={118} w={96} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={60} y={150}>คำขอ</Label>

      <SketchPath seedKey="p4/rule/trunk" d="M108,150 H158" stroke={INK} strokeWidth={1.8} />
      <SketchPath seedKey="p4/rule/spine" d="M158,82 V218" stroke={INK} strokeWidth={1.8} />

      <SketchArrow seedKey="p4/rule/to-ok" x1={158} y1={82} x2={224} y2={82} stroke={success} strokeWidth={2.2} />
      <SketchArrow seedKey="p4/rule/to-throw" x1={158} y1={218} x2={224} y2={218} stroke={danger} strokeWidth={2.2} />

      <SketchRect seedKey="p4/rule/ok" x={226} y={50} w={222} h={64} rounded stroke={success} strokeWidth={2.4} />
      <Label x={337} y={82} fill={success} weight={600}>
        2xx · ได้ response
      </Label>

      <SketchRect seedKey="p4/rule/throw" x={226} y={186} w={222} h={64} rounded stroke={danger} strokeWidth={2.4} />
      <Label x={337} y={218} fill={danger} weight={600}>
        ที่เหลือ · โยน error
      </Label>
    </Frame>
  );
}

/**
 * The error axios throws, opened up: the request it carries and, when the server answered, the answer inside
 * `response`. `noAnswer` is the case with nobody there: `response` is `undefined`; `wrong` paints that case as the
 * mistake of reading `status` anyway; `highlight` lights the field the slide is about.
 */
export function ThrownError({ noAnswer, wrong, highlight }: { noAnswer?: boolean; wrong?: boolean; highlight?: 'status' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const edge = wrong ? danger : MUTED;
  const lit = highlight === 'status' && !noAnswer;
  return (
    <Frame name="thrown-error" width={460} height={320} labels="error ที่ axios โยน: มี request และมี response ที่เก็บ status กับ data — หรือไม่มี response เลยเมื่อไม่มีใครตอบ">
      <SketchRect seedKey="p4/error/outer" x={12} y={12} w={436} h={296} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={34} y={44} anchor="start" mono weight={600} size={17}>
        AxiosError
      </Label>

      <SketchRect seedKey="p4/error/request" x={32} y={64} w={396} h={44} rounded stroke={INK} strokeWidth={1.4} />
      <Label x={52} y={86} anchor="start" mono>
        request: {'{ … }'}
      </Label>

      <SketchRect
        seedKey="p4/error/response"
        x={32}
        y={124}
        w={396}
        h={160}
        rounded
        stroke={noAnswer ? edge : INK}
        strokeWidth={noAnswer ? 1.8 : 1.6}
        dashed={noAnswer}
      />
      <Label x={52} y={152} anchor="start" mono fill={noAnswer ? edge : INK}>
        response
      </Label>

      {noAnswer ? (
        <Label x={230} y={210} mono size={17} fill={edge} weight={600}>
          undefined
        </Label>
      ) : (
        <g>
          {lit ? <SketchRect seedKey="p4/error/status" x={44} y={176} w={186} h={32} rounded stroke={accent} strokeWidth={2.2} fill={accent} /> : null}
          <Label x={52} y={192} anchor="start" mono fill={lit ? accent : INK} weight={lit ? 600 : undefined}>
            status: 401
          </Label>
          <Label x={52} y={232} anchor="start" mono>
            data: {'{ … }'}
          </Label>
        </g>
      )}
    </Frame>
  );
}

/**
 * try/catch as a net under the call: the call sits in `try`, the error drops into the net and lands in `catch`.
 * `leak` is the beginner's mistake: the call returns a promise without waiting for it, so the error flies past the net.
 */
export function SafetyNet({ leak }: { leak?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  return (
    <Frame name="safety-net" width={460} height={300} labels="try ครอบการเรียก, error ตกลงในตาข่าย catch — หรือหลุดออกไปเมื่อไม่ได้ await">
      <SketchRect seedKey="p4/net/try" x={92} y={8} w={276} h={88} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={112} y={36} anchor="start" mono weight={600} size={17}>
        try
      </Label>
      <Label x={112} y={70} anchor="start" mono fill={leak ? danger : INK}>
        {leak ? 'return run()' : 'await callGroq(key, q)'}
      </Label>

      {leak ? (
        <g>
          <SketchPath seedKey="p4/net/escape" d="M356,100 Q404,140 428,214" stroke={danger} strokeWidth={2.4} />
          <SketchArrow seedKey="p4/net/escape-head" x1={420} y1={200} x2={430} y2={228} stroke={danger} strokeWidth={2.4} head={9} />
          <Label x={340} y={148} anchor="end" size={15} fill={danger}>
            หลุดออกไป
          </Label>
        </g>
      ) : (
        <g>
          <SketchArrow seedKey="p4/net/drop" x1={230} y1={100} x2={230} y2={180} stroke={danger} strokeWidth={2.2} />
          <Label x={250} y={140} anchor="start" size={15} fill={danger}>
            error
          </Label>
        </g>
      )}

      <SketchPath seedKey="p4/net/bowl" d="M88,150 Q230,216 372,150" stroke={leak ? MUTED : accent} strokeWidth={leak ? 1.8 : 2.6} dashed={leak} />

      <SketchRect seedKey="p4/net/catch" x={92} y={214} w={276} h={64} rounded stroke={leak ? MUTED : INK} strokeWidth={leak ? 1.6 : 1.8} dashed={leak} />
      <Label x={230} y={246} mono weight={600} size={17} fill={leak ? MUTED : INK}>
        catch
      </Label>
    </Frame>
  );
}
