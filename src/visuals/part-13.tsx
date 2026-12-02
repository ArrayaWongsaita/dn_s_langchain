// Drawings of Part 13: the answer as text that runs into the hard line where `maxTokens` stops it, the two finish
// reasons under one cap line, the quota a longer answer eats, and a reasoning model's thinking that spends the same
// budget before the answer starts.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

/** The cut answer of the real run (`runs/13-main.txt`), in the three lines the picture has room for. */
const ANSWER = ['เรื่องราวของแมวไม่ได้เป็นเพียง', 'เรื่องราวของสัตว์เลี้ยงตัวเล็กๆ', 'ในบ้าน แต่เป็นบทกวีที่'];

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
 * The topic's picture: the answer running into the cap line, and the thing a longer answer loses past it.
 * `highlight="cap"` marks the line, `highlight="reason"` the verdict under the bar, and `looksComplete` adds the
 * chip a reader believes before checking `finish_reason`.
 */
/**
 * The topic's picture: the answer running into the cap line, and the thing a longer answer loses past it.
 * `highlight="cap"` marks the line, `highlight="reason"` the verdict under the bar, `looksComplete` adds the
 * chip a reader believes before checking `finish_reason`, and `chip={false}` leaves the verdict off until a
 * slide has explained what it is.
 */
