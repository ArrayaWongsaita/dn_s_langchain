import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Focus, Output, Sources, Steps, Summary } from '../components';
import { BoundaryText, OverlapCards, OverlapCost, OverlapRuler } from '../visuals/part-41';
import { listings, meta, outputs, topics } from './part-41.data';

const OVERLAP = 'ชิ้นที่ซ้อนกัน';

export default function Part41() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="41-001"
        section="Opening"
        title={<>ชิ้นที่ซ้อนกัน</>}
        body={<>จบบทนี้คุณตั้ง <C>chunkOverlap</C> ให้ท้ายชิ้นหนึ่งไปซ้ำที่ต้นชิ้นถัดไปได้ และรู้ว่าตั้งเท่าไรถึงคุ้ม</>}
        visual={<OverlapCards />}
      />
      <Focus
        id="41-002"
        section="Opening"
        title={<>รอยตัดทำให้ประโยคขาดครึ่ง</>}
        body={<>บท 40 ตัดด้วย <C>chunkOverlap: 0</C> · ประโยคที่คาบอยู่ตรงรอยตัดจึงอยู่คนละชิ้น อ่านฝั่งไหนก็ไม่ครบ</>}
        visual={<BoundaryText state="cut" />}
      />

      <Explain
        id="41-003"
        section={OVERLAP}
        topic="overlap"
        phase="know"
        title={<>ท้ายชิ้นถูกยกไปไว้ต้นชิ้นถัดไป</>}
        body={<>ชื่อของมันคือ <C>chunkOverlap</C> · ข้อความตอนท้ายชิ้นที่ 1 ถูกยกไปไว้ต้นชิ้นที่ 2 ด้วย ชิ้นที่ติดกันจึงมีข้อความซ้ำกันสั้นๆ</>}
        visual={<OverlapCards highlight="band" />}
      />
      <Explain
        id="41-004"
        section={OVERLAP}
        topic="overlap"
        phase="know"
        title={<>ประโยคตรงรอยตัดอยู่ครบในชิ้นที่ 2</>}
        body={<>ชิ้นที่ 2 ขึ้นต้นด้วย <C>อย่างน้อยสามวันทำการ</C> ที่เป็นท้ายของชิ้นที่ 1 · สองท่อนที่เคยขาดจากกันจึงอยู่ชิ้นเดียวกัน</>}
        visual={<BoundaryText state="both" />}
      />
      <Anatomy
        id="41-005"
        section={OVERLAP}
        topic="overlap"
        phase="parts"
        title={<>สองตัวเลขในบรรทัดเดียว คนละหน้าที่</>}
        pieces={[
          { text: 'const splitter = new ' },
          { text: 'Recursive', n: 1 },
          { text: 'Character' },
          { text: 'Text' },
          { text: 'Splitter' },
          { text: '({ ' },
          { text: 'chunkSize: 200', n: 2 },
          { text: ', ' },
          { text: 'chunkOverlap: 40', n: 3 },
          { text: ' });' },
        ]}
        items={[
          <>ตัวตัดตัวเดิมจากบท 40</>,
          <><C>chunkSize: 200</C> เพดานความยาวของหนึ่งชิ้น</>,
          <><C>chunkOverlap: 40</C> จำนวนตัวอักษรที่ยกมาซ้ำ</>,
        ]}
      />
      <Explain
        id="41-006"
        section={OVERLAP}
        topic="overlap"
        phase="parts"
        title={<>overlap เป็นเป้าหมาย ไม่ใช่จำนวนเป๊ะ</>}
        body={<>LangChain เรียกมันว่า target · ตัวตัดยกได้ทีละคำ · ตั้ง 40 ไว้ ในรันนี้จึงซ้ำจริง 20 ตัวอักษร</>}
        visual={<BoundaryText state="forty" duplicate />}
      />
      <Explain
        id="41-007"
        section={OVERLAP}
        topic="overlap"
        phase="parts"
        title={<>เริ่มที่ 10–20% ของ size</>}
        body={<>40 จาก 200 ในบทนี้ก็ 20% · ค่าเริ่มต้นของ LangChain คือ 200 จาก 1,000 · เริ่มแถวนั้นแล้ววัดผลกับเอกสารจริง</>}
        visual={<OverlapRuler size={1000} overlap={200} />}
      />

      <Example
        id="41-008"
        section={OVERLAP}
        topic="overlap"
        phase="example"
        title={<>โค้ดของ example(): 0 กับ 40</>}
        body={<><C>chunkText</C> ของบท 40 คือ 0 · บรรทัดกลางสร้างตัวตัดใหม่ที่ 40 และผลรันนี้คือตอน 0</>}
        snippet="example"
        lines={[[31, 33]]}
        highlight={[[32, 32]]}
      />
      <Output
        id="41-009"
        section={OVERLAP}
        topic="overlap"
        phase="example"
        title={<>ตอน 40: ต้นชิ้นที่ 2 เริ่มด้วยท้ายชิ้นที่ 1</>}
        body={<>ข้อความ <C>อย่างน้อยสามวันทำการ</C> อยู่ทั้งท้ายชิ้นที่ 1 และต้นชิ้นที่ 2 สองท่อนที่ขาดจากกันจึงมาอยู่ชิ้นเดียว</>}
        snippet="show-forty"
      />

      <Error
        id="41-010"
        section={OVERLAP}
        topic="overlap"
        phase="watchout"
        title={<>overlap ต้องน้อยกว่า size</>}
        symptom={<><C>Cannot have chunkOverlap &gt;= chunkSize</C></>}
        cause={<>overlap คือส่วนที่ยกมาซ้ำ ไม่เหลือที่ให้ข้อความใหม่</>}
        fix={<>ตั้งให้น้อยกว่า size เสมอ เช่น 40 จาก 200</>}
        visual={<OverlapRuler size={200} overlap={200} wrong />}
      />
      <Error
        id="41-011"
        section={OVERLAP}
        topic="overlap"
        phase="watchout"
        title={<>overlap ใหญ่เกินไป ยิ่งจ่ายแพง</>}
        symptom={<>overlap 150 ทำให้ชิ้นเพิ่มจาก 4 เป็น 10</>}
        cause={<>ข้อความซ้ำถูก embed ซ้ำ และจ่ายเงินซ้ำทุกชิ้น</>}
        fix={<>ใช้ 10–20% ของ size</>}
        visual={<OverlapCost highlight={2} />}
      />

      <Steps
        id="41-012"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/41-chunk-overlap/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 41</C></>,
        ]}
      />
      <Output
        id="41-013"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="41-014"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="41-015"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>chunkOverlap</C> ยกท้ายชิ้นไปไว้ต้นชิ้นถัดไป</>,
          <>เป็นเป้าหมาย ไม่ใช่จำนวนเป๊ะ ต้องน้อยกว่า <C>chunkSize</C></>,
          <>เริ่มที่ 10–20% ของ size · บท 43 เก็บชิ้นลง pgvector</>,
        ]}
        visual={<OverlapCards highlight="band" />}
      />
      <Sources
        id="41-016"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/integrations/splitters/recursive_text_splitter">LangChain: Splitting recursively (chunkOverlap)</A>,
          <A href="https://docs.langchain.com/oss/python/langchain/chunking">LangChain: Chunking (overlap 10–20%)</A>,
          <>playground: <C>@langchain/textsplitters</C> <C>dist/text_splitter.js</C></>,
        ]}
      />
    </Deck>
  );
}
