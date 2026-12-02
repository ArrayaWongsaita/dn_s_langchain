import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary } from '../components';
import { FilterKey, FilterThenRank, JsFilter, ResultLists, TableFilter, UseCases } from '../visuals/part-45';
import { listings, meta, outputs, topics } from './part-45.data';

const FILTER = 'กรองก่อนจัดอันดับ';

export default function Part45() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="45-001"
        section="Opening"
        title={<>กรองด้วย metadata</>}
        body={<>โน้ตในตารางมี metadata ติดไปด้วย · บทนี้ให้ Postgres ตัดแถวที่ไม่ตรงหัวข้อออกก่อนจัดอันดับ</>}
        visual={<TableFilter />}
      />
      <Objectives
        id="45-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>ใส่ filter เป็น argument ที่สามของ <C>similaritySearch</C></>,
          <>อธิบายได้ว่ากรองเกิดใน SQL ไม่ใช่ JavaScript</>,
          <>เขียน <C>searchInTopic</C> ให้คืนเฉพาะโน้ตหัวข้อที่ขอ</>,
        ]}
      />

      <Explain
        id="45-003"
        section={FILTER}
        topic="filter"
        phase="know"
        title={<>ตัดแถวก่อน แล้วค่อยจัดอันดับ</>}
        body={<>คำถามเดิม k=3 แต่ขอเฉพาะ topic weather · แถว food กับ sport ไม่ถูกเอามาเทียบเลย</>}
        visual={<TableFilter mode="filtered" />}
      />
      <Explain
        id="45-004"
        section={FILTER}
        topic="filter"
        phase="know"
        title={<>สองงานอยู่ในคำสั่งเดียว</>}
        body={<>ที่กรองเลือกแถวก่อน · ที่เรียงเอาเฉพาะแถวที่เหลือมาเรียงระยะทาง แล้วเก็บ k อันแรก</>}
        visual={<FilterThenRank />}
      />
      <Anatomy
        id="45-005"
        section={FILTER}
        topic="filter"
        phase="parts"
        title={<>argument ที่สามคือของใหม่</>}
        pieces={[
          { text: 'store', n: 1 },
          { text: '.similaritySearch(', n: 2 },
          { text: 'query', n: 3 },
          { text: ', ' },
          { text: '3', n: 4 },
          { text: ', ' },
          { text: '{ topic: "weather" }', n: 5 },
          { text: ')' },
        ]}
        items={[
          <>store ของบท 42</>,
          <>ค้นด้วยความหมาย (บท 44)</>,
          <>คำถามเป็นข้อความ</>,
          <>k: ขอมากสุดกี่แถว</>,
          <>filter: เพิ่มมาในบทนี้</>,
        ]}
      />
      <Explain
        id="45-006"
        section={FILTER}
        topic="filter"
        phase="parts"
        title={<>filter อ่านคอลัมน์ metadata</>}
        body={<><C>{'{ topic: "weather" }'}</C> แปลว่าโน้ตต้องมี metadata ที่ topic เป็น weather · ไม่เกี่ยวกับความหมายของข้อความ</>}
        visual={<TableFilter mode="filtered" highlight="metadata" />}
      />
      <Steps
        id="45-007"
        section={FILTER}
        topic="filter"
        phase="parts"
        title={<>ใช้กับอะไรได้บ้าง</>}
        items={[
          <>ต่อผู้ใช้: เห็นเฉพาะโน้ตของตัวเอง</>,
          <>ต่อไฟล์: ค้นในเอกสารที่เลือก</>,
          <>ต่อภาษา: ตอบด้วยภาษาเดียว</>,
        ]}
        visual={<UseCases />}
      />

      <Example
        id="45-008"
        section={FILTER}
        topic="filter"
        phase="example"
        title={<>ของจริง: ถามเรื่องอาหาร ขอ topic weather</>}
        body={<>หกแถวในตาราง มี weather สอง · กรองแล้วได้สอง ไม่มีการเติมเรื่องอื่นให้ครบ k</>}
        snippet="example"
        lines={[[63, 63], [69, 70]]}
        highlight={[[69, 69]]}
      />
      <Explain
        id="45-009"
        section={FILTER}
        topic="filter"
        phase="example"
        title={<>ผลสองชุดจากคำถามเดียวกัน</>}
        body={<>ไม่กรอง: food หนึ่งแถวปนมากับ weather สอง · กรองแล้ว: เหลือแต่ weather และไม่มีการเติมเรื่องอื่น</>}
        visual={<ResultLists />}
      />

      <Error
        id="45-010"
        section={FILTER}
        topic="filter"
        phase="watchout"
        title={<>กรองใน JavaScript ทีหลัง</>}
        symptom={<>ได้ weather น้อยกว่าที่มีในตาราง</>}
        cause={<>ค้นคืน k แถวแรกก่อน แล้วค่อย <C>.filter()</C></>}
        fix={<>ส่ง filter เป็น argument ที่สาม ให้ Postgres กรองก่อน</>}
        visual={<JsFilter />}
      />
      <Error
        id="45-011"
        section={FILTER}
        topic="filter"
        phase="watchout"
        title={<>key ของ metadata ต้องตรงตัวพิมพ์</>}
        symptom={<>ได้ array ว่าง ทั้งที่มีโน้ตหัวข้อนั้น</>}
        cause={<>เก็บเป็น <C>topic</C> แต่ขอด้วย <C>Topic</C> — คนละ key</>}
        fix={<>ใช้ key เดียวกับตอนเก็บ (บท 43 เก็บ <C>topic</C>)</>}
        visual={<FilterKey />}
      />

      <Steps
        id="45-012"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/45-pgvector-filter/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 45</C></>,
        ]}
      />
      <Output
        id="45-013"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="45-014"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="45-015"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>filter เป็น argument ที่สามของ <C>similaritySearch</C></>,
          <>Postgres กรองก่อนเรียงระยะทาง</>,
          <>ไม่มีแถวตรงเงื่อนไข ก็ได้ array ว่าง</>,
          <>บท 46: ให้โมเดลตอบจาก context</>,
        ]}
        visual={<TableFilter mode="filtered" />}
      />
      <Sources
        id="45-016"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/integrations/vectorstores/pgvector">LangChain JS: PGVectorStore</A>,
          <A href="https://github.com/pgvector/pgvector#querying">pgvector: distance operators</A>,
          <A href="https://www.postgresql.org/docs/current/functions-json.html">PostgreSQL: jsonb -&gt;&gt;</A>,
          <>playground: <C>lessons/45-pgvector-filter/lesson.ts</C></>,
        ]}
      />
    </Deck>
  );
}
