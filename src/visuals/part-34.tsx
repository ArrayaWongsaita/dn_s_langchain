// Drawings of Part 34: the agent loop with a stop gate in front of the tool and the person who approves it, the value
// that waits at the pause, the three decisions a reviewer makes, and the checkpointer a paused run is kept in.
import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';
/** The parts a slide is not about: pale enough that the lit part is the only dark thing on the picture. */
const DIM = '#a9a9a9';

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
 * The Part's one picture: the agent loop — the model above, the tool below, one arrow down and one arrow back up — with
 * a stop gate on the way to the tool and a person wired into the gate. `highlight="gate"` is the pause, `"human"` the
 * person who answers, and `"bypass"` the mistake: the call runs straight through a gate nobody set.
 */
export function StopGate({ highlight }: { highlight?: 'gate' | 'human' | 'bypass' }) {
  const danger = roleColour('danger');
  const success = roleColour('success');
  const accent = roleColour('accent');
  const bypass = highlight === 'bypass';
  const gateLit = highlight === 'gate';
  const humanLit = highlight === 'human';
  const pale = (part: 'gate' | 'human' | 'loop') =>
    highlight !== undefined && !bypass && highlight !== part ? DIM : INK;
  return (
    <Frame
      name={`stop-gate-${highlight ?? 'all'}`}
      width={460}
      height={330}
      labels="ลูปของ agent: โมเดลอยู่บน เครื่องมือ delete_file อยู่ล่าง ลูกศรลงผ่านป้ายหยุด STOP ที่มีคนอนุมัติต่อเข้าที่ป้าย แล้วผลของเครื่องมือวิ่งกลับขึ้นไปที่โมเดล"
    >
      <SketchRect seedKey="p34/gate/model" x={150} y={40} w={280} h={56} rounded stroke={pale('loop')} strokeWidth={1.6} />
      <Label x={290} y={68} size={19} fill={pale('loop')}>
        โมเดล
      </Label>

      {bypass ? (
        <SketchArrow seedKey="p34/gate/detour" x1={356} y1={100} x2={356} y2={210} stroke={danger} strokeWidth={2.6} />
      ) : (
        <g>
          <SketchArrow seedKey="p34/gate/in" x1={270} y1={100} x2={270} y2={120} head={9} stroke={pale('loop')} strokeWidth={1.8} />
          <SketchArrow seedKey="p34/gate/out" x1={270} y1={188} x2={270} y2={210} head={10} stroke={pale('loop')} strokeWidth={1.8} />
        </g>
      )}
      <SketchArrow seedKey="p34/gate/up" x1={400} y1={212} x2={400} y2={100} stroke={pale('loop')} strokeWidth={1.8} />

      <SketchRect
        seedKey="p34/gate/stop"
        x={212}
        y={126}
        w={116}
        h={56}
        rounded
        dashed={bypass}
        stroke={bypass ? DIM : danger}
        strokeWidth={bypass ? 1.4 : gateLit ? 3 : 2.4}
        fill={bypass ? undefined : danger}
      />
      <Label x={270} y={154} fill={bypass ? DIM : INK} weight={600}>
        หยุดรออนุมัติ
      </Label>

      <SketchRect
        seedKey="p34/gate/human"
        x={16}
        y={126}
        w={158}
        h={56}
        rounded
        stroke={humanLit ? success : pale('human')}
        strokeWidth={humanLit ? 2.8 : 1.6}
        fill={humanLit ? accent : undefined}
      />
      <Label x={95} y={154} weight={humanLit ? 600 : undefined} fill={humanLit ? INK : pale('human')}>
        คนอนุมัติ
      </Label>
      <SketchArrow
        seedKey="p34/gate/approve"
        x1={178}
        y1={154}
        x2={206}
        y2={154}
        head={10}
        stroke={humanLit ? success : pale('human')}
        strokeWidth={humanLit ? 2.4 : 1.6}
      />

      <SketchRect
        seedKey="p34/gate/tools"
        x={150}
        y={216}
        w={280}
        h={56}
        rounded
        stroke={bypass ? danger : pale('loop')}
        strokeWidth={bypass ? 2.6 : 1.6}
      />
      <Label x={290} y={232} fill={bypass ? danger : pale('loop')} weight={bypass ? 600 : undefined}>
        เครื่องมือ
      </Label>
      <Label x={290} y={258} mono fill={bypass ? danger : pale('loop')} weight={bypass ? 600 : undefined}>
        delete_file
      </Label>
    </Frame>
  );
}

