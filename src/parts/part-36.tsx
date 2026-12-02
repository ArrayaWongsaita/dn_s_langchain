import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Focus, Output, Sources, Steps, Summary } from '../components';
import { ChatVsEmbedding, DimensionLock, MeaningMap, OtherModels, TextToNumbers, VectorBars } from '../visuals/part-36';
import { listings, meta, outputs, topics } from './part-36.data';

const EMBED = 'เวกเตอร์ของความหมาย';

export default function Part36() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="36-001"
        section="Opening"
        title={<>ข้อความเป็นตัวเลข</>}
        body={<>จบบทนี้คุณจะแปลงประโยคไทยเป็นตัวเลข 768 ตัวได้ และรู้ว่าตัวเลขชุดนั้นแทนความหมายของมัน</>}
        visual={<TextToNumbers />}
      />
      <Focus
        id="36-002"
        section="Opening"
        title={<>ทำไมต้องแปลงเป็นตัวเลข</>}
        body={<>ถ้าข้อความเป็นแค่ตัวอักษร โปรแกรมเทียบได้แค่ว่าเหมือนกันไหม · ไม่รู้ว่า "แมว" อยู่ใกล้ "หมา"</>}
        visual={<MeaningMap />}
      />

      <Explain
        id="36-003"
        section={EMBED}
        topic="embed"
        phase="know"
        title={<>ประโยคหนึ่งกลายเป็นเลข 768 ตัว</>}
        body={<>โมเดล embedding อ่าน "แมวนั่งบนโซฟา" แล้วตอบเป็นรายการตัวเลข 768 ตัว ไม่ใช่ข้อความ · เรียกชุดตัวเลขนี้ว่าเวกเตอร์</>}
        visual={<TextToNumbers highlight="numbers" />}
      />
      <Explain
        id="36-004"
        section={EMBED}
        topic="embed"
        phase="know"
        title={<>ความหมายใกล้กัน ได้เลขที่ใกล้กัน</>}
        body={<>ประโยคที่พูดเรื่องเดียวกันได้ตัวเลขที่อยู่ใกล้กัน · ของจริงมี 768 มิติ ภาพนี้ย่อให้เหลือ 2 มิติ</>}
        visual={<MeaningMap highlight="pair" />}
      />

      <Explain
        id="36-005"
        section={EMBED}
        topic="embed"
        phase="parts"
        title={<>งานของ embedding คนละอย่างกับงานของแชท</>}
        body={<>บท 07–35 คุยกับโมเดลแชท · บทนี้ใช้ <C>GoogleGenerativeAIEmbeddings</C> ซึ่งตอบเป็นตัวเลข</>}
        visual={<ChatVsEmbedding highlight="embed" />}
      />
      <Explain
        id="36-006"
        section={EMBED}
        topic="embed"
        phase="parts"
        title={<><C>outputDimensionality</C>: ขอเวกเตอร์กี่ตัว</>}
        body={<><C>768</C> คือจำนวนตัวเลขที่ขอ · ถ้าไม่ตั้งค่า โมเดลนี้ให้ 3072 ตัว · Google แนะนำ 768, 1536 หรือ 3072</>}
        visual={<TextToNumbers highlight="length" />}
      />
      <Anatomy
        id="36-007"
        section={EMBED}
        topic="embed"
        phase="parts"
        title={<><C>embedQuery</C>: ข้อความหนึ่ง → เวกเตอร์หนึ่ง</>}
        pieces={[
          { text: 'const vector = ', n: 1 },
          { text: 'await ', n: 2 },
          { text: 'makeEmbeddings()', n: 3 },
          { text: '.embedQuery(', n: 4 },
          { text: '"แมวนั่งบนโซฟา"', n: 5 },
          { text: ');' },
        ]}
        items={[
          <>เก็บเวกเตอร์ไว้ในตัวแปร</>,
          <>ต้องรอคำตอบ (async)</>,
          <>ตัวสร้าง embeddings ที่ให้มาแล้ว</>,
          <>แปลงข้อความหนึ่งข้อความ</>,
          <>ประโยคที่อยากแปลง</>,
        ]}
      />

      <Example
        id="36-008"
        section={EMBED}
        topic="embed"
        phase="example"
        title={<>ผลจริงจาก example()</>}
        body={<>ตัวอย่างพิมพ์ความยาวเวกเตอร์กับเลขห้าตัวแรก · รันด้วย <C>pnpm lesson 36</C></>}
        snippet="example"
        lines={[[23, 27]]}
      />
      <Explain
        id="36-009"
        section={EMBED}
        topic="embed"
        phase="example"
        title={<>ตัวเลขชุดนั้นหน้าตาเป็นแบบนี้</>}
        body={<>เลขแต่ละตัวเป็นทศนิยมเล็กๆ ติดลบได้ · ทั้งเวกเตอร์มีแบบนี้ 768 ตัว</>}
        visual={<VectorBars highlight="first" />}
      />

      <Error
        id="36-010"
        section={EMBED}
        topic="embed"
        phase="watchout"
        title={<>เทียบเวกเตอร์ของคนละโมเดล</>}
        symptom={<>ตัวเลขดูใกล้กัน แต่ความหมายไม่เกี่ยวกัน</>}
        cause={<>แต่ละโมเดลมีพื้นที่ของตัวเอง คนละแกนกัน</>}
        fix={<>ใช้โมเดลเดียวกันทั้งตอนสร้างและตอนค้น</>}
        visual={<OtherModels />}
      />
      <Error
        id="36-011"
        section={EMBED}
        topic="embed"
        phase="watchout"
        title={<>จำนวนมิติไม่ตรงกับคอลัมน์</>}
        symptom={<>บันทึกเวกเตอร์ลงตารางไม่ผ่าน</>}
        cause={<>ตั้ง <C>768</C> ไว้ แต่คอลัมน์เก็บ <C>1536</C> (หรือกลับกัน)</>}
        fix={<>ตรึงที่ <C>768</C> แล้วสร้างคอลัมน์ให้ตรงกัน</>}
        visual={<DimensionLock />}
      />

      <Steps
        id="36-012"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/36-embed-text/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 36</C></>,
        ]}
      />
      <Output
        id="36-013"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="36-014"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="36-015"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>ข้อความ → embedding → เวกเตอร์ 768 ตัวที่แทนความหมาย</>,
          <><C>embedQuery</C> = หนึ่งข้อความ · <C>outputDimensionality</C> = กี่ตัว</>,
          <>บท 37: วัดว่าสองเวกเตอร์ใกล้กันแค่ไหน</>,
        ]}
        visual={<TextToNumbers />}
      />
      <Sources
        id="36-016"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://ai.google.dev/gemini-api/docs/embeddings">Gemini API: Embeddings</A>,
          <A href="https://ai.google.dev/gemini-api/docs/pricing">Gemini API: pricing</A>,
          <A href="https://ai.google.dev/gemini-api/docs/rate-limits">Gemini API: rate limits</A>,
          <>playground: <C>@langchain/google-genai</C> <C>dist/embeddings.d.ts</C></>,
        ]}
      />
    </Deck>
  );
}
