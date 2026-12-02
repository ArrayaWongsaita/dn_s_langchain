import {
  A, C, Code, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary,
} from '../components';
import { FillsTheGap, GuessVsGrounded, PromptAnatomy, RefusalGate, TokenCost } from '../visuals/part-46';
import { listings, meta, outputs, topics } from './part-46.data';

const TOPIC = 'บริบทในคำขอ';

export default function Part46() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="46-001"
        section="Opening"
        title={<>ให้โมเดลตอบจากเอกสารที่เราวางให้</>}
        body={<>โมเดลไม่รู้จักนโยบายของเรา · บทนี้วางประโยคจากเอกสารลงในคำขอ แล้วสั่งให้ตอบจากประโยคนั้น</>}
        visual={<PromptAnatomy />}
      />
      <Objectives
        id="46-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>วางข้อความจากเอกสารลงในคำขอได้</>,
          <>สั่งให้ตอบจากบริบทนั้น และตอบ &quot;ไม่ทราบ&quot; เมื่อบริบทไม่มีคำตอบ</>,
          <>บอกได้ว่าทำไมบริบทจำกัดการเดา ไม่ได้กำจัด</>,
        ]}
      />

      <Explain
        id="46-003"
        section={TOPIC}
        topic="context"
        phase="know"
        title={<>โมเดลไม่รู้จักเอกสารของเรา</>}
        body={<>มันจึงเติมช่องว่างด้วยเรื่องที่ฟังขึ้น (hallucination) · บริบทจำกัดการเดา ไม่ได้กำจัด</>}
        visual={<FillsTheGap />}
      />
      <Explain
        id="46-004"
        section={TOPIC}
        topic="context"
        phase="know"
        title={<>วางเอกสารลงในคำขอ</>}
        body={<>ประโยคจากไฟล์เดินเข้าไปอยู่ในข้อความ human ใต้ป้าย บริบท: · ส่วน system เก็บกฎว่าตอบจากอะไร</>}
        visual={<PromptAnatomy highlight="context" />}
      />

      <Code
        id="46-005"
        section={TOPIC}
        topic="context"
        phase="parts"
        title={<>ของที่ให้มา: สองประโยคจากนโยบายการลา</>}
        body={<>บริบทคือข้อความจากเอกสารเรา · บทนี้เราวางเองด้วยมือ บท 47 จะให้โปรแกรมเลือกให้</>}
        snippet="given"
        lines={[[19, 22]]}
      />
      <Explain
        id="46-006"
        section={TOPIC}
        topic="context"
        phase="parts"
        title={<>บริบทกับคำถามอยู่ในข้อความ human ใบเดียว</>}
        body={<>สองป้าย: บริบท: ก่อน แล้วตามด้วย คำถาม: · ช่อง <C>{'{context}'}</C> กับ <C>{'{question}'}</C> เติมตรงนี้</>}
        visual={<PromptAnatomy highlight="human" />}
      />
      <Explain
        id="46-007"
        section={TOPIC}
        topic="context"
        phase="parts"
        title={<>system คือกฎที่ใช้ทุกครั้ง</>}
        body={<>&quot;ตอบจากบริบทที่ให้เท่านั้น&quot; · แยกจากคำถาม จึงไม่ขึ้นกับว่าถามอะไร</>}
        visual={<PromptAnatomy highlight="system" />}
      />
      <Explain
        id="46-008"
        section={TOPIC}
        topic="context"
        phase="parts"
        title={<>ประตู: ไม่มีในบริบท → ไม่ทราบ</>}
        body={<>บอกล่วงหน้าว่าคำตอบที่ยอมรับได้คืออะไร · ไม่มีประโยคในบริบท = ตอบ ไม่ทราบ ไม่ใช่เดา</>}
        visual={<RefusalGate />}
      />

      <Example
        id="46-009"
        section={TOPIC}
        topic="context"
        phase="example"
        title={<>ของจริง: คำถามเดิม ถามสองครั้ง</>}
        body={<>ผลรันจริงของ <C>example()</C> · ด้านล่างคือคำตอบตอนมีบริบท · ตอนไม่มีบริบท อีกบรรทัดยาวเกินกล่อง</>}
        snippet="example"
        lines={[[32, 36]]}
        highlight={[[33, 34]]}
      />
      <Explain
        id="46-010"
        section={TOPIC}
        topic="context"
        phase="example"
        title={<>คำตอบที่ยกมาจากประโยคที่เราวาง</>}
        body={<>ซ้าย: ไม่มีบริบท มันเล่ากฎหมายทั่วไป · ขวา: มีบริบท มันตอบประโยคของเรา</>}
        visual={<GuessVsGrounded />}
      />

      <Error
        id="46-011"
        section={TOPIC}
        topic="context"
        phase="watchout"
        title={<>วางทั้งเอกสารลงไป</>}
        symptom={<>คำขอใหญ่ขึ้นทุกครั้ง และอาจยาวเกินที่รับได้</>}
        cause={<>ทุกตัวอักษรของบริบทคือ token ที่ส่งไปทุกครั้ง</>}
        fix={<>วางเฉพาะประโยคที่เกี่ยว · บท 47 ให้โปรแกรมเลือก</>}
        visual={<TokenCost />}
      />
      <Error
        id="46-012"
        section={TOPIC}
        topic="context"
        phase="watchout"
        title={<>ถ้อยคำของกฎมีผลจริง</>}
        symptom={<>โมเดลตอบจากความรู้เดิม ทั้งที่บริบทมีคำตอบ</>}
        cause={<>&quot;ช่วยตอบโดยอ้างอิงบริบท&quot; ไม่ได้ห้ามความรู้เดิม</>}
        fix={<>เขียนให้ชัด แล้วทดสอบเคสที่บริบทไม่มี</>}
        visual={<RefusalGate wrong />}
      />

      <Steps
        id="46-013"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/46-grounded-prompt/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 46</C></>,
        ]}
      />
      <Output
        id="46-014"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="46-015"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="46-016"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>คำขอ = กฎใน system + บริบทกับคำถามใน human</>,
          <>คำสั่งต้องห้ามความรู้เดิม และกำหนดคำตอบ ไม่ทราบ</>,
          <>บท 47: ให้โปรแกรมเลือกบริบทให้ (retriever)</>,
        ]}
        visual={<PromptAnatomy />}
      />
      <Sources
        id="46-017"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/retrieval">LangChain: Retrieval และ RAG</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/knowledge-base">LangChain: ส่งบริบทเข้า prompt</A>,
          <A href="https://docs.langchain.com/langsmith/evaluate-rag-tutorial">LangSmith: groundedness</A>,
          <>playground: <C>lessons/46-grounded-prompt/lesson.ts</C> · <C>runs/46-*.txt</C></>,
        ]}
      />
    </Deck>
  );
}
