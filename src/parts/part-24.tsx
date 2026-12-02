import { A, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary } from '../components';
import { CallByHand, ModelSees, ReturnShape, ToolCard, TwoVague, WhenToUse } from '../visuals/part-24';
import { listings, meta, outputs, topics } from './part-24.data';

const TOOL = 'นิยามเครื่องมือ';

export default function Part24() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="24-001"
        section="Opening"
        title={<>นิยามเครื่องมือ</>}
        body={<>บท 18 ให้เราบอกรูปร่างข้อมูลด้วย zod · บทนี้เอาฟังก์ชันของเรามาติดป้ายสามใบ — ชื่อ คำอธิบาย schema — แล้วห่อด้วย <C>tool()</C> ให้โมเดลอ่านได้</>}
        visual={<ToolCard />}
      />
      <Objectives
        id="24-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>ห่อฟังก์ชันธรรมดาให้เป็นเครื่องมือด้วย <C>tool()</C></>,
          <>แยกได้ว่า <C>name</C>, <C>description</C> และ <C>schema</C> ต่างกันอย่างไร</>,
          <>เรียกเครื่องมือเองด้วย <C>.invoke</C> ได้</>,
        ]}
      />

      <Explain
        id="24-003"
        section={TOOL}
        topic="tool"
        phase="know"
        title={<>ฟังก์ชันธรรมดา บวกป้ายสามใบ</>}
        body={<>โค้ดของเราโมเดลไม่เห็น · เราติดป้าย <C>name</C>, <C>description</C>, <C>schema</C> ไว้บนฟังก์ชัน แล้วห่อด้วย <C>tool()</C> — ผลที่ได้คือการ์ดที่โมเดลอ่านได้</>}
        visual={<ToolCard highlight="wrap" />}
      />
      <Explain
        id="24-004"
        section={TOOL}
        topic="tool"
        phase="parts"
        title={<><C>name</C> — ชื่อที่ใช้แยกเครื่องมือ</>}
        body={<>ชื่อสั้นๆ ไม่มีวรรค เช่น <C>get_time</C> หรือ <C>add</C> · ต้องไม่ซ้ำกับตัวอื่น เพราะโมเดลใช้ชื่อนี้บอกว่าเรียกเครื่องมือตัวไหน</>}
        visual={<ToolCard highlight="name" />}
      />
      <Explain
        id="24-005"
        section={TOOL}
        topic="tool"
        phase="parts"
        title={<><C>description</C> — คำอธิบายที่โมเดลอ่าน</>}
        body={<>หนึ่งประโยคบอกว่าเครื่องมือนี้ทำอะไร · โมเดลอ่านข้อความนี้ ไม่ได้อ่านโค้ดของเรา</>}
        visual={<ToolCard highlight="description" />}
      />
      <Explain
        id="24-006"
        section={TOOL}
        topic="tool"
        phase="parts"
        title={<>บอกว่าเมื่อไรควรใช้ ไม่ใช่แค่ทำอะไร</>}
        body={<>&quot;บวกเลขสองจำนวน ใช้เมื่อผู้ใช้ถามผลรวม&quot; ช่วยให้เลือกถูก · คำสั้นๆ อย่าง &quot;คำนวณ&quot; ไม่บอกว่าเมื่อไรใช้</>}
        visual={<WhenToUse />}
      />
      <Explain
        id="24-007"
        section={TOOL}
        topic="tool"
        phase="parts"
        title={<><C>schema</C> — บอกว่าต้องส่งอะไรเข้ามา</>}
        body={<>zod object แบบบท 18 · แต่ละ field บอกชนิด และ <C>.describe()</C> ว่าคืออะไร · <C>.invoke</C> ตรวจให้ก่อนเรียกฟังก์ชัน</>}
        visual={<ToolCard highlight="schema" />}
      />
      <Explain
        id="24-008"
        section={TOOL}
        topic="tool"
        phase="parts"
        title={<>โมเดลได้การ์ดเป็น JSON ไม่ใช่โค้ด</>}
        body={<>ตอนส่งให้โมเดล ไลบรารีแปลง schema เป็น JSON schema: ชื่อ ชนิด และคำอธิบายของแต่ละ field ไปด้วยกัน</>}
        visual={<ModelSees />}
      />

      <Explain
        id="24-009"
        section={TOOL}
        topic="tool"
        phase="example"
        title={<>บทนี้เรียกเองด้วย <C>.invoke</C></>}
        body={<><C>invoke</C> รับ object ก้อนเดียวตาม schema · ยังไม่ต้องมีโมเดล เราเรียกเองเพื่อดูว่ามันทำงานอย่างไร</>}
        visual={<CallByHand />}
      />
      <Example
        id="24-010"
        section={TOOL}
        topic="tool"
        phase="example"
        title={<>ของที่ให้มา: ห่อฟังก์ชันบอกเวลา</>}
        body={<>ห้าบรรทัดนี้คือเครื่องมือตัวหนึ่ง: ฟังก์ชัน แล้วตามด้วยป้ายชื่อ คำอธิบาย และ schema</>}
        snippet="example"
        lines={[[16, 20]]}
        highlight={[[16, 16]]}
      />
      <Example
        id="24-011"
        section={TOOL}
        topic="tool"
        phase="example"
        title={<>เรียกเองแล้วได้ผลกลับมา</>}
        body={<>บรรทัดนี้เรียกเครื่องมือตรงๆ · ผลที่ได้คือค่าที่ฟังก์ชันคืนมา ไม่ใช่คำตอบของโมเดล</>}
        snippet="example"
        lines={[[22, 24]]}
        highlight={[[22, 22]]}
      />

      <Error
        id="24-012"
        section={TOOL}
        topic="tool"
        phase="watchout"
        title={<>คำอธิบายกว้างๆ ทำให้เลือกผิดตัว</>}
        symptom={<>โมเดลเรียกเครื่องมือผิดตัว หรือไม่เรียกเลย</>}
        cause={<>สองเครื่องมือมีคำอธิบายซ้ำกันจนแยกไม่ออก</>}
        fix={<>บอกว่าทำอะไรและเมื่อไรควรใช้ ให้ต่างกันชัด</>}
        visual={<TwoVague />}
      />
      <Error
        id="24-013"
        section={TOOL}
        topic="tool"
        phase="watchout"
        title={<>คืนค่าที่ไม่ใช่ข้อความ</>}
        symptom={<>ผลของเครื่องมือส่งต่อให้โมเดลไม่ได้</>}
        cause={<>คืน object ที่แปลงเป็นข้อความไม่ได้</>}
        fix={<>คืน string หรือ JSON เช่น <C>toISOString()</C></>}
        visual={<ReturnShape />}
      />

      <Steps
        id="24-014"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/24-tool-define/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 24</C></>,
        ]}
      />
      <Output
        id="24-015"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="24-016"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบทั้งสามป้ายแล้ว ข้อ 1 ผ่าน</>}
        snippet="run-solutions"
      />
      <Summary
        id="24-017"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>เครื่องมือ = ฟังก์ชัน + <C>name</C> + <C>description</C> + <C>schema</C> ผ่าน <C>tool()</C></>,
          <>โมเดลเห็นแค่การ์ด ไม่เห็นโค้ด · <C>.invoke</C> ไว้เรียกเอง</>,
          <>บท 25 ต่อไป: ให้โมเดลเรียกเครื่องมือ</>,
        ]}
      />
      <Sources
        id="24-018"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/tools">LangChain: Tools (tool, name, description, schema)</A>,
          <A href="https://www.npmjs.com/package/@langchain/core">npm: @langchain/core</A>,
          <A href="https://json-schema.org/understanding-json-schema/reference/object">JSON Schema: object</A>,
          <A href="https://zod.dev/metadata">zod: metadata (.describe)</A>,
        ]}
      />
    </Deck>
  );
}
