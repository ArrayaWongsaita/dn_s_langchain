// Drawings of Part 23: three provider cards collapsing into one function that takes a name, the two slots of that name,
// and where the name can live outside the code.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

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

const CARDS = ['ChatGroq', 'ChatOpenAI', 'ChatAnthropic'];

/**
 * Three import cards on the left, one function on the right that takes the provider's name as text.
 * `highlight="cards"` lights the three cards (each keeps its own options), `highlight="function"` lights the function
 * (the provider is in the name now), and `missing` draws the third card as a package that is not installed.
 */
export function ThreeToOne({ highlight, missing }: { highlight?: 'cards' | 'function'; missing?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const cards = roleColour('primary');
  const litCards = highlight === 'cards';
  const litFunction = highlight === 'function';
  const tops = [40, 116, 192];
  return (
    <Frame name="three-to-one" width={480} height={290} labels="สามการ์ด ChatGroq ChatOpenAI ChatAnthropic รวมเป็นฟังก์ชัน initChatModel ที่รับชื่อค่ายเป็นข้อความ">
      <Label x={96} y={22} fill={MUTED}>
        ที่ผ่านมา
      </Label>
      <Label x={380} y={22} fill={MUTED}>
        บทนี้
      </Label>

      {CARDS.map((name, index) => {
        const absent = missing === true && index === 2;
        return (
          <g key={name}>
            <SketchRect
              seedKey={`p23/three/card/${index}`}
              x={8}
              y={tops[index]}
              w={176}
              h={64}
              rounded
              stroke={absent ? danger : litCards ? cards : INK}
              strokeWidth={absent || litCards ? 2.6 : 1.6}
              fill={litCards && !absent ? cards : undefined}
              dashed={absent}
            />
            <Label x={96} y={absent ? 212 : tops[index] + 32} mono weight={litCards && !absent ? 600 : undefined}>
              {name}
            </Label>
            {absent ? (
              <Label x={96} y={240} size={16} fill={danger}>
                ยังไม่ได้ติดตั้ง
              </Label>
            ) : null}
          </g>
        );
      })}

      <SketchLine seedKey="p23/three/bracket" x1={192} y1={72} x2={192} y2={224} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="p23/three/arrow" x1={192} y1={148} x2={278} y2={148} stroke={INK} strokeWidth={2} />

      <SketchRect
        seedKey="p23/three/function"
        x={286}
        y={78}
        w={188}
        h={132}
        rounded
        stroke={litFunction ? accent : INK}
        strokeWidth={litFunction ? 2.8 : 1.6}
        fill={litFunction ? accent : undefined}
      />
      <Label x={380} y={118} mono weight={litFunction ? 600 : undefined}>
        initChatModel
      </Label>
      <Label x={380} y={152} mono>
        {'"groq:…"'}
      </Label>
    </Frame>
  );
}

/**
 * The name cut at its colon: the part before it picks the package and the class, the part after it is the model name
 * that the class receives. `wrong` puts a provider the library does not know in the first slot.
 */
export function TwoSlots({ highlight, wrong }: { highlight?: 'provider' | 'model'; wrong?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const litProvider = highlight === 'provider';
  const litModel = highlight === 'model';
  return (
    <Frame name="two-slots" width={480} height={200} labels="ชื่อ groq : qwen/qwen3.8-27b แยกเป็นค่ายกับชื่อโมเดล">
      <SketchRect
        seedKey="p23/slots/provider"
        x={18}
        y={36}
        w={150}
        h={64}
        rounded
        stroke={wrong ? danger : litProvider ? accent : INK}
        strokeWidth={wrong || litProvider ? 2.8 : 1.6}
        fill={litProvider && !wrong ? accent : undefined}
      />
      <Label x={93} y={68} mono weight={litProvider || wrong ? 600 : undefined} fill={wrong ? danger : INK}>
        {wrong ? 'grop' : 'groq'}
      </Label>
      <Label x={186} y={68} size={20} mono>
        :
      </Label>
      <SketchRect
        seedKey="p23/slots/model"
        x={204}
        y={36}
        w={258}
        h={64}
        rounded
        stroke={litModel ? accent : INK}
        strokeWidth={litModel ? 2.8 : 1.6}
        fill={litModel ? accent : undefined}
      />
      <Label x={333} y={68} mono weight={litModel ? 600 : undefined}>
        qwen/qwen3.8-27b
      </Label>

      {wrong ? (
        <>
          <Label x={93} y={132} fill={danger} weight={600}>
            ไม่มีในรายชื่อ
          </Label>
          <Label x={93} y={160} fill={danger}>
            ค่ายที่รองรับ
          </Label>
        </>
      ) : (
        <>
          <Label x={93} y={132}>
            เลือกแพ็กเกจ
          </Label>
          <Label x={93} y={160}>กับคลาส</Label>
        </>
      )}
      <Label x={333} y={132}>
        ส่งเป็น model
      </Label>
      <Label x={333} y={160}>ให้คลาสนั้น</Label>
    </Frame>
  );
}

/** The same name, but read from .env instead of typed into the code: the code does not name a provider at all. */
export function IdFromConfig() {
  const accent = roleColour('accent');
  const success = roleColour('success');
  return (
    <Frame name="id-from-config" width={480} height={330} labels=".env มี CHAT_MODEL, อ่านด้วย process.env.CHAT_MODEL, ส่งเข้า initChatModel, ได้โมเดลของค่ายนั้น">
      <SketchRect seedKey="p23/config/env" x={110} y={14} w={260} h={84} rounded stroke={success} strokeWidth={2.2} />
      <Label x={240} y={42} mono weight={600}>
        .env
      </Label>
      <Label x={240} y={72} mono>
        CHAT_MODEL=groq:…
      </Label>

      <SketchArrow seedKey="p23/config/read" x1={240} y1={102} x2={240} y2={136} stroke={success} strokeWidth={2.2} />
      <Label x={228} y={119} anchor="end" mono fill={success}>
        process.env.CHAT_MODEL
      </Label>

      <SketchRect seedKey="p23/config/call" x={110} y={140} w={260} h={64} rounded stroke={accent} strokeWidth={2.2} />
      <Label x={240} y={172} mono weight={600}>
        initChatModel(id)
      </Label>

      <SketchArrow seedKey="p23/config/made" x1={240} y1={208} x2={240} y2={242} stroke={accent} strokeWidth={2.2} />
      <SketchRect seedKey="p23/config/model" x={110} y={246} w={260} h={64} rounded stroke={accent} strokeWidth={2.2} />
      <Label x={240} y={278}>
        โมเดลของค่ายนั้น
      </Label>
    </Frame>
  );
}