export function AnswerBar({ highlight, looksComplete, chip = true }: { highlight?: 'cap' | 'reason'; looksComplete?: boolean; chip?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const warning = roleColour('warning');
  const cap = highlight === 'cap';
  const reason = highlight === 'reason';
  const verdict = looksComplete ? danger : reason ? accent : MUTED;

  return (
    <Frame name="answer-bar" width={460} height={chip ? 300 : 214} labels="แท่งคำตอบที่เขียนไปจนชนเพดานที่เส้นตัด ที่เหลือถูกตัดทิ้ง finish_reason length">
      <Label x={26} y={34} anchor="start" size={15} fill={MUTED}>
        คำตอบ
      </Label>

      <SketchRect
        seedKey="p13/bar/answer"
        x={26}
        y={56}
        w={286}
        h={122}
        rounded
        stroke={cap ? accent : INK}
        strokeWidth={cap ? 2.8 : 2}
        fill={cap ? accent : undefined}
      />
      {ANSWER.map((line, index) => (
        <Label key={line} x={40} y={92 + index * 32} anchor="start" size={15}>
          {line}
        </Label>
      ))}

      <SketchLine seedKey="p13/bar/cap" x1={316} y1={42} x2={316} y2={192} stroke={cap ? accent : danger} strokeWidth={cap ? 4.5 : 3} />
      <Label x={316} y={26} size={15} fill={cap ? accent : danger} weight={cap ? 600 : undefined}>
        เพดาน
      </Label>

      <SketchRect seedKey="p13/bar/rest" x={328} y={56} w={108} h={122} rounded stroke={MUTED} strokeWidth={1.6} dashed />
      <Label x={382} y={104} size={14} fill={MUTED}>
        ที่เหลือ
      </Label>
      <Label x={382} y={128} size={14} fill={MUTED}>
        ถูกตัด
      </Label>

      {chip ? (
        <g>
          <SketchRect
            seedKey="p13/bar/verdict"
            x={26}
            y={214}
            w={262}
            h={44}
            rounded
            stroke={verdict}
            strokeWidth={reason || looksComplete ? 2.6 : 1.6}
            fill={reason ? accent : undefined}
          />
          <Label x={157} y={236} size={15} mono fill={reason ? INK : verdict}>
            finish_reason → length
          </Label>

          {looksComplete ? (
            <g>
              <SketchRect seedKey="p13/bar/looks" x={304} y={214} w={136} h={44} rounded stroke={warning} strokeWidth={2} dashed />
              <Label x={372} y={236} size={15} fill={warning}>
                ดูเหมือนจบ
              </Label>
            </g>
          ) : null}
        </g>
      ) : null}
    </Frame>
  );
}

/** The two finish reasons under one cap line: `stop` ends before the line, `length` stops dead on it. */
export function TwoReasons() {
  const success = roleColour('success');
  const danger = roleColour('danger');
  return (
    <Frame name="two-reasons" width={460} height={330} labels="เทียบสอง finish_reason: stop เขียนจบเองก่อนถึงเพดาน, length ชนเพดานแล้วหยุด">
      <SketchLine seedKey="p13/reasons/cap" x1={326} y1={44} x2={326} y2={248} stroke={MUTED} strokeWidth={2} dashed />
      <Label x={326} y={28} size={15} fill={MUTED}>
        เพดาน
      </Label>

      <SketchRect seedKey="p13/reasons/stop" x={30} y={50} w={240} h={64} rounded stroke={success} strokeWidth={2.4} />
      <Label x={44} y={82} anchor="start" size={15}>
        ฟ้าเป็นสีน้ำเงิน
      </Label>
      <Label x={30} y={138} anchor="start" size={14} mono fill={success}>
        finish_reason → stop
      </Label>
      <Label x={340} y={138} anchor="start" size={16} fill={success} weight={600}>
        จบเอง
      </Label>

      <SketchRect seedKey="p13/reasons/length" x={30} y={174} w={296} h={64} rounded stroke={danger} strokeWidth={2.4} />
      <Label x={44} y={206} anchor="start" size={15}>
        เรื่องราวของแมวไม่ได้เป็นเพียง
      </Label>
      <Label x={30} y={262} anchor="start" size={14} mono fill={danger}>
        finish_reason → length
      </Label>
      <Label x={340} y={262} anchor="start" size={16} fill={danger} weight={600}>
        ชนเพดาน
      </Label>
    </Frame>
  );
}

/** Every answer pours into the same quota: the longer it writes, the more of the tank is gone. */
export function QuotaTank() {
  const accent = roleColour('accent');
  return (
    <Frame name="quota-tank" width={460} height={330} labels="ถังโควตาที่ทุกคำตอบกินเข้าไป คำตอบยิ่งยาวยิ่งกินมาก">
      <SketchRect seedKey="p13/quota/tank" x={70} y={36} w={178} h={250} rounded stroke={INK} strokeWidth={2.2} />
      <SketchRect seedKey="p13/quota/used" x={74} y={160} w={170} h={122} rounded stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={159} y={92} size={17}>
        โควตา
      </Label>
      <Label x={159} y={214} size={16} fill={accent} weight={600}>
        ใช้ไป
      </Label>

      <SketchRect seedKey="p13/quota/answer" x={300} y={120} w={132} h={64} rounded stroke={INK} strokeWidth={2} />
      <Label x={366} y={152} size={16}>
        คำตอบ
      </Label>
      <SketchArrow seedKey="p13/quota/arrow" x1={296} y1={152} x2={256} y2={152} stroke={INK} strokeWidth={2} />
    </Frame>
  );
}

/** A reasoning model spends the one budget on thinking first, so a small cap leaves almost nothing to answer with. */
export function ThinkingBar() {
  const secondary = roleColour('secondary');
  const danger = roleColour('danger');
  return (
    <Frame name="thinking-bar" width={460} height={330} labels="แถบเดียวที่เพดานคุม: ส่วนคิดกินไปเกือบหมด เหลือส่วนตอบนิดเดียวแล้วชนเพดาน">
      <Label x={30} y={48} anchor="start" size={15} fill={MUTED}>
        token ทั้งหมดที่เพดานคุม
      </Label>

      <SketchRect seedKey="p13/think/bar" x={30} y={104} w={300} h={84} rounded stroke={INK} strokeWidth={2.2} />
      <SketchLine seedKey="p13/think/split" x1={242} y1={104} x2={242} y2={188} stroke={INK} strokeWidth={1.6} dashed />
      <Label x={136} y={146} size={16} fill={secondary} weight={600}>
        คิดก่อน
      </Label>
      <Label x={286} y={146} size={15}>
        ตอบ
      </Label>

      <SketchLine seedKey="p13/think/cap" x1={332} y1={88} x2={332} y2={206} stroke={danger} strokeWidth={3} />
      <Label x={332} y={70} size={15} fill={danger}>
        เพดาน
      </Label>

      <SketchRect seedKey="p13/think/verdict" x={30} y={238} w={262} h={44} rounded stroke={danger} strokeWidth={2} />
      <Label x={161} y={260} size={15} mono fill={danger}>
        finish_reason → length
      </Label>
      <Label x={30} y={306} anchor="start" size={14} fill={MUTED}>
        คำตอบถูกตัดก่อนเขียนจบ
      </Label>
    </Frame>
  );
}