/** The value that waits at the pause: the tool the model asked for, with its arguments, and what a reviewer may answer. */
export function PausedResult() {
  return (
    <Frame
      name="paused-result"
      width={460}
      height={300}
      labels="ค่าที่ค้างตอนหยุด: actionRequests บอกชื่อ delete_file กับ args name a.txt และ reviewConfigs บอก allowedDecisions"
    >
      <SketchRect seedKey="p34/result/outer" x={12} y={12} w={436} h={276} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={30} y={40} anchor="start" size={17} weight={600}>
        ค่าที่ค้างตอนหยุด
      </Label>

      <Label x={30} y={86} anchor="start" mono>
        actionRequests
      </Label>
      <SketchRect seedKey="p34/result/actions" x={30} y={104} w={400} h={62} rounded stroke={MUTED} strokeWidth={1.4} />
      <Label x={46} y={125} anchor="start" mono>
        name: &quot;delete_file&quot;
      </Label>
      <Label x={46} y={151} anchor="start" mono>
        args: {'{ name: "a.txt" }'}
      </Label>

      <Label x={30} y={196} anchor="start" mono>
        reviewConfigs
      </Label>
      <SketchRect seedKey="p34/result/reviews" x={30} y={214} w={400} h={62} rounded stroke={MUTED} strokeWidth={1.4} />
      <Label x={46} y={245} anchor="start" mono>
        allowedDecisions: [ … ]
      </Label>
    </Frame>
  );
}

type Decision = { type: string; what: string };

const DECISIONS: Decision[] = [
  { type: 'approve', what: 'ทำตามที่ขอ' },
  { type: 'reject', what: 'ไม่ทำ แล้วบอกเหตุผล' },
  { type: 'edit', what: 'แก้ args ก่อนทำ' },
];

/** The three buttons of the reviewer: what each one does with the tool call that is waiting. */
export function Decisions({ highlight }: { highlight?: 'approve' | 'reject' | 'edit' }) {
  const accent = roleColour('accent');
  return (
    <Frame name="decisions" width={460} height={252} labels="สามปุ่มของคนตรวจ: approve ทำตามที่ขอ, reject ไม่ทำแล้วบอกเหตุผล, edit แก้ args ก่อนทำ">
      {DECISIONS.map((decision, index) => {
        const y = 16 + index * 84;
        const lit = highlight === decision.type;
        const faded = highlight !== undefined && !lit;
        return (
          <g key={decision.type}>
            <SketchRect
              seedKey={`p34/decisions/${decision.type}`}
              x={20}
              y={y}
              w={170}
              h={52}
              rounded
              stroke={lit ? accent : faded ? DIM : INK}
              strokeWidth={lit ? 2.8 : 1.6}
              fill={lit ? accent : undefined}
            />
            <Label x={105} y={y + 26} mono size={17} fill={lit ? INK : faded ? DIM : INK} weight={600}>
              {decision.type}
            </Label>
            <Label x={212} y={y + 26} anchor="start" fill={faded ? DIM : INK} weight={lit ? 600 : undefined}>
              {decision.what}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

/**
 * Why a pause needs a checkpointer: the run stops, the state goes into the box under the thread's id, and the resume
 * reads it back. `state="other"` is the mistake: the resume names another thread, so nothing is waiting there.
 */
export function PausedState({ state = 'kept' }: { state?: 'kept' | 'other' }) {
  const success = roleColour('success');
  const danger = roleColour('danger');
  const other = state === 'other';
  const tone = other ? danger : success;
  return (
    <Frame
      name={`paused-state-${state}`}
      width={460}
      height={306}
      labels={
        other
          ? 'agent หยุดกลางทาง, state ถูกเก็บใน checkpointer ใต้ thread_id hitl, แต่ resume ส่ง hitl2 จึงไม่มีอะไรค้างให้ทำต่อ'
          : 'agent หยุดกลางทาง, state ถูกเก็บใน checkpointer ใต้ thread_id hitl, resume ด้วย thread เดิมจึงทำต่อได้'
      }
    >
      <SketchRect seedKey="p34/state/stop" x={12} y={12} w={436} h={56} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={230} y={40} size={17}>
        agent หยุดกลางทาง
      </Label>
      <SketchArrow seedKey="p34/state/save" x1={230} y1={72} x2={230} y2={100} head={10} stroke={MUTED} strokeWidth={1.8} />
      <Label x={246} y={86} anchor="start" fill={MUTED}>
        บันทึก state
      </Label>

      <SketchRect seedKey="p34/state/box" x={12} y={104} w={436} h={92} rounded stroke={INK} strokeWidth={1.6} />
      <Label x={230} y={132} mono size={17} weight={600}>
        checkpointer
      </Label>
      <Label x={230} y={160} mono>
        thread_id: hitl
      </Label>

      <SketchArrow seedKey="p34/state/resume" x1={230} y1={200} x2={230} y2={228} head={10} stroke={MUTED} strokeWidth={1.8} />
      <Label x={246} y={214} anchor="start" mono fill={MUTED}>
        resume
      </Label>

      <SketchRect seedKey="p34/state/answer" x={12} y={232} w={436} h={56} rounded stroke={tone} strokeWidth={2.4} fill={tone} />
      <Label x={230} y={260} fill={INK} weight={600}>
        {other ? 'resume ด้วย hitl2 → ไม่มีอะไรค้าง' : 'resume ด้วย hitl → ทำต่อได้'}
      </Label>
    </Frame>
  );
}
