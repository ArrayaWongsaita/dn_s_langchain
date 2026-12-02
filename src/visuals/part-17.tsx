// Drawings of Part 17: the chain prompt → model → parser with the shape of the data on each arrow, the same three
// steps written by hand next to the one chain, and the chain as one Runnable that can be invoked or piped again.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchRect } from '../components';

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

/** One step of the chain: its name in mono, and under it what that step is in one word. */
function Step({ seed, x, y, w, h, name, note, stroke, nameFill, noteFill, weight, dashed, fill }: {
  seed: string;
  x: number;
  y: number;
  w: number;
  h: number;
  name: string;
  note: string;
  stroke: string;
  nameFill?: string;
  noteFill?: string;
  weight?: number;
  dashed?: boolean;
  fill?: string;
}) {
  const centre = x + w / 2;
  return (
    <g>
      <SketchRect seedKey={seed} x={x} y={y} w={w} h={h} rounded stroke={stroke} strokeWidth={weight ? 2.8 : 1.8} fill={fill} dashed={dashed} />
      <Label x={centre} y={y + 20} mono fill={nameFill ?? INK} weight={weight}>
        {name}
      </Label>
      <Label x={centre} y={y + 44} size={15} fill={noteFill ?? MUTED}>
        {note}
      </Label>
    </g>
  );
}

/**
 * The Part's one picture: three steps stacked down the page, `.pipe` on each arrow and the shape of the data that
 * travels on it — `{ language, text }` in, `messages`, `AIMessage`, `string` out. `highlight` lights the part under
 * discussion; `highlight="shapes"` follows the data from one arrow to the next; `wrong="missing"` is the first
 * watchout (a value the template needs is missing, so the first box fails and nothing after it runs) and
 * `wrong="order"` the second (the parser put before the model).
 */
