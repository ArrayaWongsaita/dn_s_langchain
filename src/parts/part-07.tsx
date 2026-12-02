import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Output, Sources, Steps, Summary } from '../components';
import { AdapterCall, HandWritten, KeyFlow, LangChainWhat, MessageShape, ModelName, Packages } from '../visuals/part-07';
import { listings, meta, outputs, topics } from './part-07.data';

const CALL = 'ChatGroq กับ invoke';

export default function Part07() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="7-001"
        section="Opening"
        title={<>เรียกโมเดลครั้งแรกด้วย LangChain</>}
        body={<>บท 01–06 เราเขียน HTTP request เองทั้งก้อน · บทนี้ให้ไลบรารีเขียนให้</>}
        visual={<AdapterCall />}
      />
      <Explain
        id="7-002"
        section="Opening"
        title={<>LangChain คือไลบรารีที่ห่อ API ของโมเดล</>}
        body={<>ไลบรารี TypeScript · โค้ดชุดเดียวใช้ได้หลายค่าย · บทต่อๆ ไปต่อ prompt, chain, tool, agent จากมัน</>}
        visual={<LangChainWhat />}
      />
      <Explain
        id="7-003"
        section="Opening"
        title={<>สี่อย่างที่เราเขียนเอง</>}
        body={<>บท 01–03 เราเขียน URL, header, body เอง แล้วอ่าน <C>choices[0]</C> เอง · ตอนนี้เหลือบรรทัดเดียว</>}
        visual={<HandWritten />}
      />

      <Explain
        id="7-004"
        section={CALL}
        topic="invoke"
        phase="know"
        title={<>คำถามหนึ่งข้อเดินผ่าน ChatGroq</>}
        body={<><C>ChatGroq</C> เป็น adapter: รับคำถาม ประกอบ HTTP request ให้ แล้วแปลง JSON ขากลับเป็น object</>}
        visual={<AdapterCall highlight="adapter" />}
      />
      <Explain
        id="7-005"
        section={CALL}
        topic="invoke"
        phase="know"
        title={<>สี่อย่างที่ ChatGroq ทำแทนเรา</>}
        body={<>URL, Authorization header, body และการอ่าน <C>choices[0]</C> — อยู่ในกล่องเดียว ไม่ต้องเขียนเอง</>}
        visual={<AdapterCall highlight="rows" />}
      />
      <Explain
        id="7-006"
        section={CALL}
        topic="invoke"
        phase="parts"
        title={<>แต่ละค่ายมีแพ็กเกจของตัวเอง</>}
        body={<><C>langchain</C> คือเฟรมเวิร์ก · <C>@langchain/core</C> ให้ type กลาง · <C>@langchain/groq</C> คือ adapter · ค่ายอื่นมีของตัวเอง</>}
        visual={<Packages />}
      />
      <Anatomy
        id="7-007"
        section={CALL}
        topic="invoke"
        phase="parts"
        title={<><C>new ChatGroq(...)</C> รับ object หนึ่งตัว</>}
        pieces={[
          { text: '{ ', n: 1 },
          { text: 'model', n: 2 },
          { text: ': ' },
          { text: '"qwen/qwen3.8-27b"', n: 3 },
          { text: ', ' },
          { text: 'maxTokens', n: 4 },
          { text: ': 100 }' },
        ]}
        items={[
          <>object ที่ส่งเข้าไป (options)</>,
          <>ชื่อช่องที่บอกว่าจะใช้รุ่นไหน</>,
          <>id ของรุ่น ต้องตรงเป๊ะ</>,
          <>เพดานความยาวคำตอบ</>,
        ]}
      />
      <Anatomy
        id="7-008"
        section={CALL}
        topic="invoke"
        phase="parts"
        title={<><C>invoke</C> คือการยิงคำขอจริง</>}
        pieces={[
          { text: 'const response = ', n: 1 },
          { text: 'await ', n: 2 },
          { text: 'model', n: 3 },
          { text: '.invoke(', n: 4 },
          { text: '"ทักทายสั้นๆ 1 ประโยค"', n: 5 },
          { text: ');' },
        ]}
        items={[
          <>เก็บผลทั้งก้อนไว้ในตัวแปร</>,
          <><C>invoke</C> เป็น async ต้อง <C>await</C></>,
          <>adapter ที่สร้างไว้</>,
          <>ยิงคำขอจริงไปที่ Groq</>,
          <>คำถามของเรา</>,
        ]}
      />
      <Explain
        id="7-009"
        section={CALL}
        topic="invoke"
        phase="parts"
        title={<>ผลที่ได้เป็น object ไม่ใช่ string</>}
        body={<><C>invoke</C> คืน <C>AIMessage</C> ก้อนหนึ่ง · ข้างในมีอะไร บท 08 จะเปิดให้ดู</>}
        visual={<MessageShape />}
      />
      <Example
        id="7-010"
        section={CALL}
        topic="invoke"
        phase="example"
        title={<>ตัวอย่างที่ให้มา กับผลจริง</>}
        body={<>สองบรรทัดนี้แทนคำขอทั้งก้อน · ผลที่ได้คือ <C>AIMessage</C> (ตัดมาแค่หัว)</>}
        snippet="example"
        lines={[[16, 20]]}
        highlight={[[17, 17]]}
      />
      <Error
        id="7-011"
        section={CALL}
        topic="invoke"
        phase="watchout"
        title={<>key มาจาก env เอง ไม่ต้องเขียนในโค้ด</>}
        symptom={<>ขึ้น <C>Groq API key not found</C></>}
        cause={<>ไม่มีตัวแปร <C>GROQ_API_KEY</C> ตอนรัน</>}
        fix={<>ใส่ <C>GROQ_API_KEY</C> ใน <C>.env</C> — ChatGroq อ่านให้เอง</>}
        visual={<KeyFlow />}
      />
      <Error
        id="7-012"
        section={CALL}
        topic="invoke"
        phase="watchout"
        title={<>ชื่อช่องคือ <C>model</C> และ id ต้องเป๊ะ</>}
        symptom={<>Groq ตอบว่าไม่รู้จักโมเดลนี้</>}
        cause={<>พิมพ์ชื่อรุ่นผิด หรือใส่ชื่อช่องอื่น</>}
        fix={<>คัดลอก id <C>qwen/qwen3.8-27b</C> มาตรงๆ</>}
        visual={<ModelName />}
      />

      <Steps
        id="7-013"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/07-first-invoke/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 07</C></>,
        ]}
      />
      <Output
        id="7-014"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="7-015"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนเหมือนกันแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="7-016"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>ChatGroq</C> แทน HTTP request ที่เราเคยเขียนเอง</>,
          <><C>invoke</C> ยิงคำขอจริง แล้วคืน <C>AIMessage</C> เป็น object</>,
          <>key มาจาก <C>GROQ_API_KEY</C> (บท 08 เปิด <C>AIMessage</C>)</>,
        ]}
      />
      <Sources
        id="7-017"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/integrations/chat/groq">LangChain: Groq chat integration</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/overview">LangChain: overview</A>,
          <A href="https://github.com/langchain-ai/langchainjs">langchain (README ของแพ็กเกจ)</A>,
          <A href="https://console.groq.com/docs/api-reference">Groq: API reference</A>,
        ]}
      />
    </Deck>
  );
}
