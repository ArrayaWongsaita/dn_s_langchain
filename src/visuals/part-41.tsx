// Drawings of Part 41: two chunk cards with a shared band, the real text at the cut with overlap 0 and 40,
// a ruler of the chunk with its overlap band, and what more overlap costs in chunks and repeated characters.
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

/** `1216` -> `1,216`, so a number in a drawing reads the same on every machine. */
const grouped = (value: number) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/**
 * The Part's one picture: the long text cut into two cards, where the tail of the first is repeated at the start
 * of the second. `highlight="band"` lights the two bands and the arrow that carries the text across.
 */
export function OverlapCards({ highlight }: { highlight?: 'band' }) {
  const accent = roleColour('accent');
  const lit = highlight === 'band';
  return (
    <Frame name="overlap-cards" width={460} height={330} labels="ข้อความยาว ตัดเป็นชิ้นที่ 1 และชิ้นที่ 2 ท้ายชิ้นที่ 1 ถูกยกไปไว้ต้นชิ้นที่ 2">
      <SketchRect seedKey="p41/cards/strip" x={12} y={12} w={436} h={40} rounded stroke={INK} strokeWidth={1.8} />
      <Label x={230} y={32}>
        คู่มือพนักงาน · 619 ตัวอักษร
      </Label>

      <SketchArrow seedKey="p41/cards/arrow" x1={230} y1={56} x2={230} y2={84} stroke={MUTED} strokeWidth={1.6} />
      <Label x={244} y={70} anchor="start" size={15} fill={MUTED}>
        ตัด
      </Label>

      <SketchRect seedKey="p41/cards/one" x={12} y={92} w={436} h={84} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={28} y={114} anchor="start" weight={600}>
        ชิ้นที่ 1
      </Label>
      <SketchLine seedKey="p41/cards/one/line1" x1={34} y1={140} x2={322} y2={140} stroke={MUTED} strokeWidth={1.5} />
      <SketchLine seedKey="p41/cards/one/line2" x1={34} y1={160} x2={288} y2={160} stroke={MUTED} strokeWidth={1.5} />

      <SketchRect
        seedKey="p41/cards/one/band"
        x={340}
        y={92}
        w={108}
        h={84}
        stroke={accent}
        strokeWidth={lit ? 2.8 : 1.8}
        fill={accent}
      />
      <Label x={394} y={134} size={15} weight={lit ? 600 : undefined}>
        ท้ายชิ้น
      </Label>

      <SketchPath seedKey="p41/cards/elbow" d="M394,178 L394,204 L66,204" stroke={lit ? accent : MUTED} strokeWidth={lit ? 2.2 : 1.6} dashed />
      <SketchArrow seedKey="p41/cards/down" x1={66} y1={204} x2={66} y2={230} head={9} stroke={lit ? accent : MUTED} strokeWidth={lit ? 2.2 : 1.6} />
      <Label x={230} y={220} size={15} fill={lit ? accent : MUTED} weight={lit ? 600 : undefined}>
        ยกมาซ้ำ
      </Label>

      <SketchRect seedKey="p41/cards/two" x={12} y={236} w={436} h={84} rounded stroke={INK} strokeWidth={1.6} />
      <SketchRect
        seedKey="p41/cards/two/band"
        x={12}
        y={236}
        w={108}
        h={84}
        stroke={accent}
        strokeWidth={lit ? 2.8 : 1.8}
        fill={accent}
      />
      <Label x={66} y={278} size={15} weight={lit ? 600 : undefined}>
        ต้นชิ้น
      </Label>
      <Label x={136} y={258} anchor="start" weight={600}>
        ชิ้นที่ 2
      </Label>
      <SketchLine seedKey="p41/cards/two/line1" x1={142} y1={284} x2={430} y2={284} stroke={MUTED} strokeWidth={1.5} />
      <SketchLine seedKey="p41/cards/two/line2" x1={142} y1={304} x2={396} y2={304} stroke={MUTED} strokeWidth={1.5} />
    </Frame>
  );
}

