import {
  A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary,
} from '../components';
import { BatchVsLoop, DocsToRows, DupRows, LongFile, Reuse, StoredRow } from '../visuals/part-43';
import { listings, meta, outputs, topics } from './part-43.data';

const ADD = 'เก็บเอกสารลงตาราง';

export default function Part43() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="43-001"
        section="Opening"
        title={<>เก็บเวกเตอร์ใน Postgres</>}
        body={<>ตารางของบท 42 ยังว่าง · บทนี้เอา <B>Document</B> ใส่ลงไปด้วยคำสั่งเดียว</>}
        visual={<DocsToRows />}
      />
      <Objectives
        id="43-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>อธิบายได้ว่า <C>addDocuments</C> ทำสองอย่างพร้อมกัน</>,
          <>เก็บ Document หลายอันด้วยการเรียกครั้งเดียว</>,
          <>เขียน <C>saveNotes</C> ได้</>,
        ]}
      />

      <Explain
        id="43-003"
        section={ADD}
        topic="add"
        phase="know"
        title={<>หนึ่งคำสั่ง สองขั้น</>}
        body={<><C>store.addDocuments(docs)</C> แปลงข้อความของทุก Document เป็นเวกเตอร์ แล้ว insert แถวละหนึ่ง Document</>}
        visual={<DocsToRows highlight="model" />}
      />
      <Explain
        id="43-004"
        section={ADD}
        topic="add"
        phase="know"
        title={<>embed จ่ายครั้งเดียว เก็บไว้ใช้ซ้ำ</>}
        body={<>ทุกครั้งที่ embed คือการเรียก API ที่กินโควตา · เก็บลงตารางครั้งเดียวแล้วใช้ซ้ำได้ ไม่ต้องจ่ายซ้ำ</>}
        visual={<Reuse />}
      />

      <Anatomy
        id="43-005"
        section={ADD}
        topic="add"
        phase="parts"
        title={<>หนึ่งบรรทัด มีสี่ส่วน</>}
        pieces={[
          { text: 'await ', n: 1 },
          { text: 'store', n: 2 },
          { text: '.addDocuments(', n: 3 },
          { text: 'docs', n: 4 },
          { text: ');' },
        ]}
        items={[
          <>รอจนเขียนลงตารางเสร็จจริง</>,
          <>store ที่เปิดตารางไว้ในบท 42</>,
          <>เมธอดที่ embed แล้ว insert ให้</>,
          <>array ของ Document กี่อันก็ได้</>,
        ]}
      />
      <Explain
        id="43-006"
        section={ADD}
        topic="add"
        phase="parts"
        title={<>หนึ่งคำขอต่อหลายข้อความ</>}
        body={<>store ส่งทุกข้อความเข้า <C>embedDocuments</C> ครั้งเดียว · ไลบรารีส่งได้ถึง 100 ข้อความต่อคำขอ · ไม่ใช่คำขอละเอกสาร</>}
        visual={<BatchVsLoop highlight={0} />}
      />
      <Explain
        id="43-007"
        section={ADD}
        topic="add"
        phase="parts"
        title={<>ข้อความกับ metadata ลงตารางตามที่ให้ไป</>}
        body={<><C>pageContent</C> ไปลงคอลัมน์ content · <C>metadata</C> ไปลงคอลัมน์ metadata · <C>id</C> ฐานข้อมูลสร้างให้</>}
        visual={<StoredRow highlight="text" />}
      />
      <Explain
        id="43-008"
        section={ADD}
        topic="add"
        phase="parts"
        title={<>และเวกเตอร์ 768 ตัวที่ store คำนวณให้</>}
        body={<>คอลัมน์ embedding เก็บตัวเลข 768 ตัวของข้อความนั้น · ค่าเดียวกับที่ <C>embedQuery</C> ให้ในบท 36</>}
        visual={<StoredRow highlight="vector" />}
      />

      <Example
        id="43-009"
        section={ADD}
        topic="add"
        phase="example"
        title={<>สองเอกสาร → สองแถว</>}
        body={<>ตัวอย่างสร้างตารางชั่วคราว เก็บสอง Document แล้วนับแถวกับอ่านแถวแรกกลับมา</>}
        snippet="example"
        lines={[[54, 57], [59, 60]]}
      />
      <Explain
        id="43-010"
        section={ADD}
        topic="add"
        phase="example"
        title={<>สองแถวอยู่ในตารางจริง</>}
        body={<>หลัง <C>addDocuments</C> แถวอยู่ใน Postgres ใช้ SQL อ่านกลับได้ · ตัวอย่างลบตารางทิ้งเมื่อจบ จึงรันซ้ำได้</>}
        visual={<DocsToRows highlight="rows" />}
      />

      <Error
        id="43-011"
        section={ADD}
        topic="add"
        phase="watchout"
        title={<>ใส่เอกสารเดิมซ้ำ ก็ได้แถวใหม่</>}
        symptom={<>ข้อความเดียวกันอยู่สองแถว</>}
        cause={<><C>addDocuments</C> ไม่ตรวจว่ามีอยู่แล้ว</>}
        fix={<>เริ่มจากตารางว่างก่อนรันซ้ำ — <C>example()</C> drop ก่อน</>}
        visual={<DupRows />}
      />
      <Error
        id="43-012"
        section={ADD}
        topic="add"
        phase="watchout"
        title={<>ส่งทั้งไฟล์เป็นแถวเดียว</>}
        symptom={<>เวกเตอร์ตัวเดียวต้องแทนทั้งไฟล์</>}
        cause={<>ไฟล์ยาวเกินลิมิต 2,048 token ของโมเดล</>}
        fix={<>ตัดเป็นชิ้นก่อนเก็บ (บท 40)</>}
        visual={<LongFile />}
      />

      <Steps
        id="43-013"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/43-pgvector-add/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 43</C></>,
        ]}
      />
      <Output
        id="43-014"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="43-015"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ผ่านทั้งข้อ</>}
        snippet="run-solutions"
      />
      <Summary
        id="43-016"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>addDocuments</C>: embed ทุกข้อความ แล้ว insert ทีละแถว</>,
          <>แถวหนึ่งมี content, metadata และเวกเตอร์ 768 ตัว</>,
          <>บท 44 ค้นตารางนี้ด้วยความหมาย</>,
        ]}
        visual={<DocsToRows />}
      />
      <Sources
        id="43-017"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/integrations/vectorstores/pgvector">LangChain: PGVectorStore</A>,
          <A href="https://www.npmjs.com/package/@langchain/pgvector">npm: @langchain/pgvector</A>,
          <A href="https://ai.google.dev/gemini-api/docs/embeddings">Gemini API: Embeddings</A>,
          <A href="https://developers.googleblog.com/gemini-embedding-available-gemini-api/">Gemini Embedding: GA และราคา</A>,
          <>playground: <C>lessons/43-pgvector-add/lesson.ts</C></>,
        ]}
      />
    </Deck>
  );
}
