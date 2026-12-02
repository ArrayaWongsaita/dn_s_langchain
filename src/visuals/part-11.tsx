// Drawings of Part 11: the four real answers of the chapter's example, the chances the model gives each next word,
// the dial that sets the randomness, and the `||` that swallows a 0.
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
 * The same question asked four times: at temperature 0 the run gave the same name twice, at 1 it gave two new ones.
 * Props: the row a slide is about (`highlight="1"`). Every name is what `runs/11-solutions.txt` printed.
 */
export function Answers({ highlight }: { highlight?: '0' | '1' }) {
  const accent = roleColour('accent');
  const rows = [
    { key: '0', y: 62, label: 'temperature 0', values: ['มิลค์', 'มิลค์'] },
    { key: '1', y: 144, label: 'temperature 1', values: ['มิ้น', 'ฉลาก'] },
  ];
  return (
    <Frame name="answers" width={460} height={216} labels="คำถาม ตั้งชื่อแมวหนึ่งชื่อ: temperature 0 ได้ มิลค์ มิลค์, temperature 1 ได้ มิ้น ฉลาก">
      <Label x={230} y={16} size={14} fill={MUTED}>
        &quot;ตั้งชื่อแมวหนึ่งชื่อ ตอบแค่ชื่อ&quot;
      </Label>
      <Label x={225} y={44} size={13} fill={MUTED}>
        ครั้งที่ 1
      </Label>
      <Label x={355} y={44} size={13} fill={MUTED}>
        ครั้งที่ 2
      </Label>
      {rows.map((row) => {
        const lit = highlight === row.key;
        return (
          <g key={row.key}>
            <Label x={16} y={row.y + 26} anchor="start" size={14} fill={lit ? accent : MUTED} mono>
              {row.label}
            </Label>
            {row.values.map((value, index) => (
              <g key={index}>
                <SketchRect
                  seedKey={`p11/answers/${row.key}/${index}`}
                  x={170 + index * 130}
                  y={row.y}
                  w={110}
                  h={52}
                  rounded
                  stroke={lit ? accent : INK}
                  strokeWidth={lit ? 2.6 : 1.6}
                  fill={lit ? accent : undefined}
                />
                <Label x={225 + index * 130} y={row.y + 26} size={19} weight={lit ? 600 : undefined}>
                  {value}
                </Label>
              </g>
            ))}
          </g>
        );
      })}
    </Frame>
  );
}

/**
 * The next word is not the most likely one every time: each candidate has its own chance (the bars), and this time the
 * model picked the middle one. The three names are the three names the chapter's run printed.
 */
export function NextWord() {
  const accent = roleColour('accent');
  const rows = [
    { name: 'มิลค์', w: 196, picked: false },
    { name: 'มิ้น', w: 132, picked: true },
    { name: 'ฉลาก', w: 76, picked: false },
  ];
  return (
    <Frame name="next-word" width={460} height={246} labels="ชื่อถัดไปแต่ละชื่อมีโอกาสไม่เท่ากัน (แท่งยาวไม่เท่ากัน) และครั้งนี้ได้ มิ้น">
      <Label x={124} y={18} anchor="start" size={14} fill={MUTED}>
        โอกาสของชื่อถัดไป
      </Label>
      {rows.map((row, index) => {
        const y = 54 + index * 64;
        return (
          <g key={row.name}>
            <SketchRect seedKey={`p11/next/name/${index}`} x={16} y={y} w={92} h={48} rounded stroke={row.picked ? accent : INK} strokeWidth={row.picked ? 2.4 : 1.6} />
            <Label x={62} y={y + 24} size={18}>
              {row.name}
            </Label>
            <SketchRect seedKey={`p11/next/bar/${index}`} x={124} y={y + 14} w={row.w} h={20} rounded stroke={row.picked ? accent : INK} strokeWidth={row.picked ? 2.4 : 1.4} fill={row.picked ? accent : undefined} />
            {row.picked ? (
              <Label x={124 + row.w + 14} y={y + 24} anchor="start" size={13} fill={accent}>
                ครั้งนี้
              </Label>
            ) : null}
          </g>
        );
      })}
    </Frame>
  );
}

/**
 * The dial of this chapter: 0 at the left (the same answer nearly every time) to 2 at the right (the most varied).
 * Props: where the knob sits, the two numbers printed under the ends (`ends`), a caption under the knob, and the dashed
 * caution note a watchout slide puts there.
 */