const TAIL = '…้องยื่นคำขอล่วงหน้า อย่างน้อยสามวันทำการ';
const HEAD_ZERO = 'และให้หัวหน้างานอนุมัติก่อน การเบิกค่าเด…';
const HEAD_FORTY = 'อย่างน้อยสามวันทำการ และให้หัวหน้างานอนุ…';
/** The part of `HEAD_FORTY` that is also the end of the first chunk: the 20 characters the splitter really repeats. */
const REPEATED = 'อย่างน้อยสามวันทำการ';

type Panel = { header: string; head: ReactNode; tone: 'danger' | 'success' };

function boundaryPanels(state: 'cut' | 'both' | 'forty'): Panel[] {
  const zero: Panel = { header: 'overlap 0', head: HEAD_ZERO, tone: 'danger' };
  const forty: Panel = { header: 'overlap 40', head: HEAD_FORTY, tone: 'success' };
  if (state === 'cut') return [zero];
  if (state === 'forty') return [forty];
  return [zero, forty];
}

/**
 * The real text at the cut, as `runs/41-main.txt` prints it: the last 40 characters of chunk 1 and the first 40 of
 * chunk 2, once with `chunkOverlap: 0` and once with 40. `duplicate` colours the characters the splitter really repeats.
 */
export function BoundaryText({ state = 'both', duplicate }: { state?: 'cut' | 'both' | 'forty'; duplicate?: boolean }) {
  const accent = roleColour('accent');
  const panels = boundaryPanels(state);
  const height = panels.length === 2 ? 294 : 154;
  const lit = duplicate && state === 'forty';
  return (
    <Frame name="boundary-text" width={460} height={height} labels="ข้อความจริงตรงรอยตัดที่ overlap 0 และ overlap 40">
      {panels.map((panel, index) => {
        const top = 12 + index * 140;
        const tone = roleColour(panel.tone);
        return (
          <g key={panel.header}>
            <SketchRect seedKey={`p41/boundary/panel/${index}`} x={12} y={top} w={436} h={130} rounded stroke={tone} strokeWidth={lit ? 2.6 : 1.8} />
            <Label x={28} y={top + 20} anchor="start" size={15} mono fill={tone} weight={600}>
              {panel.header}
            </Label>
            <Label x={28} y={top + 48} anchor="start" size={14} fill={MUTED}>
              ท้ายชิ้นที่ 1
            </Label>
            <Label x={28} y={top + 70} anchor="start">
              {TAIL}
            </Label>
            <Label x={28} y={top + 96} anchor="start" size={14} fill={MUTED}>
              ต้นชิ้นที่ 2
            </Label>
            <Label x={28} y={top + 118} anchor="start">
              {lit && panel.header === 'overlap 40' ? (
                <>
                  <tspan fill={accent} fontWeight={600}>
                    {REPEATED}
                  </tspan>
                  {HEAD_FORTY.slice(REPEATED.length)}
                </>
              ) : (
                panel.head
              )}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

/**
 * One chunk drawn to scale: the whole bar is `chunkSize`, the tinted band at its end is `chunkOverlap`.
 * `wrong` sets an overlap as large as the chunk, which leaves no new text and is what the splitter refuses.
 */
export function OverlapRuler({ size, overlap, wrong }: { size: number; overlap: number; wrong?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const barX = 12;
  const barW = 436;
  const bandW = Math.max(0, Math.min(barW, Math.round((overlap / size) * barW)));
  const bandX = barX + barW - bandW;
  const colour = wrong ? danger : accent;
  const percent = Math.round((overlap / size) * 100);
  return (
    <Frame name="overlap-ruler" width={460} height={200} labels={`ชิ้นยาว ${grouped(size)} ตัวอักษร ท้ายที่ซ้ำ ${grouped(overlap)} ตัวอักษร`}>
      <SketchRect seedKey="p41/ruler/bar" x={barX} y={40} w={barW} h={64} rounded stroke={INK} strokeWidth={1.8} />
      {bandW > 0 ? (
        <SketchRect seedKey="p41/ruler/band" x={bandX} y={40} w={bandW} h={64} stroke={colour} strokeWidth={2.2} fill={colour} />
      ) : null}
      {bandX - barX > 60 ? (
        <>
          <SketchLine seedKey="p41/ruler/text1" x1={28} y1={62} x2={bandX - 16} y2={62} stroke={MUTED} strokeWidth={1.5} />
          <SketchLine seedKey="p41/ruler/text2" x1={28} y1={82} x2={bandX - 40} y2={82} stroke={MUTED} strokeWidth={1.5} />
        </>
      ) : null}
      <Label x={bandX + bandW / 2} y={72} mono weight={600} fill={wrong ? danger : INK}>
        {grouped(overlap)}
      </Label>

      <SketchLine seedKey="p41/ruler/dimension" x1={barX} y1={126} x2={barX + barW} y2={126} stroke={MUTED} strokeWidth={1.4} />
      <SketchLine seedKey="p41/ruler/tick-left" x1={barX} y1={118} x2={barX} y2={134} stroke={MUTED} strokeWidth={1.4} />
      <SketchLine seedKey="p41/ruler/tick-right" x1={barX + barW} y1={118} x2={barX + barW} y2={134} stroke={MUTED} strokeWidth={1.4} />
      <Label x={230} y={148} size={15} fill={MUTED}>
        size {grouped(size)}
      </Label>
      <Label x={230} y={182} fill={colour} weight={600}>
        {wrong ? 'เต็มแท่ง ไม่เหลือข้อความใหม่' : `${grouped(overlap)} = ${percent}% ของ size`}
      </Label>
    </Frame>
  );
}

// What more overlap costs on the chapter's own text (619 characters, chunkSize 200), measured with the installed
// @langchain/textsplitters: the chunk count the splitter returns and the characters it repeats across all chunks.
const COSTS = [
  { overlap: 0, chunks: 4, duplicated: 0 },
  { overlap: 40, chunks: 4, duplicated: 73 },
  { overlap: 150, chunks: 10, duplicated: 1216 },
];

/** The price of overlap: with a larger setting the same text yields more chunks and much more repeated text. */
export function OverlapCost({ highlight }: { highlight?: number }) {
  const primary = roleColour('primary');
  const accent = roleColour('accent');
  const most = Math.max(...COSTS.map((row) => row.duplicated));
  return (
    <Frame name="overlap-cost" width={460} height={240} labels="overlap 0 สี่ชิ้น ไม่มีข้อความซ้ำ, overlap 40 สี่ชิ้น ซ้ำ 73, overlap 150 สิบชิ้น ซ้ำ 1,216">
      <Label x={16} y={22} anchor="start" size={14} fill={MUTED}>
        overlap
      </Label>
      <Label x={128} y={22} anchor="start" size={14} fill={MUTED}>
        ชิ้น
      </Label>
      <Label x={238} y={22} anchor="start" size={14} fill={MUTED}>
        ตัวอักษรที่ซ้ำ
      </Label>
      {COSTS.map((row, index) => {
        const top = 42 + index * 56;
        const lit = highlight === index;
        const width = most === 0 ? 0 : Math.round((row.duplicated / most) * 130);
        return (
          <g key={row.overlap}>
            <SketchLine seedKey={`p41/cost/rule/${index}`} x1={12} y1={top + 40} x2={448} y2={top + 40} stroke={MUTED} strokeWidth={1.1} />
            <Label x={16} y={top + 20} anchor="start" mono fill={lit ? accent : INK} weight={lit ? 600 : undefined}>
              {grouped(row.overlap)}
            </Label>
            <Label x={128} y={top + 20} anchor="start" fill={lit ? accent : INK} weight={lit ? 600 : undefined}>
              {grouped(row.chunks)}
            </Label>
            {width > 0 ? (
              <SketchRect
                seedKey={`p41/cost/bar/${index}`}
                x={238}
                y={top + 9}
                w={width}
                h={22}
                stroke={lit ? accent : primary}
                strokeWidth={1.8}
                fill={lit ? accent : primary}
                fillStyle="hachure"
              />
            ) : null}
            <Label x={238 + width + 12} y={top + 20} anchor="start" size={15} mono fill={MUTED}>
              {grouped(row.duplicated)}
            </Label>
          </g>
        );
      })}
      <Label x={230} y={222} size={14} fill={MUTED}>
        size 200 · ข้อความ 619 ตัวอักษร
      </Label>
    </Frame>
  );
}
