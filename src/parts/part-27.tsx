import { A, Anatomy, C, Code, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary } from '../components';
import { AgentLoop, HandVsCall, State, ToolPick } from '../visuals/part-27';
import { listings, meta, outputs, topics } from './part-27.data';

const AGENT = 'agent';

export default function Part27() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="27-001"
        section="Opening"
        title={<>agent วนเครื่องมือเอง</>}
        body={<>บท 26 เราวนเองทีละขั้น · บทนี้ <C>createAgent</C> วนให้จนโมเดลตอบ</>}
        visual={<AgentLoop />}
      />
      <Objectives
        id="27-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>สร้าง agent ด้วย <C>{'createAgent({ model, tools })'}</C></>,
          <>อ่านคำตอบจาก <C>result.messages</C> ใบสุดท้าย</>,
          <>รู้ว่าเมื่อไร agent จะวนไม่จบ</>,
        ]}
      />

      <Explain
        id="27-003"
        section={AGENT}
        topic="agent"
        phase="know"
        title={<>agent คือลูปที่หมุนจนได้คำตอบ</>}
        body={<>ถาม → ขอเรียกเครื่องมือ → รัน → ส่งผลกลับ → ถามใหม่ · ทางออกมีทางเดียว: โมเดลตอบเองโดยไม่ขอเครื่องมือ</>}
        visual={<AgentLoop highlight="model" />}
      />
      <Explain
        id="27-004"
        section={AGENT}
        topic="agent"
        phase="know"
        title={<>บท 26 เขียนสี่ขั้น · บท 27 เรียกครั้งเดียว</>}
        body={<><C>createAgent</C> รวมขั้นที่เราเคยเขียนมือ — bindTools, รันเครื่องมือ, ToolMessage — ไว้ในลูปเดียว</>}
        visual={<HandVsCall />}
      />

      <Anatomy
        id="27-005"
        section={AGENT}
        topic="agent"
        phase="parts"
        title={<><C>createAgent</C> รับอะไรบ้าง</>}
        pieces={[
          { text: 'const agent = ' },
          { text: 'createAgent(', n: 1 },
          { text: '{ model, ', n: 2 },
          { text: 'tools: [addTool] }', n: 3 },
          { text: ');' },
        ]}
        items={[
          <>สร้าง agent หนึ่งตัว</>,
          <><C>model</C> โมเดลที่ใช้คิด (บท 07)</>,
          <><C>tools</C> เครื่องมือที่ agent หยิบได้</>,
        ]}
        body={<><C>systemPrompt</C> ใส่ได้: คำสั่งที่ agent ถือไปทุกเทิร์น</>}
      />
      <Explain
        id="27-006"
        section={AGENT}
        topic="agent"
        phase="parts"
        title={<>ส่งเข้าไปเหมือนเดิม: อาเรย์ <C>messages</C></>}
        body={<>แบบเดียวกับ <C>model.invoke</C> ในบท 10 — agent อ่านใบคำถามแล้วเดินลูปเอง</>}
        visual={<State highlight={0} label="agent.invoke({ messages })" />}
      />
      <Explain
        id="27-007"
        section={AGENT}
        topic="agent"
        phase="parts"
        title={<>ได้กลับมาเป็น <C>result.messages</C> ทั้งสาย</>}
        body={<>agent เติมทุกใบที่มันคุยและรันลงไป · คำตอบคือใบสุดท้าย อ่านด้วย <C>length - 1</C></>}
        visual={<State highlight={3} />}
      />

      <Explain
        id="27-008"
        section={AGENT}
        topic="agent"
        phase="parts"
        title={<>agent ไม่ใช่เวทมนตร์</>}
        body={<>โมเดลตัวเดิมของบท 07 · ที่เพิ่มมาคือลูปของบท 26 ที่มีเงื่อนไขหยุด: โมเดลตอบเอง</>}
        visual={<AgentLoop highlight="answer" />}
      />

      <Code
        id="27-009"
        section={AGENT}
        topic="agent"
        phase="example"
        title={<><C>example()</C> ที่รันจริง</>}
        body={<>สร้าง agent แล้วถามหนึ่งคำถาม — <C>invoke</C> คืน <C>messages</C> ทั้งสาย</>}
        snippet="example-run"
        lines={[[30, 34]]}
        highlight={[[31, 31]]}
      />
      <Example
        id="27-010"
        section={AGENT}
        topic="agent"
        phase="example"
        title={<>ใบสุดท้ายคือคำตอบ</>}
        body={<>สองบรรทัดปิดท้าย: หยิบใบสุดท้ายของ <C>messages</C> แล้วพิมพ์ <C>content</C></>}
        snippet="example-answer"
        lines={[[36, 37]]}
      />

      <Error
        id="27-011"
        section={AGENT}
        topic="agent"
        phase="watchout"
        title={<><C>description</C> เลือกเครื่องมือให้ agent</>}
        symptom={<>ถามคูณ แต่ agent เรียก add</>}
        cause={<><C>description</C> ของสองเครื่องมือคล้ายกันเกินไป</>}
        fix={<>เขียนให้ตรงงาน: &quot;บวกเลขสองจำนวน&quot;, &quot;คูณเลขสองจำนวน&quot;</>}
        visual={<ToolPick mode="vague" />}
      />
      <Error
        id="27-012"
        section={AGENT}
        topic="agent"
        phase="watchout"
        title={<>ลูปมีเพดาน 25 ขั้น</>}
        symptom={<>agent วนไม่หยุดแล้วโยน error</>}
        cause={<>ค่าเริ่มต้นคือ 25 ขั้น — ไม่มีการตอบก่อนถึงเพดาน</>}
        fix={<>แก้ description/prompt ให้มันยอมตอบ หรือเพิ่ม <C>recursionLimit</C></>}
        visual={<AgentLoop limit />}
      />

      <Steps
        id="27-013"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/27-agent/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 27</C></>,
        ]}
      />
      <Output
        id="27-014"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="27-015"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ข้อ 1 ผ่าน</>}
        snippet="run-solutions"
      />
      <Summary
        id="27-016"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>{'createAgent({ model, tools })'}</C> วนขั้นของบท 26 ให้เอง จนโมเดลตอบ</>,
          <>ผลคือ <C>{'{ messages: [...] }'}</C> — ใบสุดท้ายคือคำตอบ</>,
          <>บท 28 ต่อไป: อ่านขั้นตอนที่ agent ทำ</>,
        ]}
      />
      <Sources
        id="27-017"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/agents">LangChain: Agents (createAgent, agent state)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api">LangGraph: Graph API (recursion limit)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/tools">LangChain: Tools (name, description, schema)</A>,
          <A href="https://www.npmjs.com/package/langchain">npm: langchain</A>,
        ]}
      />
    </Deck>
  );
}
