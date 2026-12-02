// Drawings of Part 21: one call with a slot for a model card and two cards that fit it, the three fields of chapter 05
// mapped onto ChatOpenAI's options, the address the library completes, and the token budget of a model that thinks first.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

const TOKENME_BASE = 'https://api.tokenme.limited/api/v1';
const TOKENME_PATH = '/chat/completions';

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
 * The same call, with a slot for a model card: either card fits it, and each card points at its own provider.
 * Props: the call and its slot (`highlight="call"`), both cards (`highlight="cards"`), or the TokenMe card going in
 * where the Groq card was (`highlight="swap"`).
 */
export function ModelSwap({ highlight }: { highlight?: 'call' | 'cards' | 'swap' }) {
  const accent = roleColour('accent');
  const litCall = highlight === 'call';
  const litCards = highlight === 'cards';
  const litSwap = highlight === 'swap';
  return (
    <Frame name="model-swap" width={560} height={330} labels="โค้ดเดิม textOf มีช่อง model รับการ์ด ChatGroq ที่ชี้ไป Groq หรือการ์ด ChatOpenAI ที่ชี้ไป TokenMe">
      <SketchRect seedKey="p21/swap/code" x={8} y={92} w={168} h={150} rounded stroke={litCall ? accent : INK} strokeWidth={litCall ? 2.8 : 1.8} fill={litCall ? accent : undefined} />
      <Label x={92} y={122} size={17} weight={600}>
        โค้ดเดิม
      </Label>
      <Label x={92} y={150} size={15} mono fill={MUTED}>
        textOf(model)
      </Label>
      <SketchRect seedKey="p21/swap/slot" x={22} y={172} w={140} h={52} rounded stroke={litCall ? accent : MUTED} strokeWidth={litCall ? 2.4 : 1.6} dashed />
      <Label x={92} y={198} size={16} mono weight={600} fill={litCall ? accent : INK}>
        model
      </Label>

      <SketchArrow seedKey="p21/swap/groq-in" x1={208} y1={78} x2={170} y2={166} stroke={litSwap ? MUTED : INK} strokeWidth={litSwap ? 1.4 : 2} />
      <SketchArrow seedKey="p21/swap/tokenme-in" x1={208} y1={252} x2={170} y2={210} stroke={litSwap ? accent : INK} strokeWidth={litSwap ? 2.8 : 2} />

      <SketchRect seedKey="p21/swap/groq" x={212} y={22} w={168} h={106} rounded stroke={litCards ? accent : INK} strokeWidth={litCards ? 2.8 : 1.8} fill={litCards ? accent : undefined} />
      <Label x={296} y={52} size={16} mono weight={600}>
        ChatGroq
      </Label>
      <Label x={296} y={80} size={14} fill={MUTED}>
        ชี้ไป Groq
      </Label>
      <Label x={296} y={104} size={13} mono fill={MUTED}>
        qwen/qwen3.8-27b
      </Label>

      <SketchRect seedKey="p21/swap/tokenme" x={212} y={206} w={168} h={106} rounded stroke={litCards || litSwap ? accent : INK} strokeWidth={litCards || litSwap ? 2.8 : 1.8} fill={litCards ? accent : undefined} />
      <Label x={296} y={236} size={16} mono weight={600}>
        ChatOpenAI
      </Label>
      <Label x={296} y={264} size={14} fill={MUTED}>
        ชี้ไป TokenMe
      </Label>
      <Label x={296} y={288} size={13} mono fill={MUTED}>
        deepseek-v4.1-flash
      </Label>

      <SketchArrow seedKey="p21/swap/to-groq" x1={384} y1={75} x2={418} y2={75} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="p21/swap/groq/server" x={422} y={43} w={130} h={64} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={487} y={75} size={17}>
        Groq
      </Label>

      <SketchArrow seedKey="p21/swap/to-tokenme" x1={384} y1={259} x2={418} y2={259} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="p21/swap/tokenme/server" x={422} y={227} w={130} h={64} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={487} y={259} size={17}>
        TokenMe
      </Label>

      <SketchArrow seedKey="p21/swap/same" x1={92} y1={248} x2={92} y2={278} stroke={MUTED} strokeWidth={1.8} />
      <Label x={92} y={302} size={15} fill={MUTED}>
        invoke อันเดิม
      </Label>
    </Frame>
  );
}

