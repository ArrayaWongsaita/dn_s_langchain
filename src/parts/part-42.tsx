import { A, Anatomy, B, C, Code, Cover, Deck, Error, Explain, Objectives, Output, Sources, Steps, Summary } from '../components';
import { ConfigToTable, PgExtension, VectorSize, VectorTable, WrongDatabase } from '../visuals/part-42';
import { listings, meta, outputs, topics } from './part-42.data';

const TABLE = 'ตารางเวกเตอร์';

export default function Part42() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="42-001"
        section="Opening"
        title={<>Postgres ของเราเก็บเวกเตอร์ได้</>}
        body={<>จบบทนี้คุณสร้างตารางสำหรับเก็บเวกเตอร์ใน Postgres ของตัวเองได้ และรู้ว่าคอลัมน์ไหนเก็บอะไร</>}
        visual={<VectorTable />}
      />
      <Objectives
        id="42-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <><C>pgvector</C> ทำให้ Postgres เก็บเวกเตอร์ได้</>,
          <>เรียก <C>initialize</C> แล้วได้ตารางสี่คอลัมน์</>,
          <>ชื่อตาราง ชื่อคอลัมน์ ขนาดเวกเตอร์ มาจาก config</>,
        ]}
      />

      <Explain
        id="42-003"
        section={TABLE}
        topic="table"
        phase="know"
        title={<>Postgres เก็บเวกเตอร์ได้เพราะ extension</>}
        body={<>extension ชื่อ <C>vector</C> เพิ่มชนิดข้อมูลให้ Postgres · container ของคอร์สเปิดไว้ให้แล้ว ไม่ต้องติดตั้งอะไรเพิ่ม</>}
        visual={<PgExtension />}
      />
      <Explain
        id="42-004"
        section={TABLE}
        topic="table"
        phase="know"
        title={<><C>initialize</C> สร้างตารางให้ถ้ายังไม่มี</>}
        body={<>เรียกครั้งแรกได้ตาราง · เรียกซ้ำก็ไม่สร้างใหม่ · ที่ได้กลับมาคือ <B>vector store</B> ที่ใส่เอกสารลงไปได้</>}
        visual={<VectorTable state="absent" />}
      />
      <Explain
        id="42-005"
        section={TABLE}
        topic="table"
        phase="know"
        title={<>หนึ่งแถวเก็บเอกสารหนึ่งชิ้น</>}
        body={<><C>id</C> กุญแจของแถว · <C>text</C> ข้อความ · <C>metadata</C> JSONB · <C>embedding</C> เวกเตอร์ของข้อความนั้น</>}
        visual={<VectorTable highlight="embedding" />}
      />

      <Anatomy
        id="42-006"
        section={TABLE}
        topic="table"
        phase="parts"
        title={<>การเรียกที่สร้างตาราง</>}
        pieces={[
          { text: 'PGVectorStore', n: 1 },
          { text: '.initialize(', n: 2 },
          { text: 'makeEmbeddings()', n: 3 },
          { text: ', {', n: 4 },
        ]}
        items={[
          <>คลาสจาก <C>@langchain/pgvector</C></>,
          <>สร้างตารางถ้ายังไม่มี แล้วคืน store</>,
          <>ตัวสร้างเวกเตอร์ 768 มิติ (บท 36)</>,
          <>config: ที่ต่อฐานข้อมูลกับชื่อตาราง</>,
        ]}
      />
      <Explain
        id="42-007"
        section={TABLE}
        topic="table"
        phase="parts"
        title={<>ชื่อตารางกับชื่อคอลัมน์มาจาก config</>}
        body={<>ไม่ระบุก็ใช้ชื่อปริยาย <C>id</C>, <C>text</C>, <C>metadata</C>, <C>embedding</C></>}
        visual={<ConfigToTable highlight="names" />}
      />
      <Explain
        id="42-008"
        section={TABLE}
        topic="table"
        phase="parts"
        title={<>คอลัมน์ถูกล็อกขนาดไว้ 768</>}
        body={<>บอกขนาดตอนสร้าง แล้วคอลัมน์เป็น <C>vector(768)</C> · ขนาดนี้ต้องเท่ากับจำนวนตัวเลขที่โมเดล embedding คืนมา</>}
        visual={<VectorSize />}
      />

      <Code
        id="42-009"
        section={TABLE}
        topic="table"
        phase="example"
        title={<>ของจริง: สร้างตารางจากการเรียกครั้งเดียว</>}
        body={<>config มีสองอย่าง: ที่ต่อฐานข้อมูล กับชื่อตาราง</>}
        snippet="example"
        lines={[[35, 38]]}
      />
      <Output
        id="42-010"
        section={TABLE}
        topic="table"
        phase="example"
        title={<>คอลัมน์ที่ได้จากการรันจริง</>}
        body={<>สี่คอลัมน์ตามชื่อปริยาย · ตัวอย่างนี้ยังไม่กำหนดขนาดเวกเตอร์</>}
        snippet="example"
      />

      <Error
        id="42-011"
        section={TABLE}
        topic="table"
        phase="watchout"
        title={<>ขนาดไม่ตรงกับโมเดล</>}
        symptom={<>เวกเตอร์ใส่ลงคอลัมน์ไม่ได้</>}
        cause={<>คอลัมน์ประกาศขนาดหนึ่ง แต่โมเดลคืนอีกขนาด</>}
        fix={<>ให้ขนาดของคอลัมน์เท่ากับ <C>outputDimensionality</C> ของโมเดล</>}
        visual={<VectorSize state="wrong" />}
      />
      <Error
        id="42-012"
        section={TABLE}
        topic="table"
        phase="watchout"
        title={<>ต่อผิดฐานข้อมูล</>}
        symptom={<>สร้างตารางในอีกฐานข้อมูล</>}
        cause={<>พอร์ตหรือชื่อฐานข้อมูลใน connection ไม่ตรงกับ container ของคอร์ส</>}
        fix={<>ใช้ <C>connection</C> ที่ให้มาในไฟล์บท (พอร์ต 5439)</>}
        visual={<WrongDatabase />}
      />

      <Steps
        id="42-013"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/42-pgvector-setup/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 42</C></>,
        ]}
      />
      <Output
        id="42-014"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="42-015"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="42-016"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>initialize</C> สร้างตารางให้ถ้ายังไม่มี</>,
          <>สี่คอลัมน์: <C>id</C>, <C>text</C>, <C>metadata</C>, <C>embedding</C></>,
          <>ขนาดคอลัมน์ = ขนาดเวกเตอร์ของโมเดล · บท 43 ใส่ข้อมูลลงตาราง</>,
        ]}
      />
      <Sources
        id="42-017"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/integrations/vectorstores/pgvector">LangChain: PGVectorStore integration</A>,
          <A href="https://github.com/pgvector/pgvector">pgvector repository</A>,
          <A href="https://www.postgresql.org/docs/current/sql-createextension.html">PostgreSQL: CREATE EXTENSION</A>,
          <A href="https://ai.google.dev/gemini-api/docs/embeddings">Gemini API: embeddings</A>,
        ]}
      />
    </Deck>
  );
}