export function ChainShape({ highlight, wrong }: { highlight?: 'shapes' | 'pipe' | 'prompt' | 'model' | 'parser'; wrong?: 'missing' | 'order' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const missing = wrong === 'missing';
  const swapped = wrong === 'order';
  const lit = (part: 'prompt' | 'model' | 'parser') => highlight === part;
  // The data itself is what the first know slide follows.
  const shapes = highlight === 'shapes';
  const travels = (extra?: boolean) => (shapes ? accent : extra ? accent : INK);

  // The same three boxes in the order the pipes are written: the parser comes second in the second watchout.
  const order = swapped ? ['prompt', 'parser', 'model'] : ['prompt', 'model', 'parser'];
  const tops = [56, 150, 244];
  const notes: Record<string, string> = {
    prompt: 'แม่แบบคำสั่ง',
    model: swapped ? 'ไม่ถูกเรียก' : 'โมเดล',
    parser: swapped ? 'ได้ messages' : 'ตัวแปลง',
  };
  // A box the data never reaches: dashed and grey.
  const dead = (name: string) => (swapped ? name === 'model' : missing ? name !== 'prompt' : false);
  // A box that fails.
  const broken = (name: string) => (swapped ? name === 'parser' : missing ? name === 'prompt' : false);
  // What leaves a step and travels on the arrow after it.
  const leaves = (name: string) => (name === 'prompt' ? 'messages' : name === 'model' ? 'AIMessage' : 'string');

  return (
    <Frame name="chain-shape" width={460} height={342} labels="chain: prompt รับ {language, text} คืน messages, model รับ messages คืน AIMessage, parser รับ AIMessage คืน string">
      <Label
        x={230}
        y={20}
        mono
        fill={missing ? danger : shapes || lit('prompt') ? accent : INK}
        weight={missing || lit('prompt') ? 600 : undefined}
      >
        {missing ? '{ text }' : '{ language, text }'}
      </Label>
      <SketchArrow
        seedKey="p17/chain/in"
        x1={230}
        y1={34}
        x2={230}
        y2={52}
        stroke={missing ? danger : shapes || lit('prompt') ? accent : INK}
        strokeWidth={missing || shapes || lit('prompt') ? 2.6 : 1.8}
      />

      {order.map((name, index) => (
        <g key={name}>
          <Step
            seed={`p17/chain/${name}`}
            x={118}
            y={tops[index]}
            w={224}
            h={60}
            name={name}
            note={notes[name]}
            stroke={broken(name) ? danger : dead(name) ? MUTED : lit(name as 'prompt' | 'model' | 'parser') ? accent : INK}
            nameFill={dead(name) ? MUTED : INK}
            noteFill={broken(name) ? danger : MUTED}
            weight={broken(name) || lit(name as 'prompt' | 'model' | 'parser') ? 600 : undefined}
            fill={lit(name as 'prompt' | 'model' | 'parser') ? accent : undefined}
            dashed={dead(name)}
          />
          {index < 2 ? (
            <g>
              <SketchArrow
                seedKey={`p17/chain/pipe/${index}`}
                x1={230}
                y1={tops[index] + 60}
                x2={230}
                y2={tops[index] + 94}
                stroke={dead(order[index + 1]) ? MUTED : travels(highlight === 'pipe')}
                strokeWidth={shapes || highlight === 'pipe' ? 2.6 : 1.8}
                dashed={dead(order[index + 1])}
              />
              <Label
                x={214}
                y={tops[index] + 77}
                size={15}
                mono
                anchor="end"
                fill={dead(order[index + 1]) ? MUTED : highlight === 'pipe' ? accent : MUTED}
                weight={highlight === 'pipe' ? 600 : undefined}
              >
                .pipe
              </Label>
              <Label
                x={246}
                y={tops[index] + 77}
                size={15}
                mono
                anchor="start"
                fill={dead(order[index + 1]) ? MUTED : shapes ? accent : INK}
                weight={shapes ? 600 : undefined}
              >
                {swapped && name === 'parser' ? 'ไม่ถึง' : leaves(name)}
              </Label>
            </g>
          ) : null}
        </g>
      ))}

      {missing || swapped ? null : (
        <>
          <SketchArrow seedKey="p17/chain/out" x1={230} y1={304} x2={230} y2={322} stroke={accent} strokeWidth={2.2} />
          <Label x={246} y={315} size={15} mono anchor="start" fill={accent}>
            string
          </Label>
        </>
      )}

      {missing ? (
        <>
          <Label x={112} y={86} size={15} anchor="end" fill={danger} weight={600}>
            พลาดตรงนี้
          </Label>
          <Label x={230} y={324} size={14} mono fill={danger}>
            {'Missing value for input variable `language`'}
          </Label>
        </>
      ) : null}
      {swapped ? (
        <Label x={352} y={180} size={15} mono anchor="start" fill={danger}>
          TypeError
        </Label>
      ) : null}
    </Frame>
  );
}

/**
 * The picture of the example: the three steps of `example()` called one by one (the top row, no arrows between them)
 * against the same three steps joined into one chain (the bottom row).
 */
export function StepsVsChain() {
  const accent = roleColour('accent');
  const boxes = [
    { key: 'prompt', name: 'prompt', note: 'เติมค่า' },
    { key: 'model', name: 'model', note: 'ตอบ' },
    { key: 'parser', name: 'parser', note: 'แปลง' },
  ];
  const xs = [12, 172, 332];
  return (
    <Frame name="steps-vs-chain" width={460} height={300} labels="แถวบนสามขั้นที่เรียกเอง 3 ครั้ง, แถวล่างสามขั้นเดิมต่อกันด้วย .pipe เรียกครั้งเดียว">
      <Label x={12} y={20} size={15} anchor="start" fill={MUTED}>
        เขียนเอง · เรียก 3 ครั้ง
      </Label>
      {boxes.map((box, index) => (
        <Step key={box.key} seed={`p17/vs/alone/${box.key}`} x={xs[index]} y={32} w={116} h={62} name={box.name} note={box.note} stroke={INK} />
      ))}

      <SketchArrow seedKey="p17/vs/join" x1={230} y1={104} x2={230} y2={128} stroke={accent} strokeWidth={2.4} />
      <Label x={246} y={116} size={15} mono anchor="start" fill={accent} weight={600}>
        .pipe
      </Label>

      <Label x={12} y={150} size={15} anchor="start" fill={MUTED}>
        chain · เรียกครั้งเดียว
      </Label>
      {boxes.map((box, index) => (
        <Step
          key={box.key}
          seed={`p17/vs/chain/${box.key}`}
          x={xs[index]}
          y={164}
          w={116}
          h={62}
          name={box.name}
          note={box.note}
          stroke={accent}
          nameFill={INK}
          noteFill={MUTED}
          weight={600}
          fill={accent}
        />
      ))}
      <SketchArrow seedKey="p17/vs/link/1" x1={132} y1={195} x2={168} y2={195} stroke={accent} strokeWidth={2.2} />
      <SketchArrow seedKey="p17/vs/link/2" x1={292} y1={195} x2={328} y2={195} stroke={accent} strokeWidth={2.2} />

      <SketchArrow seedKey="p17/vs/out" x1={390} y1={230} x2={390} y2={248} stroke={INK} strokeWidth={1.8} />
      <Label x={390} y={262} size={15} mono fill={accent}>
        string
      </Label>
    </Frame>
  );
}

/** The chain as one Runnable: put it in a box, and it can be invoked like a step or piped on like a step. */
export function ChainGrows() {
  const accent = roleColour('accent');
  const inner = [
    { key: 'prompt', name: 'prompt', x: 24 },
    { key: 'model', name: 'model', x: 190 },
    { key: 'parser', name: 'parser', x: 356 },
  ];
  return (
    <Frame name="chain-grows" width={520} height={290} labels="chain เป็นกล่องหนึ่งที่ข้างในมี prompt model parser ต่อกัน แล้วเรียก invoke ได้หรือเอาไป pipe ต่อได้อีก">
      <SketchRect seedKey="p17/grow/outer" x={8} y={28} w={504} h={108} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={24} y={52} size={16} mono anchor="start" fill={accent} weight={600}>
        chain
      </Label>
      {inner.map((box) => (
        <g key={box.key}>
          <SketchRect seedKey={`p17/grow/${box.key}`} x={box.x} y={66} w={140} h={48} rounded stroke={INK} strokeWidth={1.6} />
          <Label x={box.x + 70} y={90} mono>
            {box.name}
          </Label>
        </g>
      ))}
      <SketchArrow seedKey="p17/grow/link/1" x1={168} y1={90} x2={186} y2={90} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="p17/grow/link/2" x1={334} y1={90} x2={352} y2={90} stroke={INK} strokeWidth={1.8} />

      <SketchArrow seedKey="p17/grow/invoke" x1={130} y1={140} x2={130} y2={174} stroke={accent} strokeWidth={2.4} />
      <SketchArrow seedKey="p17/grow/pipe" x1={390} y1={140} x2={390} y2={174} stroke={accent} strokeWidth={2.4} />

      <SketchRect seedKey="p17/grow/out-invoke" x={8} y={180} w={244} h={70} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={130} y={204} size={15} mono>
        .invoke(values)
      </Label>
      <Label x={130} y={230} size={15} fill={accent}>
        ได้ string
      </Label>

      <SketchRect seedKey="p17/grow/out-pipe" x={268} y={180} w={244} h={70} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={390} y={204} size={15} mono>
        .pipe(...)
      </Label>
      <Label x={390} y={230} size={15} fill={accent}>
        chain อีกสาย
      </Label>
    </Frame>
  );
}
