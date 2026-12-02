import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary } from '../components';
import { AgentGates, CallTrace, NameGate, Onion, ReturnGate, StateCards, Uses } from '../visuals/part-32';
import { listings, meta, outputs, topics } from './part-32.data';

const MIDDLEWARE = 'middleware';

export default function Part32() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="32-001"
        section="Opening"
        title={<>middleware ตัวแรก</>}
        body={<>agent เรียกโมเดลหลายรอบในคำขอเดียว · middleware ให้เราแทรกโค้ดที่จังหวะนั้นโดยไม่ต้องแก้ agent</>}
        visual={<AgentGates />}
      />
      <Objectives
        id="32-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>สร้าง middleware ด้วย <C>createMiddleware</C></>,
          <>บอกได้ว่า <C>beforeModel</C> ถูกเรียกเมื่อไร</>,
          <>อ่าน log สองบรรทัดของ <C>example()</C> ได้</>,
        ]}
      />

      <Explain
        id="32-003"
        section={MIDDLEWARE}
        topic="middleware"
        phase="know"
        title={<>middleware คือโค้ดที่แขวนไว้ที่ประตูของ agent</>}
        body={<>ส่ง middleware ให้ agent แล้วมันเรียก hook ที่ประตูเหล่านั้น · hook คือฟังก์ชันของเรา · เราไม่ต้องแก้โค้ด agent</>}
        visual={<AgentGates />}
      />
      <Example
        id="32-004"
        section={MIDDLEWARE}
        topic="middleware"
        phase="know"
        title={<>middleware ที่เล็กที่สุด</>}
        body={<>ประกาศครั้งเดียว ได้ log ทุกครั้งที่โมเดลถูกเรียก · โค้ด agent ไม่เปลี่ยน แค่เพิ่ม middleware เข้าไปหนึ่งบรรทัด</>}
        snippet="code"
        lines={[[32, 37]]}
        highlight={[[34, 34]]}
      />

      <Anatomy
        id="32-005"
        section={MIDDLEWARE}
        topic="middleware"
        phase="parts"
        title={<><C>createMiddleware</C> รับสองอย่างที่ต้องมี</>}
        pieces={[
          { text: 'createMiddleware', n: 1 },
          { text: '({ ' },
          { text: 'name', n: 2 },
          { text: ': ' },
          { text: '"TimingMiddleware"', n: 3 },
          { text: ', ' },
          { text: 'beforeModel', n: 4 },
        ]}
        items={[
          <>สร้าง middleware</>,
          <><C>name</C> — ชื่อของ middleware ตัวนี้</>,
          <><C>&quot;TimingMiddleware&quot;</C> ชื่อที่เราตั้งเอง</>,
          <><C>beforeModel</C> — hook ก่อนโมเดล</>,
        ]}
      />
      <Explain
        id="32-006"
        section={MIDDLEWARE}
        topic="middleware"
        phase="parts"
        title={<><C>beforeModel</C> ถูกเรียกก่อนโมเดลทุกครั้ง</>}
        body={<>ไม่ใช่ครั้งเดียวตอนเริ่ม — agent เรียกโมเดลหลายรอบในคำขอเดียว</>}
        visual={<AgentGates highlight="beforeModel" />}
      />
      <Explain
        id="32-007"
        section={MIDDLEWARE}
        topic="middleware"
        phase="parts"
        title={<>hook ได้ <C>state</C> ของบทสนทนามาด้วย</>}
        body={<><C>state.messages</C> คือข้อความทุกใบจนถึงตอนนั้น · log จึงพิมพ์จำนวนใบที่โมเดลกำลังจะอ่าน</>}
        visual={<StateCards />}
      />
      <Explain
        id="32-008"
        section={MIDDLEWARE}
        topic="middleware"
        phase="parts"
        title={<><C>middleware</C> เป็น array ใส่ได้หลายตัว</>}
        body={<>แต่ละตัวห่อการเรียกโมเดลไว้ชั้นหนึ่ง · ตัวแรกใน array อยู่ชั้นนอกสุด</>}
        visual={<Onion />}
      />

      <Explain
        id="32-009"
        section={MIDDLEWARE}
        topic="middleware"
        phase="example"
        title={<>คำขอเดียว โมเดลถูกเรียกสองครั้ง</>}
        body={<>ระหว่างนั้นมีคำขอเรียกเครื่องมือกับผลของมันเพิ่มเข้ามา 2 ใบ · hook จึงถูกเรียกสองครั้ง</>}
        visual={<CallTrace />}
      />
      <Example
        id="32-010"
        section={MIDDLEWARE}
        topic="middleware"
        phase="example"
        title={<><C>example()</C> ที่รันจริง</>}
        body={<>ส่ง <C>timingMiddleware</C> เข้า <C>middleware</C> ของ <C>createAgent</C> เท่านั้น ที่เหลือเหมือนบท 27</>}
        snippet="code"
        lines={[[40, 44]]}
        highlight={[[43, 43]]}
      />

      <Error
        id="32-011"
        section={MIDDLEWARE}
        topic="middleware"
        phase="watchout"
        title={<>ลืม <C>name</C> ให้ middleware</>}
        symptom={<>TypeScript ฟ้องว่าไม่มี <C>name</C></>}
        cause={<><C>name</C> เป็นฟิลด์บังคับ และใช้แยก middleware แต่ละตัว</>}
        fix={<>ใส่ <C>name</C> ทุกตัว ห้ามซ้ำ</>}
        visual={<NameGate />}
      />
      <Error
        id="32-012"
        section={MIDDLEWARE}
        topic="middleware"
        phase="watchout"
        title={<>hook ที่เปลี่ยน <C>state</C> ต้องคืนค่าใหม่</>}
        symptom={<>hook ถูกเรียก แต่ค่าใน <C>state</C> ไม่ขยับ</>}
        cause={<>ระบบรวมเฉพาะค่าที่ hook คืน</>}
        fix={<>คืน <C>{'{ ช่อง: ค่าใหม่ }'}</C> · hook ที่แค่ log ไม่ต้องคืน</>}
        visual={<ReturnGate />}
      />

      <Steps
        id="32-013"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/32-first-middleware/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 32</C></>,
        ]}
      />
      <Output
        id="32-014"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="32-015"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ข้อ 1 ผ่าน</>}
        snippet="run-solutions"
      />
      <Explain
        id="32-016"
        section="Closing"
        title={<>middleware ใช้ทำอะไรได้อีก</>}
        body={<>ทุกงานในภาพนี้คือ middleware ตัวหนึ่ง · บท 33 กับ 34 มีตัวสำเร็จรูปของ LangChain ให้ใช้</>}
        visual={<Uses />}
      />
      <Summary
        id="32-017"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>createMiddleware</C> รับ <C>name</C> กับ hook</>,
          <><C>beforeModel</C> ถูกเรียกก่อนโมเดลทุกครั้ง</>,
          <>ใส่ใน <C>middleware</C> ของ <C>createAgent</C> — บท 33 ย่อประวัติ</>,
        ]}
      />
      <Sources
        id="32-018"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/overview">LangChain docs: middleware overview</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/custom">LangChain docs: custom middleware</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/built-in">LangChain docs: built-in middleware</A>,
          <A href="https://reference.langchain.com/javascript/interfaces/langchain.index.AgentMiddleware.html">reference: AgentMiddleware</A>,
        ]}
      />
    </Deck>
  );
}
