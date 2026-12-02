import { A, Anatomy, C, Compare, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary } from '../components';
import { IdFromConfig, ThreeToOne, TwoSlots } from '../visuals/part-23';
import { listings, meta, outputs, topics } from './part-23.data';

const PICK = 'เลือกโมเดลจากชื่อ';

export default function Part23() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="23-001"
        section="Opening"
        title={<>เลือกโมเดลจากชื่อ</>}
        body={<>บท 21 สลับค่ายด้วยการ <C>import</C> คลาสใหม่ · บทนี้สลับค่ายด้วยการเปลี่ยนข้อความสั้นๆ หนึ่งบรรทัด</>}
        visual={<ThreeToOne />}
      />
      <Objectives
        id="23-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>สร้างโมเดลจากชื่อ <C>&quot;ค่าย:ชื่อโมเดล&quot;</C> ได้</>,
          <>แยกได้ว่าส่วนไหนคือค่าย ส่วนไหนคือชื่อโมเดล</>,
          <>รู้ว่าอะไรทำให้เกิด error: แพ็กเกจ หรือชื่อค่าย</>,
        ]}
      />

      <Explain
        id="23-003"
        section={PICK}
        topic="pick"
        phase="know"
        title={<>ค่ายย้ายจาก <C>import</C> ไปอยู่ในชื่อ</>}
        body={<>ที่ผ่านมาเราเลือกค่ายด้วยการ import คลาสของมัน · ตอนนี้ชื่อค่ายเป็นข้อความที่ส่งเข้าไป</>}
        visual={<ThreeToOne highlight="function" />}
      />
      <Anatomy
        id="23-004"
        section={PICK}
        topic="pick"
        phase="know"
        title={<>หนึ่งบรรทัด สองอย่างในข้อความ</>}
        body={<><C>initChatModel</C> มาจากแพ็กเกจ <C>langchain</C> เอง</>}
        pieces={[
          { text: 'const model = await ' },
          { text: 'initChatModel' },
          { text: '(' },
          { text: '"groq', n: 1 },
          { text: ':' },
          { text: 'qwen/qwen3.8-27b"', n: 2 },
          { text: ', ' },
          { text: '{ maxTokens: 100 }', n: 3 },
          { text: ');' },
        ]}
        items={[
          <>ค่าย — เลือกแพ็กเกจกับคลาส</>,
          <>ชื่อโมเดลของค่ายนั้น</>,
          <>ตัวเลือกเดิม — อยู่นอกข้อความ</>,
        ]}
      />

      <Explain
        id="23-005"
        section={PICK}
        topic="pick"
        phase="parts"
        title={<>คำหน้าโคลอนเลือกแพ็กเกจกับคลาส</>}
        body={<><C>groq</C> → <C>@langchain/groq</C> → <C>ChatGroq</C> · ไลบรารี import แพ็กเกจของค่ายให้ตอนเรียก</>}
        visual={<TwoSlots highlight="provider" />}
      />
      <Explain
        id="23-006"
        section={PICK}
        topic="pick"
        phase="parts"
        title={<>คำหลังโคลอนคือชื่อโมเดลของค่ายนั้น</>}
        body={<>ส่งต่อเป็น <C>model</C> ให้คลาสนั้นตรงๆ ไม่แปล ไม่เปลี่ยน — ชื่อรุ่นใหม่จึงใช้ได้ทันที</>}
        visual={<TwoSlots highlight="model" />}
      />
      <Compare
        id="23-007"
        section={PICK}
        topic="pick"
        phase="parts"
        title={<>ตัวเลือกยังเป็นของค่าย</>}
        left={<><C>ChatGroq</C> รับ <C>baseUrl</C></>}
        right={<><C>ChatOpenAI</C> รับ <C>configuration</C></>}
        takeaway={<>ส่งตัวเลือกที่สองเข้าคลาสของค่ายตรงๆ — ไม่มีการแปลชื่อช่อง</>}
        visual={<ThreeToOne highlight="cards" />}
      />

      <Example
        id="23-008"
        section={PICK}
        topic="pick"
        phase="example"
        title={<><C>example()</C> ที่รันจริง</>}
        body={<><C>initChatModel</C> เป็น async จึงต้อง <C>await</C> ก่อนใช้ <C>.invoke</C></>}
        snippet="example"
        lines={[[16, 19]]}
      />
      <Explain
        id="23-009"
        section={PICK}
        topic="pick"
        phase="example"
        title={<>ชื่อเป็นแค่ข้อความ เก็บที่ไหนก็ได้</>}
        body={<>เก็บใน <C>.env</C> แล้วอ่านด้วย <C>process.env</C> แบบบท 01 · เปลี่ยนค่าย = แก้บรรทัดนั้น ไม่ต้องแตะโค้ด</>}
        visual={<IdFromConfig />}
      />

      <Error
        id="23-010"
        section={PICK}
        topic="pick"
        phase="watchout"
        title={<>ยังไม่ได้ติดตั้งแพ็กเกจของค่าย</>}
        symptom={<>error ทันที ยังไม่ทันเรียกโมเดล</>}
        cause={<>คลาสของค่ายอยู่ในแพ็กเกจของค่าย ไม่ใช่ใน <C>langchain</C></>}
        fix={<><C>pnpm add @langchain/anthropic</C></>}
        visual={<ThreeToOne missing />}
      />
      <Error
        id="23-011"
        section={PICK}
        topic="pick"
        phase="watchout"
        title={<>คำนำหน้าไม่ใช่ชื่อค่ายที่รองรับ</>}
        symptom={<>error ว่าเดาค่ายไม่ได้</>}
        cause={<>ทั้งชื่อถูกอ่านเป็นชื่อโมเดล แล้วเดาค่ายจากคำขึ้นต้น</>}
        fix={<>ใช้ชื่อค่ายที่รองรับ เช่น <C>groq</C> หรือ <C>openai</C></>}
        visual={<TwoSlots wrong />}
      />

      <Steps
        id="23-012"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/23-init-chat-model/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 23</C></>,
        ]}
      />
      <Output
        id="23-013"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="23-014"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนเสร็จแล้ว ข้อ 1 ผ่าน</>}
        snippet="run-solutions"
      />
      <Summary
        id="23-015"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>initChatModel(&quot;ค่าย:ชื่อโมเดล&quot;)</C> สร้างโมเดลของค่ายนั้นให้</>,
          <>เปลี่ยนค่าย = เปลี่ยนข้อความ ไม่ต้อง import คลาสใหม่</>,
          <>บท 24 ต่อไป: ให้โมเดลเรียกเครื่องมือ</>,
        ]}
      />
      <Sources
        id="23-016"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/models">LangChain: Models (initChatModel)</A>,
          <A href="https://reference.langchain.com/javascript/langchain/chat_models/universal/initChatModel">LangChain reference: initChatModel</A>,
          <A href="https://docs.langchain.com/oss/javascript/integrations/chat/groq">LangChain: ChatGroq</A>,
          <A href="https://docs.langchain.com/oss/javascript/integrations/chat/openai">LangChain: ChatOpenAI</A>,
        ]}
      />
    </Deck>
  );
}
