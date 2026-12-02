import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Focus, Objectives, Output, Sources, Steps, Summary } from '../components';
import { CutJson, DescribeSteers, Mold, PlainVsStructured, SchemaTrip } from '../visuals/part-19';
import { listings, meta, outputs, topics } from './part-19.data';

const OBJECT = 'คำตอบเป็น object';

export default function Part19() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="19-001"
        section="Opening"
        title={<>คำตอบเป็น object</>}
        body={<>บท 18 เขียน schema ไว้แล้ว · บทนี้ให้โมเดลตอบกลับมาเป็น object ตาม schema นั้น อ่านค่าจาก field ได้ตรงๆ</>}
        visual={<Mold />}
      />
      <Objectives
        id="19-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>ผูก <C>ReviewSchema</C> เข้ากับโมเดล แล้วเรียกได้</>,
          <>อ่าน <C>result.score</C> จาก object ที่ได้</>,
          <>บอกได้ว่าอะไรทำให้แกะคำตอบไม่ผ่าน</>,
        ]}
      />
      <Focus
        id="19-003"
        section="Opening"
        title={<>ไม่ต้องแกะข้อความเอง</>}
        body={<><C>invoke</C> ธรรมดาคืน <C>AIMessage</C> ที่มีข้อความยาว · ตัวใหม่คืน object ที่อ่าน <C>result.score</C> ได้ทันที</>}
        visual={<PlainVsStructured />}
      />

      <Explain
        id="19-004"
        section={OBJECT}
        topic="object"
        phase="know"
        title={<>schema คือแม่พิมพ์ของคำตอบ</>}
        body={<>บอก schema ตั้งแต่ตอนเรียก · คำตอบของโมเดลถูกเทลงแม่พิมพ์ จึงได้ object ที่มีครบทุก field</>}
        visual={<Mold highlight="schema" />}
      />
      <Explain
        id="19-005"
        section={OBJECT}
        topic="object"
        phase="know"
        title={<><C>withStructuredOutput</C> คืนตัวเรียกที่ให้ object</>}
        body={<>ต่อจากโมเดลเดิมของบท 07 · <C>invoke</C> ของตัวนี้คืน object ตาม schema ไม่ใช่ <C>AIMessage</C></>}
        visual={<Mold highlight="out" />}
      />

      <Anatomy
        id="19-006"
        section={OBJECT}
        topic="object"
        phase="parts"
        title={<>บรรทัดเดียว แยกได้สามส่วน</>}
        body={<>อ่านจากซ้ายไปขวา</>}
        pieces={[
          { text: 'const structured = ' },
          { text: 'model', n: 1 },
          { text: '.withStructuredOutput(', n: 2 },
          { text: 'ReviewSchema', n: 3 },
          { text: ');' },
        ]}
        items={[
          <>โมเดลตัวเดิมของบท 07</>,
          <>เมธอดที่ผูก schema เข้ากับโมเดล</>,
          <>schema ของรีวิวจากบท 18</>,
        ]}
      />
      <Explain
        id="19-007"
        section={OBJECT}
        topic="object"
        phase="parts"
        title={<>schema ไปกับคำขอ คำตอบถูกตรวจก่อนคืน</>}
        body={<>สองจังหวะ: ตอนส่ง schema บอกโมเดลว่าต้องได้อะไร · ตอนรับ แกะคำตอบแล้วตรวจกับ schema — ไม่ตรงก็ error</>}
        visual={<SchemaTrip />}
      />
      <Explain
        id="19-008"
        section={OBJECT}
        topic="object"
        phase="parts"
        title={<>อ่าน field ได้ตรงๆ ไม่ต้องแปลง</>}
        body={<><C>result.sentiment</C> · <C>result.score</C> เป็น number · <C>result.summary</C> เป็น string · ไม่มี <C>.content</C> ให้เปิด</>}
        visual={<PlainVsStructured highlight="structured" />}
      />

      <Example
        id="19-009"
        section={OBJECT}
        topic="object"
        phase="example"
        title={<>ของจริง: สองบรรทัดแล้วได้ object</>}
        body={<>เรียกครั้งเดียว ได้ครบสาม field และ <C>result.score</C> เป็น number จริง</>}
        snippet="example"
        lines={[[33, 36]]}
        highlight={[[33, 33]]}
      />

      <Error
        id="19-010"
        section={OBJECT}
        topic="object"
        phase="watchout"
        title={<>คำอธิบายใน schema คือคำสั่งให้โมเดล</>}
        symptom={<>ค่าผ่าน schema แต่ไม่ตรงที่อยากได้</>}
        cause={<>ไม่ได้บอกว่า field นั้นหมายถึงอะไร</>}
        fix={<>เติม <C>.describe()</C> บอกความหมายของ field</>}
        visual={<DescribeSteers />}
      />
      <Error
        id="19-011"
        section={OBJECT}
        topic="object"
        phase="watchout"
        title={<><C>maxTokens</C> สั้นไปตัด JSON ขาด</>}
        symptom={<>แกะคำตอบไม่ครบ พังตอนอ่าน field</>}
        cause={<>โมเดลเขียน JSON ไม่จบก็ชนเพดาน token</>}
        fix={<>เผื่อ <C>maxTokens</C> ให้พอกับทุก field (บทนี้ใช้ 200)</>}
        visual={<CutJson />}
      />

      <Steps
        id="19-012"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/19-structured-output/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 19</C></>,
        ]}
      />
      <Output
        id="19-013"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="19-014"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนโค้ดครบแล้ว ข้อ 1 ผ่าน</>}
        snippet="run-solutions"
      />
      <Summary
        id="19-015"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>schema เป็นแม่พิมพ์ของคำตอบ</>,
          <>ผูก schema แล้ว <C>invoke</C> คืน object</>,
          <><C>.describe()</C> สั่งโมเดล · <C>maxTokens</C> สั้นไปตัด JSON</>,
          <>บท 20: stream ทีละคำ</>,
        ]}
      />
      <Sources
        id="19-016"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/models">LangChain: models, structured output</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/structured-output">LangChain: structured output</A>,
          <A href="https://console.groq.com/docs/structured-outputs">Groq: structured outputs</A>,
          <A href="https://zod.dev/metadata">zod: metadata (.describe)</A>,
        ]}
      />
    </Deck>
  );
}
