import { A, Anatomy, C, Code, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary } from '../components';
import { FallbackWrap, ListShape, LoopOrCall, RunnableResult, WhenToFallBack } from '../visuals/part-22';
import { listings, meta, outputs, topics } from './part-22.data';

const FALLBACK = 'ตัวสำรอง';

export default function Part22() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="22-001"
        section="Opening"
        title={<>สำรองเมื่อมีปัญหา</>}
        body={<>บท 06 เราเขียน <C>try/catch</C> ไล่ค่ายเอง · บทนี้ LangChain ห่อรายการนั้นให้ เหลือเรียกครั้งเดียว</>}
        visual={<LoopOrCall />}
      />
      <Objectives
        id="22-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>ห่อการ์ดโมเดลให้มีตัวสำรองด้วย <C>withFallbacks</C></>,
          <>บอกได้ว่าตัวถัดไปถูกเรียกเมื่อไหร่</>,
          <>รู้ว่าผลที่ได้ยังเรียก <C>.invoke</C> ต่อได้</>,
        ]}
      />

      <Explain
        id="22-003"
        section={FALLBACK}
        topic="fallback"
        phase="know"
        title={<>คำถามเดียวลองสองโมเดลให้เอง</>}
        body={<>การ์ดหลักถูกเรียกก่อน · โยน error เมื่อไหร่ LangChain หยิบใบถัดไปในรายการให้ · เมธอดนี้ชื่อ <C>withFallbacks</C></>}
        visual={<FallbackWrap highlight="walk" />}
      />
      <Code
        id="22-004"
        section={FALLBACK}
        topic="fallback"
        phase="know"
        title={<>การ์ดที่ให้มา: ตัวหลักที่ตั้งใจให้พัง</>}
        body={<>key ผิดคือสาเหตุที่พบบ่อยของ error จากค่าย · ตัวสำรองคือการ์ด TokenMe ของบท 21</>}
        snippet="broken-card"
        lines={[[25, 30]]}
        highlight={[[29, 29]]}
      />

      <Anatomy
        id="22-005"
        section={FALLBACK}
        topic="fallback"
        phase="parts"
        title={<>ห่อการ์ดหลักด้วย <C>withFallbacks</C></>}
        pieces={[
          { text: 'brokenGroq', n: 1 },
          { text: '.withFallbacks(', n: 2 },
          { text: '{ ' },
          { text: 'fallbacks', n: 3 },
          { text: ': [' },
          { text: 'tokenme', n: 4 },
          { text: '] ' },
          { text: '})' },
        ]}
        items={[
          <>การ์ดหลัก ใบที่ถูกเรียกก่อน</>,
          <>เมธอดที่คืนตัวห่อ</>,
          <>ช่องที่รับรายการตัวสำรอง</>,
          <>ตัวสำรองหนึ่งใบ ใน array</>,
        ]}
      />
      <Explain
        id="22-006"
        section={FALLBACK}
        topic="fallback"
        phase="parts"
        title={<>เพิ่มค่ายที่สาม = เพิ่มสมาชิกใน array</>}
        body={<>บท 06 ต้องซ้อน <C>try</C> อีกชั้น · ที่นี่พิมพ์ชื่อการ์ดเพิ่มลงในรายการเท่านั้น</>}
        visual={<LoopOrCall highlight="list" />}
      />
      <Explain
        id="22-007"
        section={FALLBACK}
        topic="fallback"
        phase="parts"
        title={<>ตัวห่อมี <C>.invoke</C> เหมือนการ์ดโมเดล</>}
        body={<>ผลของ <C>withFallbacks</C> เป็น runnable — เรียก <C>.invoke</C> ได้ และ <C>.pipe</C> ต่อเป็น chain ได้เหมือนเดิม (บท 17)</>}
        visual={<RunnableResult highlight="invoke" />}
      />

      <Example
        id="22-008"
        section={FALLBACK}
        topic="fallback"
        phase="example"
        title={<>ครึ่งแรก: ตัวหลักพังจริง</>}
        body={<>เรียกการ์ดที่ให้มาตรงๆ ก่อนห่อ · error ขึ้นที่ผู้เรียกเอง</>}
        snippet="fail-half"
        lines={[[36, 42]]}
        highlight={[[37, 37]]}
      />
      <Example
        id="22-009"
        section={FALLBACK}
        topic="fallback"
        phase="example"
        title={<>ครึ่งหลัง: ตัวสำรองตอบแทน</>}
        body={<>ห่อแล้วเรียกครั้งเดียว ไม่มี <C>try/catch</C> · คำตอบมาจากใบที่สอง</>}
        snippet="wrapped-half"
        lines={[[44, 46]]}
        highlight={[[45, 45]]}
      />
      <Explain
        id="22-010"
        section={FALLBACK}
        topic="fallback"
        phase="example"
        title={<>ตัวสำรองช่วยเฉพาะ error จากค่าย</>}
        body={<>401/429/5xx คือค่ายมีปัญหา ใบถัดไปช่วยได้ · คำขอผิด (400) ทุกค่ายปฏิเสธ · พังทุกใบก็ยังได้ error</>}
        visual={<WhenToFallBack />}
      />

      <Error
        id="22-011"
        section={FALLBACK}
        topic="fallback"
        phase="watchout"
        title={<><C>fallbacks</C> ต้องเป็นรายการ</>}
        symptom={<>TypeScript ฟ้อง หรือพังตอนเรียก</>}
        cause={<>ส่งการ์ดใบเดียว ไม่ได้ใส่ใน <C>[ ]</C></>}
        fix={<>ใส่ในวงเล็บเหลี่ยม: <C>[tokenme]</C></>}
        visual={<ListShape />}
      />
      <Error
        id="22-012"
        section={FALLBACK}
        topic="fallback"
        phase="watchout"
        title={<>คำตอบมาจากอีกโมเดล</>}
        symptom={<>สไตล์ต่างจากเดิม บางทีช้ากว่า</>}
        cause={<>ตัวสำรองเป็นคนละรุ่น</>}
        fix={<>ตั้ง <C>maxTokens</C> 500 ให้รุ่นที่คิดก่อนตอบ</>}
        visual={<FallbackWrap highlight="answer" />}
      />

      <Steps
        id="22-013"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/22-fallback/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 22</C></>,
        ]}
      />
      <Output
        id="22-014"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="22-015"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="22-016"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>withFallbacks</C> ห่อการ์ดหลักกับรายการตัวสำรอง</>,
          <>ตัวหลักพัง → ใบถัดไปถูกเรียกเอง ไม่ต้อง <C>try/catch</C></>,
          <>บท 23: เลือกโมเดลจากชื่อด้วย <C>initChatModel</C></>,
        ]}
      />
      <Sources
        id="22-017"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks">LangChain reference: RunnableWithFallbacks</A>,
          <A href="https://reference.langchain.com/javascript/langchain-core/runnables/Runnable">LangChain reference: Runnable</A>,
          <A href="https://console.groq.com/docs/errors">Groq: error codes</A>,
          <A href="https://console.groq.com/docs/rate-limits">Groq: rate limits</A>,
        ]}
      />
    </Deck>
  );
}
