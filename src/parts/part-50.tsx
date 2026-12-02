import {
  A, C, Code, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary,
} from '../components';
import { FixedVsAgent, ResultSize, Roadmap, ToolIntoAgent } from '../visuals/part-50';
import { listings, meta, outputs, topics } from './part-50.data';

const TOPIC = 'agent ค้นเอกสารเอง';

export default function Part50() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="50-001"
        section="Opening"
        title={<>agent ค้นเอกสารเอง</>}
        body={<>บท 48–49 เราเป็นคนตัดสินใจว่าจะค้น · บทนี้ยกการตัดสินใจนั้นให้ agent: ห่อ retriever เป็นเครื่องมือ แล้วให้มันเลือกว่าจะค้นหรือตอบเลย</>}
        visual={<ToolIntoAgent />}
      />
      <Objectives
        id="50-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>ห่อ retriever เป็นเครื่องมือ</>,
          <>อธิบายได้ว่าเมื่อไร agent จะค้น และเมื่อไรตอบเอง</>,
          <>บอกได้ว่าคำอธิบายบนการ์ดเปลี่ยนพฤติกรรมอย่างไร</>,
        ]}
      />

      <Explain
        id="50-003"
        section={TOPIC}
        topic="agentic-rag"
        phase="know"
        title={<>ที่ผ่านมา: ค้นทุกครั้ง ไม่ว่าถามอะไร</>}
        body={<>chain ของบท 48 เรียก retriever ก่อนตอบเสมอ · ถาม “สวัสดี” ก็ยังค้น แล้วยกเอกสารที่ไม่เกี่ยวมาวางเป็นบริบท</>}
        visual={<FixedVsAgent highlight="fixed" />}
      />
      <Explain
        id="50-004"
        section={TOPIC}
        topic="agentic-rag"
        phase="know"
        title={<>บทนี้: agent เป็นคนเลือก</>}
        body={<>agent ของบท 27 ถือเครื่องมือไว้ อ่านคำถามก่อน แล้วเลือกว่าจะค้นหรือตอบเลย — เรียกแบบนี้ว่า agentic RAG</>}
        visual={<FixedVsAgent highlight="agent" />}
      />

      <Explain
        id="50-005"
        section={TOPIC}
        topic="agentic-rag"
        phase="parts"
        title={<>การ์ดที่ agent อ่านมีสามช่อง</>}
        body={<>agent ไม่เห็นโค้ดของเรา เห็นการ์ดของ <C>tool()</C> จากบท 24: ชื่อ คำอธิบาย schema · ส่วนโค้ดใต้การ์ดมีแค่เราที่เห็น</>}
        visual={<ToolIntoAgent highlight="card" />}
      />
      <Explain
        id="50-006"
        section={TOPIC}
        topic="agentic-rag"
        phase="parts"
        title={<>คำอธิบายคือที่บอกว่า “เมื่อไร”</>}
        body={<>คำอธิบายบนการ์ดบอกว่าเครื่องมือนี้ใช้กับเรื่องอะไร · <C>systemPrompt</C> ของ agent ย้ำอีกชั้นว่าเรื่องนโยบายต้องค้นก่อนตอบ</>}
        visual={<ToolIntoAgent highlight="description" />}
      />
      <Code
        id="50-007"
        section={TOPIC}
        topic="agentic-rag"
        phase="parts"
        title={<>ข้างในการ์ดคือ retriever ของบท 47</>}
        body={<>เบื้องหลังการ์ดคือฟังก์ชันนี้ของบท 47: รับคำถามจาก agent ไปค้น <C>k=2</C> แล้วคืนบริบทเป็นข้อความสั้นๆ</>}
        snippet="contextFor"
        lines={[[44, 48]]}
      />
      <Code
        id="50-008"
        section={TOPIC}
        topic="agentic-rag"
        phase="parts"
        title={<>agent ถือเครื่องมือเดียว</>}
        body={<><C>createAgent</C> รับ <C>tools</C> เป็นอาเรย์ และ <C>systemPrompt</C> ที่บอกกติกา · ที่เหลือคือลูปของบท 27 ที่หมุนให้เอง</>}
        snippet="policyAgent"
        lines={[[62, 65]]}
        highlight={[[64, 64]]}
      />

      <Example
        id="50-009"
        section={TOPIC}
        topic="agentic-rag"
        phase="example"
        title={<>ถามสองคำถามด้วย agent ตัวเดียว</>}
        body={<>agent ตัวเดียว ถามคนละเรื่อง · ผลด้านล่างคือของจริง: คำถามนโยบายเรียก <C>search_policy</C> คำทักทายไม่เรียก</>}
        snippet="example"
        lines={[[81, 82]]}
      />

      <Error
        id="50-010"
        section={TOPIC}
        topic="agentic-rag"
        phase="watchout"
        title={<>คำอธิบายกว้างเกิน agent จึงไม่ค้น</>}
        symptom={<>ถามเรื่องลาพักร้อน แต่ตอบจากความจำ</>}
        cause={<>การ์ดเขียนแค่ “ค้นข้อมูล” ไม่บอกเมื่อไรใช้</>}
        fix={<>บอกเมื่อไรให้ชัด: “ใช้เมื่อถามเรื่องลา”</>}
        visual={<ToolIntoAgent highlight="description" vague />}
      />
      <Error
        id="50-011"
        section={TOPIC}
        topic="agentic-rag"
        phase="watchout"
        title={<>ผลค้นยาว กิน token ทุกเทิร์น</>}
        symptom={<>ตอบช้า หรือชนเพดาน ทั้งที่ถามสั้นๆ</>}
        cause={<><C>k=8</C> และคืนทั้งไฟล์ · ผลของเครื่องมือถูกส่งซ้ำทุกเทิร์น</>}
        fix={<>k เล็ก (2) และคืนแค่ข้อความที่ตัดแล้ว</>}
        visual={<ResultSize />}
      />

      <Steps
        id="50-012"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/50-rag-agent/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 50</C></>,
        ]}
      />
      <Output
        id="50-013"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="50-014"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนเครื่องมือครบแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Explain
        id="50-015"
        section="Closing"
        title={<>ทั้งคอร์สอยู่ในแผนที่เดียว</>}
        body={<>จาก axios ในบท 01 ถึง agent ที่ค้นเอกสารเองในบท 50 · ทุกช่วงต่อยอดจากช่วงก่อนหน้า</>}
        visual={<Roadmap highlight={12} />}
      />
      <Summary
        id="50-016"
        section="Closing"
        title={<>จบบทนี้ และจบคอร์ส</>}
        items={[
          <>retriever เป็นเครื่องมือ · agent เลือกเองว่าจะค้น</>,
          <>คำอธิบายการ์ดคือ “เมื่อไร” · ผลค้นต้องสั้น</>,
          <>HTTP → LangChain → agent → pgvector → RAG</>,
        ]}
        visual={<ToolIntoAgent />}
      />
      <Sources
        id="50-017"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/tools">LangChain: Tools</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/agents">LangChain: Agents</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/retrieval">LangChain: Retrieval</A>,
          <>playground: <C>lessons/50-rag-agent/lesson.ts</C></>,
          <><C>runs/50-main.txt</C> · <C>runs/50-solutions.txt</C></>,
        ]}
      />
    </Deck>
  );
}
