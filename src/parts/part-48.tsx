import { A, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary } from '../components';
import { AnswerTraced, ForkedQuestion, RagPipeline } from '../visuals/part-48';
import { listings, meta, outputs, topics } from './part-48.data';

const CHAIN = 'ต่อ retriever เข้ากับแม่แบบ';

export default function Part48() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="48-001"
        section="Opening"
        title={<>ถามตอบจากเอกสาร (RAG)</>}
        body={<>บท 46 วางบริบทเอง · บท 47 ห่อการค้นเป็น retriever · บทนี้ต่อทั้งสองเป็น chain สายเดียว</>}
        visual={<RagPipeline />}
      />
      <Objectives
        id="48-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>อ่าน chain ของ RAG ออกทีละขั้น</>,
          <>อธิบายได้ว่าทำไมคำถามต้องไปสองทาง</>,
          <>เขียน <C>makeRagChain</C> ให้รับคำถามแล้วคืนคำตอบ</>,
        ]}
      />

      <Explain
        id="48-003"
        section={CHAIN}
        topic="rag-chain"
        phase="know"
        title={<>ห้าขั้นของ RAG ต่อกันเป็นสายเดียว</>}
        body={<>คำถามเดินผ่านห้าขั้น · แต่ละขั้นรับหนึ่งคืนหนึ่ง <C>.pipe</C> จึงต่อได้ทั้งสาย — ลูกศรขวาคือของที่ขั้นนั้นคืน</>}
        visual={<RagPipeline highlight="input" />}
      />
      <Explain
        id="48-004"
        section={CHAIN}
        topic="rag-chain"
        phase="know"
        title={<>แต่แม่แบบต้องใช้สองค่าพร้อมกัน</>}
        body={<>retriever ใช้คำถามแล้วคืนเอกสาร ไม่ได้คืนคำถาม · คำถามจึงต้องแยกสองทาง แล้วบรรจบเป็นก้อนที่มีทั้ง <C>context</C> และ <C>question</C></>}
        visual={<ForkedQuestion />}
      />

      <Explain
        id="48-005"
        section={CHAIN}
        topic="rag-chain"
        phase="parts"
        title={<>ขั้นแรก: retriever เริ่มสายได้เลย</>}
        body={<>retriever เป็น Runnable (บท 47) จึงเป็นขั้นแรกของ chain · รับคำถาม คืน <C>Document[]</C> และค้นตอน <C>invoke</C> ไม่ใช่ตอนสร้าง</>}
        visual={<RagPipeline highlight="retriever" />}
      />
      <Explain
        id="48-006"
        section={CHAIN}
        topic="rag-chain"
        phase="parts"
        title={<>ขั้นที่สอง: เอกสารกลายเป็นข้อความก้อนเดียว</>}
        body={<><C>joinDocs</C> เอา <C>pageContent</C> ของทุกใบมาต่อกัน คั่นด้วยบรรทัดว่าง · ผลคือ <C>string</C> ที่ลงช่อง <C>{'{context}'}</C></>}
        visual={<RagPipeline highlight="join" />}
      />
      <Explain
        id="48-007"
        section={CHAIN}
        topic="rag-chain"
        phase="parts"
        title={<>ทางที่สอง: คำถามเดิมผ่านตรงไปโดยไม่ถูกแตะ</>}
        body={<>pass-through คือค่าเดิมที่ไหลผ่านไปเฉยๆ · ไม่มีทางนี้ แม่แบบจะได้ <C>context</C> แต่ขาด <C>question</C></>}
        visual={<ForkedQuestion highlight="pass" />}
      />
      <Explain
        id="48-008"
        section={CHAIN}
        topic="rag-chain"
        phase="parts"
        title={<>ทางที่เหลือคือหางเดิมจากบท 17</>}
        body={<><C>ragPrompt</C> เติมสองช่อง → <C>model</C> ตอบ → parser ดึงข้อความ · ปลายสายจึงได้ <C>string</C> ไม่ใช่ <C>AIMessage</C></>}
        visual={<RagPipeline highlight="tail" />}
      />

      <Example
        id="48-009"
        section={CHAIN}
        topic="rag-chain"
        phase="example"
        title={<>ของจริง: ห้าขั้นที่เขียนด้วย <C>await</C></>}
        body={<>ตัวอย่างเขียนห้าขั้นแยกกันก่อน ยังไม่ต่อเป็น chain · บรรทัดที่เรียก <C>formatMessages</C> คือที่ที่สองค่ามาบรรจบกัน</>}
        snippet="example"
        lines={[[79, 83]]}
      />
      <Explain
        id="48-010"
        section={CHAIN}
        topic="rag-chain"
        phase="example"
        title={<>คำตอบยกมาจากบรรทัดในบริบท</>}
        body={<>"3 วันทำการ" อยู่ในไฟล์ <C>leave-policy.txt</C> · โมเดลไม่ได้รู้คำตอบนี้มาก่อน มันอ่านจากบริบทที่เราวางให้</>}
        visual={<AnswerTraced />}
      />

      <Error
        id="48-011"
        section={CHAIN}
        topic="rag-chain"
        phase="watchout"
        title={<>คำตอบผิด ให้ดูบริบทก่อนโทษโมเดล</>}
        symptom={<>คำตอบไม่ตรงกับเอกสาร</>}
        cause={<>ผลค้นไม่เกี่ยวกับคำถาม — หรือบริบทว่าง</>}
        fix={<>เปิดดู <C>context</C> ก่อน · บริบทว่าง คำตอบที่ถูกคือ <B>ไม่ทราบ</B></>}
        visual={<RagPipeline empty />}
      />
      <Error
        id="48-012"
        section={CHAIN}
        topic="rag-chain"
        phase="watchout"
        title={<>แม่แบบได้ค่าไม่ครบ</>}
        symptom={<>error ตั้งแต่ยังไม่ทันเรียกโมเดล</>}
        cause={<>ขึ้น <C>Missing value for input variable</C> · ทางที่สองขาดไป</>}
        fix={<>ให้ทั้ง <C>context</C> และ <C>question</C> ไปถึงแม่แบบ</>}
        visual={<ForkedQuestion wrong />}
      />

      <Steps
        id="48-013"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/48-rag-chain/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 48</C></>,
        ]}
      />
      <Output
        id="48-014"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="48-015"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="48-016"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>ห้าขั้นต่อกันด้วย <C>.pipe</C></>,
          <>คำถามต้องไปสองทางแล้วบรรจบ</>,
          <>คำตอบผิด → ดูบริบทก่อน</>,
          <>บท 49: บอกแหล่งที่มาของคำตอบ</>,
        ]}
        visual={<RagPipeline />}
      />
      <Sources
        id="48-017"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/knowledge-base">LangChain: knowledge base (retrieval + RAG)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/retrieval">LangChain: Retrieval</A>,
          <>playground: <C>lessons/48-rag-chain/lesson.ts</C></>,
          <>"3 วันทำการ" มาจาก <C>docs/leave-policy.txt</C></>,
        ]}
      />
    </Deck>
  );
}
