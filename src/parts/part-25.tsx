import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary } from '../components';
import { AskFlow, LockedTool, NoCall, ReplyCard } from '../visuals/part-25';
import { listings, meta, outputs, topics } from './part-25.data';

const TOPIC = 'โมเดลขอเรียกเครื่องมือ';

export default function Part25() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="25-001"
        section="Opening"
        title={<>โมเดลขอเรียกเครื่องมือ</>}
        body={<>บท 24 ทำเครื่องมือเสร็จแล้ว · บทนี้แนบเครื่องมือไปกับคำถาม แล้วอ่านว่าโมเดลขอเรียกอะไร — แต่ยังไม่มีอะไรถูกรัน</>}
        visual={<AskFlow highlight="reply" />}
      />
      <Objectives
        id="25-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>แนบเครื่องมือให้โมเดลด้วย <C>bindTools</C></>,
          <>อ่าน <C>tool_calls</C>: ชื่อเครื่องมือกับ args ที่จะส่งให้</>,
          <>บอกได้ว่าเมื่อไร <C>content</C> ว่าง และเมื่อไรมีคำตอบ</>,
        ]}
      />

      <Explain
        id="25-003"
        section={TOPIC}
        topic="calls"
        phase="know"
        title={<>โมเดลตอบกลับมาเป็นคำขอ ไม่ใช่คำตอบ</>}
        body={<>ถามว่า 12 บวก 30 ได้เท่าไร · โมเดลไม่ได้ตอบ 42 — มันตอบกลับมาว่า &quot;ขอเรียก add ด้วย 12 กับ 30&quot;</>}
        visual={<AskFlow highlight="reply" />}
      />
      <Explain
        id="25-004"
        section={TOPIC}
        topic="calls"
        phase="know"
        title={<><C>bindTools</C> แนบเครื่องมือไปกับคำขอ</>}
        body={<><C>addTool</C> คือเครื่องมือ add จากบท 24 · <C>bindTools([addTool])</C> คืนโมเดลตัวใหม่ที่พกการ์ดไปด้วย — ตัว <C>model</C> เดิมไม่เปลี่ยน</>}
        visual={<AskFlow highlight="tools" />}
      />
      <Explain
        id="25-005"
        section={TOPIC}
        topic="calls"
        phase="know"
        title={<>โมเดลรันโค้ดของเราไม่ได้</>}
        body={<>มันเห็นแค่การ์ด — ชื่อ คำอธิบาย schema · การ์ดไม่ใช่โค้ด จึงรันเองไม่ได้</>}
        visual={<LockedTool />}
      />

      <Anatomy
        id="25-006"
        section={TOPIC}
        topic="calls"
        phase="parts"
        title={<>สามท่อนของบรรทัดนี้</>}
        pieces={[{ text: 'model', n: 1 }, { text: '.bindTools(', n: 2 }, { text: '[addTool]', n: 3 }, { text: ')' }]}
        items={[
          <>โมเดลตัวเดิมจากบท 07</>,
          <>แนบรายการเครื่องมือไปกับทุกคำขอ</>,
          <>array ของเครื่องมือที่ให้เลือก</>,
        ]}
        body={<>ผลคือโมเดลตัวใหม่ ยังไม่ใช่คำตอบ</>}
      />
      <Explain
        id="25-007"
        section={TOPIC}
        topic="calls"
        phase="parts"
        title={<><C>tool_calls</C> — ชื่อกับ args ของแต่ละคำขอ</>}
        body={<>แต่ละคำขอมี <C>name</C> กับ <C>args</C> ตาม schema ของเครื่องมือ · <C>id</C> ไว้จับคู่ผลในบท 26</>}
        visual={<ReplyCard highlight="tool_calls" />}
      />
      <Explain
        id="25-008"
        section={TOPIC}
        topic="calls"
        phase="parts"
        title={<><C>content</C> ว่าง เพราะคำขอไปอยู่ที่ <C>tool_calls</C></>}
        body={<>เมื่อโมเดลเลือกเรียกเครื่องมือ ข้อความใน <C>content</C> ว่าง · คำขอทั้งหมดอยู่ใน <C>tool_calls</C></>}
        visual={<ReplyCard highlight="content" />}
      />
      <Explain
        id="25-009"
        section={TOPIC}
        topic="calls"
        phase="parts"
        title={<>ไม่ต้องใช้เครื่องมือ <C>content</C> มีคำตอบ</>}
        body={<>ถามเรื่องทั่วไปอย่างเมืองหลวงของไทย — โมเดลไม่ขออะไรเลย และตอบมาใน <C>content</C></>}
        visual={<ReplyCard mode="plain" highlight="content" />}
      />

      <Example
        id="25-010"
        section={TOPIC}
        topic="calls"
        phase="example"
        title={<>ของที่ให้มา: แนบ add แล้วถาม</>}
        body={<><C>withTools</C> คือโมเดลที่พก add · เรียกด้วยข้อความธรรมดา แล้วได้ <C>AIMessage</C> กลับมา ไม่ใช่คำตอบ</>}
        snippet="example"
        lines={[[30, 32]]}
        highlight={[[31, 31]]}
      />
      <Example
        id="25-011"
        section={TOPIC}
        topic="calls"
        phase="example"
        title={<>อ่านคำขอจาก <C>tool_calls</C></>}
        body={<>ผลรันจริง: มีคำขอหนึ่งอันชื่อ add กับ args 12 กับ 30 · <C>content</C> เป็นสตริงว่าง</>}
        snippet="example"
        lines={[[34, 36]]}
        highlight={[[35, 35]]}
      />

      <Error
        id="25-012"
        section={TOPIC}
        topic="calls"
        phase="watchout"
        title={<><C>content</C> ว่าง ไม่ได้แปลว่าโมเดลพัง</>}
        symptom={<>พิมพ์ <C>msg.content</C> แล้วได้ <C>&quot;&quot;</C></>}
        cause={<>คำขอไปอยู่ใน <C>tool_calls</C> ไม่ใช่ <C>content</C></>}
        fix={<>อ่าน <C>tool_calls</C> ก่อน แล้วค่อยดู <C>content</C></>}
        visual={<ReplyCard highlight="empty" />}
      />
      <Error
        id="25-013"
        section={TOPIC}
        topic="calls"
        phase="watchout"
        title={<>โมเดลอาจไม่เรียกเครื่องมือเลย</>}
        symptom={<>อ่านคำขอแรกแล้วโปรแกรมพังทันที</>}
        cause={<><C>tool_calls</C> ว่าง เพราะโมเดลเลือกตอบเอง</>}
        fix={<>เช็กว่ามีคำขอก่อนใช้ทุกครั้ง</>}
        visual={<NoCall />}
      />

      <Steps
        id="25-014"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/25-tool-calls/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 25</C></>,
        ]}
      />
      <Output
        id="25-015"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="25-016"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>อ่านคำขอแรกได้แล้ว ข้อ 1 ผ่าน</>}
        snippet="run-solutions"
      />
      <Summary
        id="25-017"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>bindTools</C> แนบเครื่องมือไปกับคำขอ — ไม่ได้รันให้</>,
          <>โมเดลตอบเป็น <C>tool_calls</C>: name กับ args</>,
          <>บท 26 ต่อไป: เอาเครื่องมือไปรันเอง แล้วส่งผลกลับ</>,
        ]}
      />
      <Sources
        id="25-018"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/models#tool-calling">LangChain: Models — tool calling</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/tools">LangChain: Tools</A>,
          <A href="https://console.groq.com/docs/tool-use">Groq: Tool use</A>,
          <A href="https://www.npmjs.com/package/@langchain/core">npm: @langchain/core</A>,
        ]}
      />
    </Deck>
  );
}
