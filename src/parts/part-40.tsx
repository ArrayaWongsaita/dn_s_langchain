import { A, Anatomy, Bars, C, Cover, Deck, Error, Example, Explain, Focus, Output, Sources, Steps, Summary } from '../components';
import { BreakLadder, CharVsToken, ChunkSizeTrade, EmbedLimit, SongCutIntoCards, ThaiCut, TwoReturns } from '../visuals/part-40';
import { listings, meta, outputs, topics } from './part-40.data';

const SPLIT = 'ตัดข้อความยาวเป็นชิ้น';

export default function Part40() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="40-001"
        section="Opening"
        title={<>ตัดเอกสารเป็นชิ้น</>}
        body={<>จบบทนี้คุณตัดคู่มือยาวหนึ่งหน้าเป็นชิ้นที่พอดีกับโมเดลได้ และรู้ว่าชิ้นใหญ่หรือเล็กเกินไปเสียอะไร</>}
        visual={<SongCutIntoCards />}
      />
      <Focus
        id="40-002"
        section="Opening"
        title={<>ทำไมต้องตัด</>}
        body={<><C>embedding</C> ฝังได้ทีละชิ้น และ <C>prompt</C> ก็ใส่ได้จำกัด · เอกสารทั้งหน้าจึงส่งไปทั้งก้อนไม่ได้</>}
        visual={<SongCutIntoCards highlight="strip" />}
      />

      <Explain
        id="40-003"
        section={SPLIT}
        topic="split"
        phase="know"
        title={<>ข้อความยาวกลายเป็นชิ้นการ์ด</>}
        body={<>ชื่อของมันคือ <C>RecursiveCharacterTextSplitter</C> · รับข้อความยาว คืน array ของชิ้น</>}
        visual={<SongCutIntoCards highlight="cards" />}
      />
      <Explain
        id="40-004"
        section={SPLIT}
        topic="split"
        phase="know"
        title={<>ตัดที่รอยต่อที่ดีที่สุดก่อน</>}
        body={<>ลองเรียงตามลำดับ ย่อหน้า → บรรทัด → ช่องว่าง → ตัวอักษร · ขั้นแรกที่ทำให้ชิ้นพอดีคือขั้นที่ใช้</>}
        visual={<BreakLadder />}
      />
      <Explain
        id="40-005"
        section={SPLIT}
        topic="split"
        phase="know"
        title={<>ชิ้นใหญ่ไปกับเล็กไปเสียคนละอย่าง</>}
        body={<>ใหญ่ไป: เวกเตอร์กว้างจนจับคู่ยากและจ่าย token มาก · เล็กไป: ไม่มีบริบทให้โมเดลตอบ</>}
        visual={<ChunkSizeTrade />}
      />
      <Explain
        id="40-006"
        section={SPLIT}
        topic="split"
        phase="know"
        title={<>ภาษาไทยไม่มีช่องว่างระหว่างคำ</>}
        body={<>ข้อความไทยจึงมีแต่ช่องว่างระหว่างวลี · ถ้าไม่มีรอยตัดเลย ตัวตัดลงไปตัดที่ตัวอักษร กลางคำได้</>}
        visual={<ThaiCut />}
      />

      <Anatomy
        id="40-007"
        section={SPLIT}
        topic="split"
        phase="parts"
        title={<><C>chunkSize</C> คือความยาวสูงสุดของหนึ่งชิ้น</>}
        pieces={[
          { text: 'new ' },
          { text: 'Recursive', n: 1 },
          { text: 'Character' },
          { text: 'Text' },
          { text: 'Splitter' },
          { text: '({ chunkSize: 200 })', n: 2 },
        ]}
        items={[<>คลาสตัวตัดที่ไล่รอยต่อให้ (recursive)</>, <>ออบเจกต์ที่ตั้งค่า: ชิ้นละ 200 ตัวอักษร</>]}
      />
      <Explain
        id="40-008"
        section={SPLIT}
        topic="split"
        phase="parts"
        title={<><C>splitText</C> คืน array ของ string</>}
        body={<>ตัวตัดทำงาน async · <C>await</C> แล้วได้ <C>string[]</C> — ข้อความล้วน ยังไม่มี metadata</>}
        visual={<TwoReturns highlight="text" />}
      />
      <Explain
        id="40-009"
        section={SPLIT}
        topic="split"
        phase="parts"
        title={<><C>splitDocuments</C> คืน Document</>}
        body={<>เอกสารจากบท 39 เป็น <C>Document</C> อยู่แล้ว · ใช้ตัวนี้แล้ว metadata ไปกับทุกชิ้น</>}
        visual={<TwoReturns highlight="docs" />}
      />

      <Example
        id="40-010"
        section={SPLIT}
        topic="split"
        phase="example"
        title={<>ของจริง: 619 ตัวอักษร → 4 ชิ้น</>}
        body={<>ตั้ง <C>chunkSize: 200</C> แล้วพิมพ์จำนวนชิ้นกับความยาวของแต่ละชิ้น · ค่า <C>chunkOverlap</C> เป็นเรื่องของบท 41</>}
        snippet="example"
        lines={[[26, 28]]}
        highlight={[[27, 27]]}
      />
      <Explain
        id="40-011"
        section={SPLIT}
        topic="split"
        phase="example"
        title={<>ชิ้นสุดท้ายสั้นกว่าชิ้นอื่น</>}
        body={<>ทุกชิ้นไม่เกิน 200 · ชิ้นที่ 4 เหลือ 55 เพราะเป็นเศษที่เหลือ ไม่ได้เติมให้เต็ม</>}
        visual={
          <Bars
            max={200}
            bars={[
              { label: 'ชิ้น 1', value: 187 },
              { label: 'ชิ้น 2', value: 193 },
              { label: 'ชิ้น 3', value: 181 },
              { label: 'ชิ้น 4', value: 55 },
            ]}
          />
        }
      />

      <Error
        id="40-012"
        section={SPLIT}
        topic="split"
        phase="watchout"
        title={<><C>chunkSize</C> นับเป็นตัวอักษร ไม่ใช่ token</>}
        symptom={<>คาดว่า 200 จะเท่ากับ 200 token</>}
        cause={<>ตัวตัดวัดด้วย <C>text.length</C> · token เป็นหน่วยของโมเดล</>}
        fix={<>ตั้งชิ้นจากตัวอักษร แล้วเผื่อ token ไว้</>}
        visual={<CharVsToken />}
      />
      <Error
        id="40-013"
        section={SPLIT}
        topic="split"
        phase="watchout"
        title={<>ชิ้นยาวเกินลิมิตของโมเดล embedding</>}
        symptom={<>ส่งชิ้นไป embed ไม่ผ่าน</>}
        cause={<><C>gemini-embedding-001</C> รับไม่เกิน 2,048 token ต่อครั้ง</>}
        fix={<>ตั้ง <C>chunkSize</C> ให้พอดี เช่น 200 ในบทนี้</>}
        visual={<EmbedLimit />}
      />

      <Steps
        id="40-014"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/40-split-text/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 40</C></>,
        ]}
      />
      <Output
        id="40-015"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="40-016"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="40-017"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>เอกสารยาวถูกตัดเป็นชิ้นก่อนส่งให้โมเดล</>,
          <><C>chunkSize</C> เป็นตัวอักษร และเป็นเพดานของแต่ละชิ้น</>,
          <>บท 41: ชิ้นที่ซ้อนกัน แก้ความหมายขาดตรงรอยตัด</>,
        ]}
        visual={<SongCutIntoCards />}
      />
      <Sources
        id="40-018"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/integrations/splitters/recursive_text_splitter">LangChain: Splitting recursively</A>,
          <A href="https://docs.langchain.com/oss/python/langchain/chunking">LangChain: Chunking</A>,
          <A href="https://ai.google.dev/gemini-api/docs/models/gemini-embedding-001">Google: Gemini Embedding</A>,
          <>playground: <C>@langchain/textsplitters</C> <C>dist/text_splitter.js</C></>,
        ]}
      />
    </Deck>
  );
}