type Field = 'url' | 'model' | 'apiKey';

const FIELDS: { field: Field; name: string; option: string; note: string }[] = [
  { field: 'url', name: 'url', option: 'baseURL', note: 'ที่อยู่ของเซิร์ฟเวอร์' },
  { field: 'model', name: 'model', option: 'model', note: 'ชื่อรุ่นของค่ายนั้น' },
  { field: 'apiKey', name: 'apiKey', option: 'apiKey', note: 'key ของค่ายนั้น' },
];

/**
 * The three fields of chapter 05's card, one per row, beside the option of ChatOpenAI that holds the same thing.
 * Props: the row a slide is about (`highlight="url"`), or the two rows that keep their name (`highlight="names"`).
 */
export function FieldMap({ highlight }: { highlight?: 'url' | 'names' }) {
  const accent = roleColour('accent');
  return (
    <Frame name="field-map" width={540} height={306} labels="สามช่องของการ์ดบท 05 คือ url, model, apiKey จับคู่กับตัวเลือกของ ChatOpenAI คือ baseURL, model, apiKey">
      <Label x={8} y={12} anchor="start" size={14} fill={MUTED}>
        การ์ดของบท 05
      </Label>
      <Label x={532} y={12} anchor="end" size={14} fill={MUTED}>
        ตัวเลือกของ ChatOpenAI
      </Label>
      {FIELDS.map((row, index) => {
        const y = 38 + index * 90;
        const lit = highlight === row.field || (highlight === 'names' && row.field !== 'url');
        return (
          <g key={row.field}>
            <SketchRect seedKey={`p21/field/${row.field}/left`} x={8} y={y} w={196} h={66} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.6 : 1.5} fill={lit ? accent : undefined} />
            <Label x={26} y={y + 33} anchor="start" size={16} mono weight={600}>
              {row.name}
            </Label>

            <SketchArrow seedKey={`p21/field/${row.field}/arrow`} x1={212} y1={y + 33} x2={252} y2={y + 33} stroke={lit ? accent : MUTED} strokeWidth={lit ? 2.2 : 1.6} />

            <SketchRect seedKey={`p21/field/${row.field}/right`} x={260} y={y} w={272} h={66} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.6 : 1.5} fill={lit ? accent : undefined} />
            <Label x={278} y={y + 33} anchor="start" size={16} mono weight={600}>
              {row.option}
            </Label>
            <Label x={514} y={y + 35} anchor="end" size={13} fill={MUTED}>
              {row.note}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

/**
 * The endpoint the curl shows, cut where our `baseURL` stops: the library appends `/chat/completions` itself.
 * Props: the mistake (`wrong`), where the full endpoint goes in and the path is appended a second time.
 */
export function UrlSplit({ wrong }: { wrong?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  if (wrong) {
    return (
      <Frame name="url-split-wrong" width={540} height={300} labels="ใส่ที่อยู่เต็มลง baseURL แล้วไลบรารีเติม /chat/completions อีกที path จึงซ้ำ">
        <SketchRect seedKey="p21/url/base" x={8} y={30} w={524} h={62} rounded stroke={danger} strokeWidth={2.6} dashed />
        <Label x={24} y={61} anchor="start" size={13} mono fill={danger}>
          {TOKENME_BASE + TOKENME_PATH}
        </Label>
        <Label x={24} y={112} anchor="start" size={15} fill={danger} weight={600}>
          ที่อยู่เต็มใส่ลง baseURL
        </Label>

        <SketchRect seedKey="p21/url/added" x={8} y={140} w={524} h={62} rounded stroke={danger} strokeWidth={2.6} dashed />
        <Label x={24} y={171} anchor="start" size={16} mono fill={danger}>
          {TOKENME_PATH}
        </Label>
        <Label x={24} y={222} anchor="start" size={15} fill={danger} weight={600}>
          ไลบรารีเติมอีกที
        </Label>

        <SketchArrow seedKey="p21/url/dup" x1={270} y1={228} x2={270} y2={246} stroke={danger} strokeWidth={2} />
        <Label x={270} y={272} size={13} mono fill={danger}>
          …/api/v1/chat/completions/chat/completions
        </Label>
      </Frame>
    );
  }
  return (
    <Frame name="url-split" width={540} height={300} labels="ที่อยู่ของ TokenMe แบ่งเป็นฐาน /api/v1 ที่เราส่งใน baseURL กับส่วน /chat/completions ที่ไลบรารีเติมเอง">
      <SketchRect seedKey="p21/url/base" x={8} y={30} w={330} h={62} rounded stroke={accent} strokeWidth={2.8} fill={accent} />
      <Label x={24} y={61} anchor="start" size={14} mono weight={600}>
        {TOKENME_BASE}
      </Label>
      <SketchRect seedKey="p21/url/added" x={342} y={30} w={190} h={62} rounded stroke={MUTED} strokeWidth={1.8} dashed />
      <Label x={356} y={61} anchor="start" size={15} mono fill={MUTED}>
        {TOKENME_PATH}
      </Label>

      <SketchLine seedKey="p21/url/base/bracket" x1={12} y1={100} x2={334} y2={100} stroke={accent} strokeWidth={2} />
      <SketchLine seedKey="p21/url/added/bracket" x1={346} y1={100} x2={528} y2={100} stroke={MUTED} strokeWidth={1.6} />
      <Label x={173} y={122} size={15} fill={accent} weight={600}>
        ที่เราส่งใน baseURL
      </Label>
      <Label x={437} y={122} size={15} fill={MUTED}>
        ที่ไลบรารีเติมเอง
      </Label>

      <SketchRect seedKey="p21/url/result" x={8} y={168} w={524} h={62} rounded stroke={success} strokeWidth={2.4} />
      <Label x={24} y={199} anchor="start" size={13} mono fill={success}>
        POST …/api/v1/chat/completions
      </Label>
      <Label x={24} y={252} anchor="start" size={15} fill={MUTED}>
        คำขอจริงไปถึง path ที่ถูก
      </Label>
    </Frame>
  );
}

/**
 * The token budget of a model that thinks before it writes: the thinking spends the budget first, so a small
 * `maxTokens` leaves nothing for `content`.
 */
export function ThinkingBudget() {
  const warning = roleColour('warning');
  const success = roleColour('success');
  const danger = roleColour('danger');
  return (
    <Frame name="thinking-budget" width={540} height={286} labels="แถบ maxTokens 100 หมดไปกับการคิดก่อนตอบจึงไม่เหลือที่ให้คำตอบ เทียบกับ maxTokens 500 ที่มีที่ให้ทั้งการคิดและคำตอบ">
      <Label x={8} y={16} anchor="start" size={15} mono fill={danger} weight={600}>
        maxTokens 100
      </Label>
      <SketchRect seedKey="p21/budget/think-small" x={8} y={32} w={504} h={60} rounded stroke={warning} strokeWidth={2} fill={warning} />
      <Label x={260} y={62} size={16}>
        คิดก่อนตอบ
      </Label>
      <Label x={512} y={114} anchor="end" size={15} fill={danger} weight={600}>
        ไม่เหลือที่ให้คำตอบ
      </Label>

      <Label x={8} y={158} anchor="start" size={15} mono fill={success} weight={600}>
        maxTokens 500
      </Label>
      <SketchRect seedKey="p21/budget/think" x={8} y={174} w={352} h={60} rounded stroke={warning} strokeWidth={2} fill={warning} />
      <Label x={184} y={204} size={16}>
        คิดก่อนตอบ
      </Label>
      <SketchRect seedKey="p21/budget/answer" x={360} y={174} w={152} h={60} rounded stroke={success} strokeWidth={2.4} fill={success} />
      <Label x={436} y={204} size={16}>
        คำตอบ
      </Label>
      <Label x={512} y={256} anchor="end" size={15} fill={success} weight={600}>
        content มีข้อความ
      </Label>
    </Frame>
  );
}
