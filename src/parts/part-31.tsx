import {
  A, Anatomy, C, Cover, Deck, Error, Example, Explain, Focus, Objectives, Output, Sources, Steps, Summary,
} from '../components';
import { CostFlow, PoolPipes, RestartRun, SaverBoxes, SaverTables } from '../visuals/part-31';
import { listings, meta, outputs, topics } from './part-31.data';

const MEMORY = 'ความจำใน Postgres';

export default function Part31() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="31-001"
        section="Opening"
        title={<>เก็บความจำใน Postgres</>}
        body={<>บท 30 ความจำอยู่ใน RAM ของโปรเซส · บทนี้ย้ายลงตารางใน Postgres ที่เรามีอยู่แล้ว</>}
        visual={<SaverBoxes />}
      />
      <Objectives
        id="31-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>สร้าง <C>PostgresSaver</C> จาก connection string</>,
          <>เรียก <C>setup()</C> ครั้งเดียวก่อนใช้ · <C>end()</C> ท้ายงาน</>,
          <>อธิบายได้ว่ารันสคริปต์ใหม่แล้วยังจำชื่อได้</>,
        ]}
      />

      <Explain
        id="31-003"
        section={MEMORY}
        topic="postgres"
        phase="know"
        title={<>RAM หายเมื่อโปรเซสจบ</>}
        body={<><C>MemorySaver</C> เก็บข้อความไว้ในหน่วยความจำของโปรเซส · ปิดโปรแกรมเมื่อไหร่ กล่องก็ว่าง</>}
        visual={<SaverBoxes highlight="ram" />}
      />
      <Explain
        id="31-004"
        section={MEMORY}
        topic="postgres"
        phase="know"
        title={<>ย้ายกล่องไปไว้ใน Postgres</>}
        body={<><C>PostgresSaver</C> เขียน checkpoint ของ agent ลงตารางในฐานข้อมูล · โปรเซสใหม่จึงอ่านต่อได้</>}
        visual={<SaverBoxes highlight="pg" />}
      />

      <Anatomy
        id="31-005"
        section={MEMORY}
        topic="postgres"
        phase="parts"
        title={<>saver สร้างจาก connection string</>}
        pieces={[
          { text: 'const saverA = ' },
          { text: 'PostgresSaver', n: 1 },
          { text: '.fromConnString(', n: 2 },
          { text: 'connString', n: 3 },
          { text: ');' },
        ]}
        items={[
          <>คลาสของ saver ที่เก็บลง Postgres</>,
          <>สร้างจาก connection string ตรงๆ ไม่ต้องมี pool</>,
          <>ที่อยู่ฐานข้อมูลที่ saver จะเขียนลงไป</>,
        ]}
      />
      <Explain
        id="31-006"
        section={MEMORY}
        topic="postgres"
        phase="parts"
        title={<><C>setup()</C> เตรียมตารางให้ก่อนใช้</>}
        body={<>เรียกครั้งเดียวก่อนใช้ saver · มันสร้างตารางสี่ตัวใน schema <C>public</C> ให้ (มีอยู่แล้วก็ข้าม)</>}
        visual={<SaverTables />}
      />
      <Explain
        id="31-007"
        section={MEMORY}
        topic="postgres"
        phase="parts"
        title={<>โปรเซสใหม่ thread เดิม</>}
        body={<>จำได้เพราะสองอย่างคู่กัน: ข้อความอยู่ใน Postgres และ <C>thread_id</C> ยังเป็น <C>pg-demo</C> เดิม</>}
        visual={<RestartRun highlight="row" />}
      />

      <Example
        id="31-008"
        section={MEMORY}
        topic="postgres"
        phase="example"
        title={<>รอบแรก: บอกชื่อมะลิ</>}
        body={<>saver ตัวแรกเขียนข้อความนี้ลง thread <C>pg-demo</C> แล้วปิด pool</>}
        snippet="example-first"
        lines={[[49, 53]]}
        highlight={[[50, 50]]}
      />
      <Example
        id="31-009"
        section={MEMORY}
        topic="postgres"
        phase="example"
        title={<>รอบสอง: สคริปต์ใหม่ถามชื่อ</>}
        body={<>saver ตัวใหม่คือโปรเซสใหม่ · <C>thread_id</C> เดิมทำให้อ่านของเก่าได้</>}
        snippet="example-second"
        lines={[[57, 63]]}
        highlight={[[61, 61]]}
      />

      <Error
        id="31-010"
        section={MEMORY}
        topic="postgres"
        phase="watchout"
        title={<>ใช้ saver โดยไม่เรียก setup()</>}
        symptom={<><C>relation &quot;public.checkpoints&quot; does not exist</C></>}
        cause={<>ยังไม่เคยสร้างตาราง saver ไม่ได้เตรียมให้</>}
        fix={<><C>await saver.setup()</C> ก่อน <C>invoke</C> ครั้งแรก</>}
        visual={<SaverTables state="missing" />}
      />
      <Error
        id="31-011"
        section={MEMORY}
        topic="postgres"
        phase="watchout"
        title={<>ลืม end() แล้วโปรเซสไม่จบ</>}
        symptom={<>พิมพ์ผลครบแล้ว แต่คำสั่งยังไม่จบ ค้างราว 10 วินาที</>}
        cause={<>pool ยังถือ connection รอจนครบเวลาว่าง</>}
        fix={<><C>await saver.end()</C> ท้ายงานเสมอ</>}
        visual={<PoolPipes state="open" />}
      />

      <Steps
        id="31-012"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/31-memory-postgres/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 31</C></>,
        ]}
      />
      <Output
        id="31-013"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="31-014"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ข้อ 1 ผ่าน</>}
        snippet="run-solutions"
      />
      <Focus
        id="31-015"
        section="Closing"
        title={<>เก็บเยอะขึ้น ไม่ได้แปลว่าส่งน้อยลง</>}
        body={<>ทุกครั้งที่ <C>invoke</C> agent อ่าน thread ทั้ง thread แล้วส่งให้โมเดล · บท 33 ย่อประวัติให้สั้นลง</>}
        visual={<CostFlow />}
      />
      <Summary
        id="31-016"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>PostgresSaver</C> เก็บ checkpoint ลงตารางใน Postgres</>,
          <><C>setup()</C> ครั้งเดียวก่อนใช้ · <C>end()</C> ท้ายงาน</>,
          <>บท 32 ต่อ middleware ตัวแรก</>,
        ]}
      />
      <Sources
        id="31-017"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/short-term-memory">LangChain: short-term memory</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/persistence">LangGraph: persistence</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/checkpointers">LangGraph: checkpointers</A>,
        ]}
      />
    </Deck>
  );
}
