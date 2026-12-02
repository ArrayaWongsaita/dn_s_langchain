import { A, Anatomy, C, Code, Cover, Deck, Error, Example, Explain, Focus, Output, Sources, Steps, Summary } from '../components';
import { FallbackFlow, NestOrLoop, ProviderChain, WhoAnswered } from '../visuals/part-06';
import { listings, meta, outputs, topics } from './part-06.data';

const FALLBACK = 'ตัวสำรอง';

export default function Part06() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="6-001"
        section="Opening"
        title={<>ลอง Groq ก่อน พังแล้วลอง TokenMe</>}
        body={<>บท 04 เจอ error ตอน key ผิด · บท 05 เปลี่ยนค่ายด้วยมือ · บทนี้ให้โค้ดลองค่ายถัดไปเอง</>}
        visual={<ProviderChain failed={[0]} answered={1} />}
      />
      <Focus
        id="6-002"
        section="Opening"
        title={<>ผู้ใช้ไม่ควรรู้ว่าค่ายไหนพัง</>}
        body={<>คำถามครั้งเดียว · โค้ดลองค่ายแรกก่อน แล้วค่ายถัดไปเมื่อพัง · ผู้ใช้เห็นแค่คำตอบ</>}
        visual={<ProviderChain failed={[0]} answered={1} highlight="walk" />}
      />

      <Explain
        id="6-003"
        section={FALLBACK}
        topic="fallback"
        phase="know"
        title={<>คำถามเดียวเดินขวาจนเจอค่ายที่ตอบ</>}
        body={<>ลองค่ายแรกก่อน · พังแล้วขึ้น ✗ ข้ามไปค่ายถัดไป · ค่ายที่ตอบได้คืนคำตอบทันที ค่ายที่เหลือไม่ถูกเรียก</>}
        visual={<ProviderChain failed={[0]} answered={1} highlight="stop" />}
      />
      <Explain
        id="6-004"
        section={FALLBACK}
        topic="fallback"
        phase="know"
        title={<>ทำไมต้องมี: ลิมิตของค่ายฟรี</>}
        body={<>Groq ให้ใช้ฟรีแต่มีเพดาน · ใช้ครบแล้วได้ <C>429</C> แทนคำตอบ · ไม่มีค่ายสำรอง ผู้ใช้จึงเจอ error เอง</>}
        visual={<ProviderChain failed={[0]} answered={1} marks={{ 0: '429' }} />}
      />

      <Explain
        id="6-005"
        section={FALLBACK}
        topic="fallback"
        phase="parts"
        title={<>หนึ่งรอบของ fallback</>}
        body={<>เรียกค่ายในรายการทีละราย · สำเร็จ → คืนผล · พังแล้ว (<C>askChat</C> โยน error) → รายถัดไป · หมดรายการ → โยน error</>}
        visual={<FallbackFlow />}
      />
      <Code
        id="6-006"
        section={FALLBACK}
        topic="fallback"
        phase="parts"
        title={<><C>Provider</C> บทนี้มี <C>name</C></>}
        body={<>ช่องแรกบอกว่าใครตอบ · การ์ดของ Groq ครบสี่ช่องแล้ว · การ์ด <C>tokenme</C> ถัดลงไปเขียนแบบเดียวกัน</>}
        snippet="provider"
        lines={[[13, 14], [35, 40]]}
        highlight={[[36, 36]]}
      />
      <Anatomy
        id="6-007"
        section={FALLBACK}
        topic="fallback"
        phase="parts"
        title={<><C>FallbackResult</C> มีสองช่อง</>}
        body={<>สองช่องนี้คือทั้งหมดของผลลัพธ์</>}
        pieces={[
          { text: 'export type FallbackResult = { ' },
          { text: 'text: string;', n: 1 },
          { text: ' ' },
          { text: 'usedProvider: string', n: 2 },
          { text: ' };' },
        ]}
        items={[
          <><C>text</C> — ข้อความที่ได้</>,
          <><C>usedProvider</C> — ชื่อการ์ดที่ตอบ (<C>name</C>)</>,
        ]}
      />

      <Example
        id="6-008"
        section={FALLBACK}
        topic="fallback"
        phase="example"
        title={<>ของที่ให้มา: <C>try</C> ซ้อนสองชั้น</>}
        body={<>ชั้นนอกครอบ Groq ที่ตั้งใจใช้ key ผิด · พังแล้วตกไป <C>catch</C> ชั้นในจึงได้เรียก TokenMe</>}
        snippet="example"
        lines={[[52, 52], [56, 62]]}
        highlight={[[59, 59]]}
      />
      <Explain
        id="6-009"
        section={FALLBACK}
        topic="fallback"
        phase="example"
        title={<>สองค่าย = สองชั้น · สามค่าย = สามชั้น</>}
        body={<>โค้ดแบบนี้เพิ่มค่ายที่สามไม่ได้นอกจากซ้อนอีกชั้น · ข้อ 1 จึงให้วนรายการแทน</>}
        visual={<NestOrLoop />}
      />

      <Error
        id="6-010"
        section={FALLBACK}
        topic="fallback"
        phase="watchout"
        title={<>fallback ทุก error ทั้งที่คำขอผิด</>}
        symptom={<>ทุกค่ายปฏิเสธ ผู้ใช้รอนานขึ้น</>}
        cause={<>คำขอผิดเหมือนกันทุกค่าย</>}
        fix={<>ปกติเฉพาะ 429/5xx · บทนี้ยังทำง่ายที่สุด</>}
        visual={<ProviderChain failed={[0, 1, 2]} answered={null} />}
      />
      <Error
        id="6-011"
        section={FALLBACK}
        topic="fallback"
        phase="watchout"
        title={<>fallback ทำให้ไม่รู้ว่าใครตอบ</>}
        symptom={<>ได้คำตอบ แต่ไม่รู้ว่าค่ายไหนตอบ</>}
        cause={<>ฟังก์ชันคืนแค่ <C>text</C></>}
        fix={<>คืน <C>usedProvider</C> ไปด้วย</>}
        visual={<WhoAnswered />}
      />

      <Steps
        id="6-012"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/06-axios-fallback/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 06</C></>,
        ]}
      />
      <Output
        id="6-013"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="6-014"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนเหมือนกันแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="6-015"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>ลองค่ายตามลำดับ ค่ายแรกที่ตอบชนะ</>,
          <><C>Provider</C> มี <C>name</C> · คืน <C>{'{ text, usedProvider }'}</C></>,
          <>หมดทุกค่าย → โยน error</>,
          <>บท 07 ต่อ LangChain · บท 22 มี <C>withFallbacks</C></>,
        ]}
      />
      <Sources
        id="6-016"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://console.groq.com/docs/errors">Groq: error codes</A>,
          <A href="https://console.groq.com/docs/rate-limits">Groq: rate limits</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of">MDN: for...of</A>,
          <A href="https://v03.api.js.langchain.com/classes/_langchain_core.runnables.RunnableWithFallbacks.html">LangChain: RunnableWithFallbacks</A>,
        ]}
      />
    </Deck>
  );
}
