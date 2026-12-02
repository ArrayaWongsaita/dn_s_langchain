import { A, Anatomy, B, C, Compare, Cover, Deck, Error, Example, Explain, Focus, Output, P, Sources, Steps, Summary } from '../components';
import { Answers, Dial, FalsyZero, NextWord } from '../visuals/part-11';
import { listings, meta, outputs, topics } from './part-11.data';

const TEMP = 'ค่าความสุ่ม';

export default function Part11() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="11-001"
        section="Opening"
        title={<>ความสุ่มของคำตอบ</>}
        body={<>คำถามเดิม ถามสี่ครั้ง ที่ <C>temperature</C> ต่างกัน · คำตอบไม่เหมือนกัน — บทนี้คือปุ่มที่อยู่เบื้องหลัง</>}
        visual={<Answers />}
      />
      <Focus
        id="11-002"
        section="Opening"
        title={<>ทำไมคำถามเดิมได้คำตอบไม่เหมือนเดิม</>}
        body={<>โมเดลไม่ได้เลือกคำที่มั่นใจที่สุดเสมอ · มัน<B>สุ่ม</B>คำถัดไปตามโอกาสของแต่ละคำ</>}
        visual={<NextWord />}
      />

      <Explain
        id="11-003"
        section={TEMP}
        topic="temperature"
        phase="know"
        title={<><C>temperature</C> คือปุ่มความสุ่ม</>}
        body={<>เราตั้งค่านี้ตอนสร้างโมเดล · 0 = แทบเดิมทุกครั้ง ยิ่งสูงยิ่งหลากหลาย</>}
        visual={<Dial at={0.5} ends />}
      />
      <Example
        id="11-004"
        section={TEMP}
        topic="temperature"
        phase="know"
        title={<>ที่ 0 ถามซ้ำ ได้ชื่อเดิม</>}
        body={<><C>steady</C> คือโมเดลที่สร้างด้วย <C>temperature</C> 0 · ถามคำถามเดิมสองครั้ง</>}
        snippet="steady"
        lines={[[21, 24]]}
      />
      <Anatomy
        id="11-005"
        section={TEMP}
        topic="temperature"
        phase="parts"
        title={<>ค่าอยู่ใน object ตอนสร้างโมเดล</>}
        pieces={[
          { text: 'new ' },
          { text: 'ChatGroq', n: 1 },
          { text: '({ ' },
          { text: 'model:', n: 2 },
          { text: ' ' },
          { text: '"qwen/qwen3.8-27b",' },
          { text: ' ' },
          { text: 'maxTokens:', n: 3 },
          { text: ' 20,' },
          { text: ' ' },
          { text: 'temperature:', n: 4 },
          { text: ' 0 })' },
        ]}
        items={[
          <>คลาสที่ห่อ API ของ Groq</>,
          <>ชื่อช่องที่บอกว่าจะใช้รุ่นไหน</>,
          <>เพดานความยาวคำตอบ (บท 13)</>,
          <>ค่าความสุ่มของโมเดลตัวนี้</>,
        ]}
      />
      <Explain
        id="11-006"
        section={TEMP}
        topic="temperature"
        phase="parts"
        title={<>ไม่ระบุค่า LangChain ใส่ 0.7 ให้</>}
        body={<>Groq รับ 0 ถึง 2 · 0 เดิมสุด 2 สุ่มแรงสุด</>}
        visual={<Dial at={0.7} ends note="ค่าเริ่มต้น" />}
      />
      <Explain
        id="11-007"
        section={TEMP}
        topic="temperature"
        phase="example"
        title={<>คำถามเดิม สองอุณหภูมิ สี่คำตอบ</>}
        body={<>แถวบน: 0 ได้ชื่อเดิมทั้งสองครั้ง · แถวล่าง: 1 ได้คนละชื่อ (ผลจากรันจริง)</>}
        visual={<Answers highlight="1" />}
      />
      <Example
        id="11-008"
        section={TEMP}
        topic="temperature"
        phase="example"
        title={<>ที่ 1 ได้คนละชื่อ</>}
        body={<><C>varied</C> คือโมเดลที่สร้างด้วย <C>temperature</C> 1 · โค้ดเหมือนกันทุกบรรทัด ต่างแค่ค่า</>}
        snippet="varied"
        lines={[[27, 30]]}
      />
      <Compare
        id="11-009"
        section={TEMP}
        topic="temperature"
        phase="example"
        title={<>งานแบบไหนใช้ค่าไหน</>}
        left={<><P>ดึงข้อมูล · จัดหมวด · แปล</P><P>ต้องได้คำตอบเดิม → 0</P></>}
        right={<><P>ตั้งชื่อ · ระดมความคิด</P><P>อยากได้หลายแบบ → ค่าสูงขึ้น</P></>}
        takeaway={<>งานที่ต้องแน่นอน เริ่มที่ 0</>}
      />
      <Error
        id="11-010"
        section={TEMP}
        topic="temperature"
        phase="watchout"
        title={<><C>temperature || 0.7</C> กลืนค่า 0</>}
        symptom={<>ตั้ง 0 แล้ว แต่ยังหลากหลาย</>}
        cause={<>0 เป็นค่าที่ JS ถือว่าเท็จ (falsy) · <C>||</C> จึงเลือกค่าขวา</>}
        fix={<>ส่ง <C>temperature</C> ตรงๆ ไม่ต้องมี <C>||</C></>}
        visual={<FalsyZero />}
      />
      <Error
        id="11-011"
        section={TEMP}
        topic="temperature"
        phase="watchout"
        title={<>0 ไม่ได้แปลว่าเหมือนเดิมเป๊ะ</>}
        symptom={<>ตั้ง 0 แล้ว ยังเจอคำตอบต่างกันได้</>}
        cause={<>0 ทำให้คำที่โอกาสสูงสุดถูกเลือกเกือบทุกครั้ง</>}
        fix={<>เขียนเทสต์แบบตรวจรูปแบบ ไม่ใช่เทียบถ้อยคำ</>}
        visual={<Dial at={0} ends caution="ไม่แน่เสมอ" />}
      />

      <Steps
        id="11-012"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/11-temperature/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 11</C></>,
        ]}
      />
      <Output
        id="11-013"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="11-014"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนเหมือนกันแล้ว ตัวตรวจขึ้นว่าข้อ 1 ผ่าน</>}
        snippet="run-solutions"
      />
      <Summary
        id="11-015"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>temperature</C> = ปุ่มความสุ่ม ตั้งตอนสร้างโมเดล</>,
          <>0 ใกล้เดิมสุด · สูงขึ้นหลากหลายขึ้น · ไม่ระบุได้ 0.7</>,
          <>0 ไม่ได้แปลว่าเหมือนเดิมเป๊ะ (บท 12 ต่อด้วย token)</>,
        ]}
      />
      <Sources
        id="11-016"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://console.groq.com/docs/api-reference">Groq: API reference</A>,
          <A href="https://console.groq.com/docs/text-chat">Groq: text generation</A>,
          <A href="https://docs.langchain.com/oss/javascript/integrations/chat/groq">LangChain: Groq chat</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Glossary/Falsy">MDN: Falsy</A>,
          <A href="https://www.vincentschmalbach.com/does-temperature-0-guarantee-deterministic-llm-outputs/">temperature 0 กับ determinism</A>,
        ]}
      />
    </Deck>
  );
}
