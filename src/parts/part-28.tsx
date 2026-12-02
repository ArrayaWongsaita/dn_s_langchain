import { A, C, Code, Cover, Deck, Error, Explain, Objectives, Output, Sources, Steps, Summary } from '../components';
import { Trace } from '../visuals/part-28';
import { listings, meta, outputs, topics } from './part-28.data';

const TRACE = 'trace ของ agent';

export default function Part28() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="28-001"
        section="Opening"
        title={<>อ่านขั้นตอนที่ agent ทำ</>}
        body={<>บท 27 ให้ agent ทำงานให้ · บทนี้เปิดดู <C>messages</C> ที่มันคืนมา เพื่อรู้ว่ามันทำอะไรไปบ้าง</>}
        visual={<Trace />}
      />
      <Objectives
        id="28-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>ไล่ <C>messages</C> แล้วบอกได้ว่า agent ทำอะไรก่อนหลัง</>,
          <>อ่าน <C>type</C>, <C>content</C>, <C>tool_calls</C></>,
          <>หาเครื่องมือที่ถูกเรียกกับ args ของมันได้</>,
        ]}
      />

      <Explain
        id="28-003"
        section={TRACE}
        topic="trace"
        phase="know"
        title={<>ผลที่ได้คือทั้งสาย ไม่ใช่ใบเดียว</>}
        body={<><C>agent.invoke</C> คืน <C>messages</C> ที่ agent เติมเองทุกขั้น · ใบสุดท้ายคือคำตอบ ใบก่อนหน้าคือทางที่มันเดินมา</>}
        visual={<Trace mode="answer" />}
      />
      <Output
        id="28-004"
        section={TRACE}
        topic="trace"
        phase="know"
        title={<>พิมพ์ทุกใบที่ agent คืนมา</>}
        body={<>ผลจริงของ <C>example()</C> บน main · <C>type</C> อยู่หน้าสุด ของ <C>tool</C> คือผลที่เครื่องมือคืน</>}
        snippet="trace"
      />

      <Explain
        id="28-005"
        section={TRACE}
        topic="trace"
        phase="parts"
        title={<><C>type</C> บอกว่าใบนี้เป็นของใคร</>}
        body={<><C>human</C> คำถามเรา · <C>ai</C> ของโมเดล · <C>tool</C> ผลของเครื่องมือ — สามชนิดนี้ไล่กันเป็นลำดับ</>}
        visual={<Trace mode="type" />}
      />
      <Explain
        id="28-006"
        section={TRACE}
        topic="trace"
        phase="parts"
        title={<><C>content</C> คือข้อความข้างในใบ</>}
        body={<>ของ <C>human</C>/<C>ai</C> คือข้อความที่เขียน · ของ <C>tool</C> คือผลที่เครื่องมือคืนมาเป็น string</>}
        visual={<Trace mode="content" />}
      />
      <Explain
        id="28-007"
        section={TRACE}
        topic="trace"
        phase="parts"
        title={<><C>tool_calls</C> คือคำขอเรียกเครื่องมือ</>}
        body={<>อยู่บนใบ <C>ai</C> · <C>name</C> คือเครื่องมือ · <C>args</C> คือค่าที่ส่งไป · ใบถัดไปคือผลที่ได้</>}
        visual={<Trace mode="calls" />}
      />

      <Code
        id="28-008"
        section={TRACE}
        topic="trace"
        phase="example"
        title={<>เรียก agent แล้วเก็บ <C>messages</C> ไว้</>}
        body={<>agent ตัวเดิมจากบท 27 · <C>invoke</C> คืน state ที่มีทุกใบ ไม่ใช่แค่คำตอบ</>}
        snippet="run-question"
        lines={[[35, 38]]}
        highlight={[[36, 36]]}
      />
      <Steps
        id="28-009"
        section={TRACE}
        topic="trace"
        phase="example"
        title={<>ไล่ trace ตอบสามคำถาม</>}
        items={[
          <>เครื่องมือตัวไหนถูกเรียก?</>,
          <>เรียกด้วย args อะไร?</>,
          <>ได้อะไรกลับมา?</>,
        ]}
        visual={<Trace />}
      />

      <Error
        id="28-010"
        section={TRACE}
        topic="trace"
        phase="watchout"
        title={<>เครื่องมือพัง ไม่ได้ทำให้โปรแครช</>}
        symptom={<>หาข้อความ error ใน <C>try/catch</C> ไม่เจอ</>}
        cause={<>เครื่องมือ throw แต่ agent จับไว้ก่อน</>}
        fix={<>เปิด trace หาใบ <C>tool</C> ที่ <C>status</C> เป็น error</>}
        visual={<Trace mode="error" />}
      />
      <Error
        id="28-011"
        section={TRACE}
        topic="trace"
        phase="watchout"
        title={<>ใบ <C>ai</C> ที่ขอเครื่องมือ <C>content</C> ว่าง</>}
        symptom={<>เห็น <C>(ไม่มีข้อความ)</C> แล้วนึกว่าโมเดลพัง</>}
        cause={<>คำขอไปอยู่ในช่อง <C>tool_calls</C> ไม่ใช่ <C>content</C></>}
        fix={<>อ่าน <C>tool_calls</C> ของใบ <C>ai</C></>}
        visual={<Trace mode="empty" />}
      />

      <Steps
        id="28-012"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/28-agent-trace/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 28</C></>,
        ]}
      />
      <Output
        id="28-013"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="28-014"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ข้อ 1 ผ่าน</>}
        snippet="run-solutions"
      />
      <Summary
        id="28-015"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>result.messages</C> คือ trace ของทั้งรอบ</>,
          <><C>type</C> ใคร · <C>content</C> ข้อความ · <C>tool_calls</C> คำขอ</>,
          <>บท 29 ต่อไป: agent ตอบเป็น object</>,
        ]}
      />
      <Sources
        id="28-016"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/agents">LangChain: Agents (state.messages)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/messages">LangChain: Messages</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/tools">LangChain: Tools (ToolMessage)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/models">LangChain: Models (tool calling)</A>,
        ]}
      />
    </Deck>
  );
}
