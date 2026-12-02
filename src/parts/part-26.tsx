import { A, C, Code, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary } from '../components';
import { Loop, ResultCard, Thread, Ticket } from '../visuals/part-26';
import { listings, meta, outputs, topics } from './part-26.data';

const RESULT = 'ส่งผลกลับให้โมเดล';

export default function Part26() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="26-001"
        section="Opening"
        title={<>ส่งผลเครื่องมือกลับไปให้โมเดล</>}
        body={<>บท 25 จบที่ &quot;โมเดลขอเรียก add&quot; · บทนี้ปิดวงจร: เรารันเครื่องมือเอง แล้วส่งผลกลับไปให้โมเดลเขียนคำตอบ</>}
        visual={<Loop />}
      />
      <Objectives
        id="26-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>รันเครื่องมือเองด้วย args ที่โมเดลส่งมา</>,
          <>ห่อผลเป็น <C>ToolMessage</C> ที่พก <C>tool_call_id</C> ของคำขอเดิม</>,
          <>ส่งสามใบกลับไป แล้วได้คำตอบสุดท้าย</>,
        ]}
      />

      <Explain
        id="26-003"
        section={RESULT}
        topic="result"
        phase="know"
        title={<>ใบ AI ที่ได้มาไม่ใช่คำตอบ</>}
        body={<>มันคือคำขอ: ชื่อเครื่องมือ args และ id · ยังไม่มีใครรันเครื่องมือให้ — ขั้นต่อไปเป็นของโค้ดเรา</>}
        visual={<Loop highlight="call" />}
      />
      <Explain
        id="26-004"
        section={RESULT}
        topic="result"
        phase="know"
        title={<>ส่งกลับไปเป็นอาเรย์ที่โตขึ้น</>}
        body={<>เราส่งสามใบกลับไป: 0 คำถาม · 1 คำตอบที่ขอเครื่องมือ · 2 ผลของเครื่องมือ แล้วโมเดลเติมใบที่ 3 ให้</>}
        visual={<Thread highlight={2} />}
      />

      <Explain
        id="26-005"
        section={RESULT}
        topic="result"
        phase="parts"
        title={<><C>ToolMessage</C> — ซองที่ห่อผลของเครื่องมือ</>}
        body={<>ข้อความอีกชนิดหนึ่ง · <C>content</C> คือผลที่เครื่องมือคืน · <C>tool_call_id</C> บอกว่าผลนี้ตอบคำขอไหน</>}
        visual={<ResultCard />}
      />
      <Explain
        id="26-006"
        section={RESULT}
        topic="result"
        phase="parts"
        title={<><C>tool_call_id</C> — เลขที่ผูกสองใบเข้าด้วยกัน</>}
        body={<>คำขอพก id ติดมาอยู่แล้ว · เราคัดลอกมาใส่ผลให้ตรงเป๊ะ เลขนี้คือสิ่งเดียวที่บอกว่าผลคู่กับคำขอไหน</>}
        visual={<Ticket />}
      />
      <Explain
        id="26-007"
        section={RESULT}
        topic="result"
        phase="parts"
        title={<>args ที่ได้มา เอาไปเรียกเครื่องมือได้ตรงๆ</>}
        body={<><C>call.args</C> เป็น object ที่ schema ของเครื่องมือรับอยู่แล้ว · <C>.invoke(call.args)</C> จึงรันได้ทันที</>}
        visual={<Loop highlight="run" />}
      />

      <Code
        id="26-008"
        section={RESULT}
        topic="result"
        phase="example"
        title={<>เริ่มจากคำถามเดิมของบท 25</>}
        body={<>ผูกเครื่องมือแล้วถาม · <C>pickCall</C> ดึงคำขอแรกออกมาให้เรา</>}
        snippet="loop-question"
        lines={[[37, 39], [41, 41]]}
        highlight={[[41, 41]]}
      />
      <Example
        id="26-009"
        section={RESULT}
        topic="result"
        phase="example"
        title={<>รันเครื่องมือเองด้วย args ที่ได้</>}
        body={<>ผลที่ได้คือค่าที่ฟังก์ชันคืน — ยังไม่ใช่คำตอบของโมเดล</>}
        snippet="loop-run"
        lines={[[47, 49]]}
        highlight={[[48, 48]]}
      />
      <Code
        id="26-010"
        section={RESULT}
        topic="result"
        phase="example"
        title={<>ห่อผลด้วย id ของคำขอเดิม</>}
        body={<>สองช่องที่ต้องใส่: <C>content</C> คือผลของเครื่องมือ และ <C>tool_call_id</C> คือ <C>call.id</C></>}
        snippet="loop-wrap"
        lines={[[51, 55]]}
        highlight={[[54, 54]]}
      />
      <Example
        id="26-011"
        section={RESULT}
        topic="result"
        phase="example"
        title={<>ส่งสามใบกลับไป ได้คำตอบสุดท้าย</>}
        body={<>คำถาม · ใบ AI · ผลของเครื่องมือ · คราวนี้โมเดลมีของจริงให้อ่าน จึงตอบ</>}
        snippet="loop-final"
        lines={[[57, 59]]}
        highlight={[[58, 58]]}
      />

      <Error
        id="26-012"
        section={RESULT}
        topic="result"
        phase="watchout"
        title={<>ใส่ id ไม่ตรงกับคำขอ</>}
        symptom={<>ผู้ให้บริการปฏิเสธคำขอ ไม่ได้คำตอบ</>}
        cause={<>id ใน ToolMessage ไม่ตรงกับ id ใน <C>tool_calls</C></>}
        fix={<>ใช้ <C>call.id</C> ตรงๆ อย่าพิมพ์เอง</>}
        visual={<Ticket mode="mismatch" />}
      />
      <Error
        id="26-013"
        section={RESULT}
        topic="result"
        phase="watchout"
        title={<>ลืมใบ AI ที่ขอเครื่องมือ</>}
        symptom={<>คำขอถูกปฏิเสธ: ใบ tool ต้องตอบ <C>tool_calls</C> ที่นำหน้า</>}
        cause={<>ส่ง <C>[Human, ToolMessage]</C> โดยไม่มีใบ AI</>}
        fix={<>วาง <C>aiMessage</C> ไว้ก่อน <C>ToolMessage</C> เสมอ</>}
        visual={<Thread missing />}
      />

      <Steps
        id="26-014"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/26-tool-result/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 26</C></>,
        ]}
      />
      <Output
        id="26-015"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="26-016"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ข้อ 1 ผ่าน</>}
        snippet="run-solutions"
      />
      <Summary
        id="26-017"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>โมเดลขอ · เรารัน · ส่งผลกลับเป็น <C>ToolMessage</C> พร้อม <C>tool_call_id</C> ของคำขอเดิม</>,
          <>ส่งกลับไปสามใบ แล้วได้คำตอบสุดท้าย</>,
          <>บท 27 ต่อไป: ให้ agent วนเอง</>,
        ]}
      />
      <Sources
        id="26-018"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/tools">LangChain: Tools (ToolMessage, tool_call_id)</A>,
          <A href="https://reference.langchain.com/javascript/classes/_langchain_core.messages_tool.ToolMessage.html">LangChain reference: ToolMessage</A>,
          <A href="https://www.npmjs.com/package/@langchain/core">npm: @langchain/core</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/models">LangChain: Models (tool calling)</A>,
        ]}
      />
    </Deck>
  );
}
