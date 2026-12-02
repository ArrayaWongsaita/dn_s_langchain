import {
  A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary,
} from '../components';
import { AnswerWithSources, OneSearchTwoUses, ReturnShape, WrongTrail } from '../visuals/part-49';
import { listings, meta, outputs, topics } from './part-49.data';

const TOPIC = 'บอกแหล่งที่มาของคำตอบ';

export default function Part49() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="49-001"
        section="Opening"
        title={<>บอกแหล่งที่มาของคำตอบ</>}
        body={<>บท 48 ตอบจากเอกสารเราได้แล้ว แต่คำตอบมาลอยๆ · บทนี้พาเอกสารที่ค้นได้ออกมาด้วย: คืน<B>คำตอบคู่กับรายชื่อไฟล์</B></>}
        visual={<AnswerWithSources />}
      />
      <Objectives
        id="49-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>คืน <C>{'{ answer, sources }'}</C> จากการค้นครั้งเดียว</>,
          <>ตัดชื่อไฟล์ซ้ำและเรียงตามลำดับที่เจอ</>,
          <>บอกได้ว่าทำไมแหล่งที่มาช่วยให้ตรวจคำตอบ</>,
        ]}
      />
      <Explain
        id="49-003"
        section="Opening"
        title={<>คำตอบที่ตรวจไม่ได้</>}
        body={<>คำตอบที่ผิดก็อ่านดูดีพอกัน · ถ้าไม่รู้ว่ามันยืนบนย่อหน้าไหน เราก็รู้แค่ว่าผิด ไม่รู้ว่าจะแก้ที่ไหน</>}
        visual={<WrongTrail />}
      />

      <Explain
        id="49-004"
        section={TOPIC}
        topic="sources"
        phase="know"
        title={<>เอกสารที่ค้นได้เดินทางไปกับคำตอบ</>}
        body={<>หลังโมเดลตอบ ผลค้นยังอยู่ในมือ · แต่ละใบมี <C>metadata.source</C> บอกชื่อไฟล์ของมัน — เราแค่พามันออกไปด้วย</>}
        visual={<AnswerWithSources highlight="tag" />}
      />

      <Anatomy
        id="49-005"
        section={TOPIC}
        topic="sources"
        phase="parts"
        title={<><C>metadata.source</C> คือชื่อไฟล์</>}
        body={<>ติดมากับทุกเอกสารตั้งแต่บท 39 · บรรทัดนี้แค่อ่านมันออกมา</>}
        pieces={[
          { text: '  for (const ' },
          { text: 'doc', n: 1 },
          { text: ' of ' },
          { text: 'docs', n: 2 },
          { text: ') ' },
          { text: 'console.log(' },
          { text: '"  แหล่งที่มา:", ', n: 3 },
          { text: 'doc.metadata.source', n: 4 },
          { text: ');' },
        ]}
        items={[
          <>เอกสารทีละใบ</>,
          <>ผลค้นชุดที่ใช้ทำบริบท</>,
          <>ป้ายที่พิมพ์ให้คนอ่าน</>,
          <>ช่องที่เก็บชื่อไฟล์</>,
        ]}
      />
      <Explain
        id="49-006"
        section={TOPIC}
        topic="sources"
        phase="parts"
        title={<>ค้นครั้งเดียว ใช้สองทาง</>}
        body={<>ผลค้นชุดเดียวใช้ทั้งทำบริบทและอ่านชื่อไฟล์ · แท็กไม่ได้ผ่านโมเดลจึงแต่งขึ้นเองไม่ได้ · ค้นซ้ำอีกรอบผลไม่เหมือนเดิม</>}
        visual={<OneSearchTwoUses />}
      />
      <Explain
        id="49-007"
        section={TOPIC}
        topic="sources"
        phase="parts"
        title={<>คืนสองช่อง: <C>answer</C> กับ <C>sources</C></>}
        body={<><C>answer</C> คือข้อความที่โมเดลตอบ · <C>sources</C> เป็นรายชื่อไฟล์ ไม่มีชื่อซ้ำ เรียงตามลำดับที่เจอ</>}
        visual={<ReturnShape />}
      />

      <Example
        id="49-008"
        section={TOPIC}
        topic="sources"
        phase="example"
        title={<>ของจริง: ถามเรื่อง remote ขอ k=2</>}
        body={<>ผลค้นสองใบมาจากคนละไฟล์ · บรรทัดสุดท้ายอ่านชื่อไฟล์จาก <C>metadata.source</C></>}
        snippet="example"
        lines={[[68, 72]]}
      />

      <Error
        id="49-009"
        section={TOPIC}
        topic="sources"
        phase="watchout"
        title={<>ไฟล์เดียวมีหลายชิ้น</>}
        symptom={<><C>sources</C> มีชื่อเดิมซ้ำสองครั้ง</>}
        cause={<>k=2 อาจได้สองชิ้นจากไฟล์เดียว · แต่ละ chunk เป็น Document</>}
        fix={<>เก็บชื่อที่เจอครั้งแรกไว้ ข้ามชื่อที่เคยเก็บ</>}
        visual={<ReturnShape mode="dupes" />}
      />
      <Error
        id="49-010"
        section={TOPIC}
        topic="sources"
        phase="watchout"
        title={<><C>metadata.source</C> เป็น path เต็ม</>}
        symptom={<>ผู้ใช้เห็น <C>/Users/…</C> ยาวเป็นบรรทัด</>}
        cause={<>เก็บ <C>join(dir, file)</C> ลง <C>source</C> ทั้ง path</>}
        fix={<>เก็บแค่ชื่อไฟล์ — path เต็มไม่ควรถึงผู้ใช้</>}
        visual={<ReturnShape mode="path" />}
      />

      <Steps
        id="49-011"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/49-rag-sources/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 49</C></>,
        ]}
      />
      <Output
        id="49-012"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="49-013"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="49-014"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>คืนคำตอบคู่รายชื่อไฟล์: <C>{'{ answer, sources }'}</C></>,
          <>ค้นครั้งเดียว ใช้ทั้งบริบทและแหล่งที่มา</>,
          <>ตัดชื่อซ้ำ ไม่ส่ง path เต็ม</>,
          <>บท 50: agent ค้นเอกสารเอง</>,
        ]}
        visual={<AnswerWithSources />}
      />
      <Sources
        id="49-015"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/retrieval">LangChain: Retrieval</A>,
          <A href="https://reference.langchain.com/javascript/langchain-core/documents/Document">API: Document (@langchain/core)</A>,
          <>playground: <C>lessons/49-rag-sources/lesson.ts</C></>,
          <><C>runs/49-main.txt</C> · <C>runs/49-solutions.txt</C></>,
        ]}
      />
    </Deck>
  );
}
