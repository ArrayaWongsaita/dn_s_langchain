import { A, B, C, Code, Cover, Deck, Error, Explain, Objectives, Output, Sources, Steps, Summary } from '../components';
import { ScriptCards, Socket, WhyFake } from '../visuals/part-35';
import { listings, meta, outputs, topics } from './part-35.data';

const FAKE = 'โมเดลปลอม';

export default function Part35() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="35-001"
        section="Opening"
        title={<>เทสต์ agent โดยไม่เรียก API</>}
        body={<>agent ของบท 27 เหมือนเดิม · ถอดโมเดลจริงออก เสียบตัวปลอมที่ตอบตามที่เราเตรียมไว้ · บทนี้ไม่ต้องใช้ key</>}
        visual={<Socket />}
      />
      <Objectives
        id="35-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>บอกได้ว่าทำไมเทสต์ไม่ควรเรียกโมเดลจริง</>,
          <>เขียนสคริปต์ให้ <C>fakeModel()</C> แล้วเสียบเข้า <C>createAgent</C> ได้</>,
          <>รู้ว่าเทสต์แบบนี้ตรวจอะไรได้และไม่ได้</>,
        ]}
      />

      <Explain
        id="35-003"
        section={FAKE}
        topic="fake"
        phase="know"
        title={<>agent ต่อโมเดลอะไรก็ได้ที่รูปร่างเดียวกัน</>}
        body={<><C>createAgent</C> เก็บโมเดลไว้ในช่อง <C>model</C> · ตัวปลอมสืบทอดคลาสเดียวกับ <C>ChatGroq</C> จึงเสียบแทนได้โดยไม่ต้องแก้โค้ด</>}
        visual={<Socket highlight="slot" />}
      />
      <Explain
        id="35-004"
        section={FAKE}
        topic="fake"
        phase="know"
        title={<>สคริปต์คือการ์ดที่หยิบทีละใบ</>}
        body={<>เรียกโมเดลครั้งแรกได้ใบที่ 1 (ขอเรียก <C>add</C>) · ครั้งที่สองได้ใบที่ 2 (ตอบ) · ไม่มีการคิดอะไรเกิดขึ้น</>}
        visual={<ScriptCards highlight="order" />}
      />
      <Explain
        id="35-005"
        section={FAKE}
        topic="fake"
        phase="know"
        title={<>ทำไมต้องปลอม: เร็ว ฟรี ผลซ้ำเดิม</>}
        body={<>โมเดลจริงช้า เสียเงิน มีโควตา และตอบไม่ซ้ำ · เทสต์ที่ผลไม่คงที่บอกไม่ได้ว่าโค้ดเราพังหรือโมเดลตอบแปลก</>}
        visual={<WhyFake />}
      />

      <Explain
        id="35-006"
        section={FAKE}
        topic="fake"
        phase="parts"
        title={<><C>respond()</C> ต่อคิวทีละใบ</>}
        body={<><C>fakeModel()</C> คืนโมเดลเปล่า · <C>respond(ข้อความ)</C> ต่อท้ายคิวหนึ่งใบ และการเรียกโมเดลแต่ละครั้งหยิบหัวคิวออกไป</>}
        visual={<ScriptCards highlight="respond" />}
      />
      <Explain
        id="35-007"
        section={FAKE}
        topic="fake"
        phase="parts"
        title={<>ใบที่ขอเรียกเครื่องมือคือ <C>AIMessage</C> ที่มี <C>tool_calls</C></>}
        body={<>ข้อความแบบเดียวกับบท 25 · agent อ่าน <C>tool_calls</C> แล้วรันเครื่องมือเอง โดยไม่รู้ว่าใครเขียนใบนั้น</>}
        visual={<ScriptCards highlight="tool" />}
      />
      <Code
        id="35-008"
        section={FAKE}
        topic="fake"
        phase="parts"
        title={<><C>makeFakeModel</C> ที่ให้มาแล้ว</>}
        body={<>สร้างโมเดลเปล่าด้วย <C>fakeModel()</C> แล้วต่อคิวทุกใบในสคริปต์</>}
        snippet="helper"
        lines={[[29, 33]]}
        highlight={[[30, 31]]}
      />

      <Code
        id="35-009"
        section={FAKE}
        topic="fake"
        phase="example"
        title={<><C>example()</C>: สคริปต์สองใบ</>}
        body={<>ใบแรกขอเรียก <C>add</C> ด้วย 12 กับ 30 · ใบที่สองตอบด้วยผลบวก · <C>tools: [addTool]</C> เหมือนบท 27</>}
        snippet="example"
        lines={[[37, 44]]}
        highlight={[[40, 40]]}
      />
      <Output
        id="35-010"
        section={FAKE}
        topic="fake"
        phase="example"
        title={<>รันแล้วได้สี่บรรทัดนี้</>}
        body={<>ไม่มีคำขอออกเครือข่าย · human → ai (ขอเรียก <C>add</C>) → tool 42 → ai (ตอบ)</>}
        notice={<>บรรทัด ai แรกไม่มีข้อความ เพราะมันขอเรียกเครื่องมือแทนที่จะตอบ</>}
        snippet="example-run"
      />

      <Error
        id="35-011"
        section={FAKE}
        topic="fake"
        phase="watchout"
        title={<>เทสต์ปลอมพิสูจน์แค่การต่อสาย</>}
        symptom={<>เทสต์เขียว แต่ของจริงเลือกเครื่องมืออื่น</>}
        cause={<>คำตอบมาจากสคริปต์ของเรา ไม่ได้มาจากโมเดล</>}
        fix={<>อ่านผลว่า &quot;ต่อสายถูก&quot; ไม่ใช่ &quot;โมเดลเลือกเก่ง&quot;</>}
        visual={<Socket highlight="blind" />}
      />
      <Error
        id="35-012"
        section={FAKE}
        topic="fake"
        phase="watchout"
        title={<>เก็บเทสต์กับโมเดลจริงไว้บ้าง</>}
        symptom={<>เปลี่ยนชื่อเครื่องมือจริงแล้ว agent พัง แต่เทสต์ยังเขียว</>}
        cause={<>ทุกเทสต์ใช้สคริปต์ของเราเอง</>}
        fix={<>เหลือเทสต์ที่เรียกโมเดลจริงไว้ 2–3 ข้อ</>}
        visual={<Socket highlight="unplugged" />}
      />

      <Steps
        id="35-013"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/35-fake-model-test/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 35</C></>,
        ]}
      />
      <Output
        id="35-014"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="35-015"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนสคริปต์ครบแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="35-016"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>fakeModel()</C> ตอบตามสคริปต์ ไม่เรียกเครือข่าย</>,
          <><C>respond()</C> ต่อคิว ใบละหนึ่งครั้งที่เรียก</>,
          <>ตรวจ<B>การต่อสาย</B> ไม่ใช่การเลือกของโมเดล</>,
          <>บท 36: ข้อความเป็นเวกเตอร์</>,
        ]}
      />
      <Sources
        id="35-017"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/test/unit-testing">LangChain: Unit testing — fakeModel</A>,
          <A href="https://reference.langchain.com/javascript/langchain-core/testing/fakeModel">LangChain reference: fakeModel</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/test/integration-testing">LangChain: Integration testing</A>,
        ]}
      />
    </Deck>
  );
}
