import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Output, Sources, Steps, Summary } from '../components';
import { Decisions, PausedResult, PausedState, StopGate } from '../visuals/part-34';
import { listings, meta, outputs, topics } from './part-34.data';

const APPROVAL = 'การหยุดรออนุมัติ';

export default function Part34() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="34-001"
        section="Opening"
        title={<>ให้คนอนุมัติก่อนเรียกเครื่องมือ</>}
        body={<>agent ที่ถือเครื่องมือลบไฟล์ไม่ควรลงมือเองทุกครั้ง · บทนี้ทำให้มันหยุดรอคนอนุมัติก่อน</>}
        visual={<StopGate />}
      />

      <Explain
        id="34-002"
        section={APPROVAL}
        topic="approval"
        phase="know"
        title={<>agent หยุดก่อนถึงเครื่องมือ</>}
        body={<><C>humanInTheLoopMiddleware</C> สั่งให้ agent หยุดที่คำขอเรียกเครื่องมือที่ระบุไว้ · หยุดแล้วรอคนอนุมัติจึงทำต่อ</>}
        visual={<StopGate highlight="gate" />}
      />
      <Example
        id="34-003"
        section={APPROVAL}
        topic="approval"
        phase="know"
        title={<>หนึ่งบรรทัดที่ทำให้หยุด</>}
        body={<>วาง middleware ตัวนี้ใน <C>createAgent</C> · รอบแรก agent จึงไม่เรียก <C>delete_file</C> แต่หยุดรอ</>}
        snippet="middleware-line"
        lines={[[33, 39]]}
      />

      <Anatomy
        id="34-004"
        section={APPROVAL}
        topic="approval"
        phase="parts"
        title={<>บอกว่าตัวไหนต้องให้คนอนุมัติ</>}
        pieces={[
          { text: 'middleware: [' },
          { text: 'humanInTheLoopMiddleware(', n: 1 },
          { text: '{ interruptOn: ', n: 2 },
          { text: '{ ' },
          { text: 'delete_file', n: 3 },
          { text: ': ' },
          { text: 'true', n: 4 },
          { text: ' } })],' },
        ]}
        items={[
          <>middleware ที่ LangChain เตรียมไว้</>,
          <><C>interruptOn</C> — รายชื่อที่ต้องอนุมัติ</>,
          <><C>delete_file</C> — ชื่อเครื่องมือ</>,
          <><C>true</C> หยุด · <C>false</C> ทำเลย</>,
        ]}
      />
      <Explain
        id="34-005"
        section={APPROVAL}
        topic="approval"
        phase="parts"
        title={<>true หยุด · false ผ่าน · ไม่ใส่ก็ผ่าน</>}
        body={<>ค่าของแต่ละเครื่องมือมีสามแบบ: <C>true</C> หยุดรออนุมัติ · <C>false</C> ทำทันที · ไม่อยู่ในรายการก็ทำทันที</>}
        visual={<StopGate highlight="gate" />}
      />
      <Explain
        id="34-006"
        section={APPROVAL}
        topic="approval"
        phase="parts"
        title={<>ตอนหยุด ผลบอกว่าอะไรค้าง</>}
        body={<><C>__interrupt__</C> ติดมากับผลของ <C>invoke</C> · ข้างในบอกชื่อเครื่องมือกับ <C>args</C> ที่จะใช้</>}
        visual={<PausedResult />}
      />
      <Anatomy
        id="34-007"
        section={APPROVAL}
        topic="approval"
        phase="parts"
        title={<>กลับไปทำต่อด้วย <C>Command</C></>}
        body={<>ห่อด้วย <C>new Command({'{ … }'})</C> แล้วเรียก agent อีกครั้งใน thread เดิม</>}
        pieces={[
          { text: '{ resume: ', n: 1 },
          { text: '{ decisions: ', n: 2 },
          { text: '[{ type: "approve" }]', n: 3 },
          { text: ' } }' },
        ]}
        items={[
          <>ช่องที่ใส่คำตอบกลับไป</>,
          <>รายการคำตัดสินของคนตรวจ</>,
          <><C>approve</C> — ทำตามที่ขอ</>,
        ]}
      />
      <Explain
        id="34-008"
        section={APPROVAL}
        topic="approval"
        phase="parts"
        title={<>คนตรวจเลือกได้สามแบบ</>}
        body={<><C>approve</C> ทำตามที่ขอ · <C>reject</C> ไม่ทำ แล้วบอกเหตุผล · <C>edit</C> แก้ <C>args</C> ก่อนทำ</>}
        visual={<Decisions />}
      />
      <Explain
        id="34-009"
        section={APPROVAL}
        topic="approval"
        phase="parts"
        title={<>หยุดกลางทางได้ เพราะ <C>state</C> ถูกเก็บ</>}
        body={<>ตอนหยุด LangGraph เขียน <C>state</C> ของ thread ลง <C>checkpointer</C> · ไม่มีที่เก็บก็กลับมาทำต่อไม่ได้</>}
        visual={<PausedState />}
      />

      <Example
        id="34-010"
        section={APPROVAL}
        topic="approval"
        phase="example"
        title={<>รอบแรก: หยุดจริง</>}
        body={<><C>example()</C> ส่งคำสั่งลบไฟล์เข้าไป · ผลที่ได้หยุดที่ <C>delete_file</C> แล้วรออนุมัติ</>}
        snippet="example-stop"
        lines={[[40, 40], [42, 42], [45, 46]]}
      />
      <Example
        id="34-011"
        section={APPROVAL}
        topic="approval"
        phase="example"
        title={<>อนุมัติแล้ว agent ทำต่อ</>}
        body={<><C>Command</C> ที่ <C>approve</C> ไปใน thread เดิม · agent จึงเรียกเครื่องมือแล้วตอบ</>}
        snippet="example-resume"
        lines={[[52, 52], [54, 54]]}
      />

      <Error
        id="34-012"
        section={APPROVAL}
        topic="approval"
        phase="watchout"
        title={<>resume ด้วย <C>thread_id</C> คนละตัว</>}
        symptom={<>agent เริ่มคำขอใหม่ ไม่มีอะไรให้อนุมัติ</>}
        cause={<>state ตอนหยุดถูกเก็บใต้ <C>thread_id</C> เดิม</>}
        fix={<>ส่ง config ก้อนเดิมทุกครั้ง</>}
        visual={<PausedState state="other" />}
      />
      <Error
        id="34-013"
        section={APPROVAL}
        topic="approval"
        phase="watchout"
        title={<>เครื่องมืออันตรายที่อยู่นอก <C>interruptOn</C></>}
        symptom={<>agent ลบไฟล์เองโดยไม่มีใครเห็น</>}
        cause={<>ชื่อที่ไม่อยู่ในรายการถูกเรียกทันที</>}
        fix={<>ใส่ทุกเครื่องมือที่มีผลข้างเคียง</>}
        visual={<StopGate highlight="bypass" />}
      />

      <Steps
        id="34-014"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/34-human-in-the-loop/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 34</C></>,
        ]}
      />
      <Output
        id="34-015"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="34-016"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ข้อ 1 จึงได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="34-017"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>agent หยุดก่อนเครื่องมือที่ระบุใน <C>interruptOn</C></>,
          <>ต่อด้วย <C>Command</C> + <C>decisions</C> ใน thread เดิม</>,
          <>บท 35: เทสต์ agent ด้วยโมเดลปลอม</>,
        ]}
      />
      <Sources
        id="34-018"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop">docs: human-in-the-loop</A>,
          <A href="https://reference.langchain.com/javascript/langchain/index/humanInTheLoopMiddleware">reference: humanInTheLoopMiddleware</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/interrupts">docs: LangGraph interrupts</A>,
        ]}
      />
    </Deck>
  );
}