export function Dial({ at, ends, note, caution }: { at: number; ends?: boolean; note?: string; caution?: string }) {
  const accent = roleColour('accent');
  const warning = roleColour('warning');
  const x0 = 50;
  const x1 = 410;
  const axisY = 126;
  const pos = x0 + (Math.min(Math.max(at, 0), 2) / 2) * (x1 - x0);
  const under = Math.min(Math.max(pos, 84), 376);
  const number = (value: string, x: number) => (
    <Label x={x} y={168} size={16} mono fill={MUTED}>
      {value}
    </Label>
  );
  return (
    <Frame name="dial" width={460} height={218} labels={`หน้าปัดความสุ่มจาก 0 ถึง 2 วางที่ ${at}${caution ? ` · ${caution}` : ''}`}>
      <Label x={x0} y={50} anchor="start" size={16} fill={MUTED}>
        เดิมทุกครั้ง
      </Label>
      <Label x={x1} y={50} anchor="end" size={16} fill={MUTED}>
        หลากหลาย
      </Label>
      <Label x={pos} y={90} size={17} mono weight={600}>
        {String(at)}
      </Label>
      <SketchLine seedKey="p11/dial/track" x1={x0} y1={axisY} x2={x1} y2={axisY} stroke={INK} strokeWidth={2.2} />
      <SketchLine seedKey="p11/dial/tick0" x1={x0} y1={axisY - 11} x2={x0} y2={axisY + 11} stroke={INK} strokeWidth={2} />
      <SketchLine seedKey="p11/dial/tick2" x1={x1} y1={axisY - 11} x2={x1} y2={axisY + 11} stroke={INK} strokeWidth={2} />
      {ends ? <SketchLine seedKey="p11/dial/tick1" x1={(x0 + x1) / 2} y1={axisY - 8} x2={(x0 + x1) / 2} y2={axisY + 8} stroke={MUTED} strokeWidth={1.6} /> : null}
      <SketchLine seedKey="p11/dial/stem" x1={pos} y1={102} x2={pos} y2={axisY - 12} stroke={accent} strokeWidth={1.6} dashed />
      <SketchRect seedKey="p11/dial/knob" x={pos - 16} y={axisY - 13} w={32} h={26} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
      {ends ? (
        <>
          {number('0', x0)}
          {number('1', (x0 + x1) / 2)}
          {number('2', x1)}
        </>
      ) : null}
      {note ? (
        <Label x={under} y={196} size={14} fill={MUTED}>
          {note}
        </Label>
      ) : null}
      {caution ? (
        <Label x={under} y={196} size={14} fill={warning}>
          {caution}
        </Label>
      ) : null}
    </Frame>
  );
}

/**
 * The beginner's `||` against the plain value: `temperature || 0.7` turns a 0 into 0.7, `temperature` keeps it.
 */
export function FalsyZero() {
  const danger = roleColour('danger');
  const success = roleColour('success');
  const rows = [
    { y: 56, expr: 'temperature || 0.7', result: '0.7', colour: danger },
    { y: 138, expr: 'temperature', result: '0', colour: success },
  ];
  return (
    <Frame name="falsy-zero" width={460} height={212} labels="temperature || 0.7 ให้ 0.7 เพราะ 0 เป็น falsy, temperature ตรงๆ ให้ 0">
      <Label x={16} y={24} anchor="start" size={13} fill={MUTED}>
        เขียนแบบนี้
      </Label>
      <Label x={402} y={24} size={13} fill={MUTED}>
        ได้
      </Label>
      {rows.map((row, index) => (
        <g key={row.expr}>
          <SketchRect seedKey={`p11/falsy/box/${index}`} x={16} y={row.y} w={296} h={52} rounded stroke={row.colour} strokeWidth={2} />
          <Label x={32} y={row.y + 26} anchor="start" size={15} mono>
            {row.expr}
          </Label>
          <SketchArrow seedKey={`p11/falsy/arrow/${index}`} x1={320} y1={row.y + 26} x2={350} y2={row.y + 26} stroke={row.colour} strokeWidth={2} />
          <SketchRect seedKey={`p11/falsy/result/${index}`} x={360} y={row.y} w={84} h={52} rounded stroke={row.colour} strokeWidth={2.4} fill={row.colour} />
          <Label x={402} y={row.y + 26} size={17} mono weight={600}>
            {row.result}
          </Label>
        </g>
      ))}
    </Frame>
  );
}
