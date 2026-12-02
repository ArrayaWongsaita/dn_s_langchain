import { A, C, Code, Cover, Deck, Error, Example, Explain, Focus, Output, Sources, Steps, Summary } from '../components';
import { AxiosRule, Outcomes, SafetyNet, ThrownError } from '../visuals/part-04';
import { listings, meta, outputs, topics } from './part-04.data';

const FAILURE = 'เมื่อเรียกไม่สำเร็จ';

export default function Part04() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="4-001"
        section="Opening"
        title={<>เมื่อเรียกไม่สำเร็จ</>}
        body={<>บท 01–03 เรียกครั้งแรกก็ได้ 200 ทุกครั้ง · ของจริงไม่ได้เป็นแบบนั้นเสมอ</>}
        visual={<Outcomes />}
      />
      <Focus
        id="4-002"
        section="Opening"
        title={<>วันนี้โควตาฟรีหมดแล้ว</>}
        body={<>คำขอเดิมที่เคยได้ 200 กลับได้ 429 · บทนี้คือวิธีรับมือเมื่อคำขอไม่สำเร็จ</>}
        visual={<Outcomes highlight="client" />}
      />

      <Explain
        id="4-003"
        section={FAILURE}
        topic="failure"
        phase="know"
        title={<>คำขอหนึ่งครั้งมีได้สี่ทาง</>}
        body={<>200 คือสำเร็จ · 4xx คือเราส่งอะไรผิด · 5xx คือเซิร์ฟเวอร์พัง · หรือไม่มีใครตอบเลย</>}
        visual={<Outcomes highlight="ok" />}
      />
      <Explain
        id="4-004"
        section={FAILURE}
        topic="failure"
        phase="know"
        title={<>axios คืนค่าตอน 2xx และโยน error ตอนที่เหลือ</>}
        body={<>axios ตัดสินให้เอง · <C>fetch</C> ธรรมดาไม่โยนแบบนี้ ต้องดู <C>response.ok</C> เอง</>}
        visual={<AxiosRule />}
      />

      <Steps
        id="4-005"
        section={FAILURE}
        topic="failure"
        phase="parts"
        title={<>สี่ทางที่เจอ: ใครเป็นคนผิด</>}
        items={[
          <><C>401</C> — key ผิด: เราพิมพ์ผิด</>,
          <><C>429</C> — โควตาหมด: เจอบ่อยที่สุด</>,
          <><C>5xx</C> — เซิร์ฟเวอร์พัง ไม่ใช่เรา</>,
          <>ไม่ตอบ — เน็ตหลุด ไม่มี <C>status</C></>,
        ]}
        visual={<Outcomes />}
      />
      <Explain
        id="4-006"
        section={FAILURE}
        topic="failure"
        phase="parts"
        title={<><C>error.response</C> คือคำตอบของเซิร์ฟเวอร์</>}
        body={<>error ที่ axios โยนมี <C>response</C> ติดมา · ข้างในมี <C>status</C> กับ <C>data</C></>}
        visual={<ThrownError highlight="status" />}
      />
      <Explain
        id="4-007"
        section={FAILURE}
        topic="failure"
        phase="parts"
        title={<>ถ้าไม่มีใครตอบ <C>response</C> เป็น <C>undefined</C></>}
        body={<>เน็ตหลุดหรือต่อไม่ติดก่อนถึงเซิร์ฟเวอร์ · ไม่มี <C>status</C> ให้อ่านเลย</>}
        visual={<ThrownError noAnswer />}
      />
      <Explain
        id="4-008"
        section={FAILURE}
        topic="failure"
        phase="parts"
        title={<><C>try/catch</C> คือตาข่ายรองรับใต้การเรียก</>}
        body={<>ใส่การเรียกที่อาจล้มเหลวไว้ใน <C>try</C> · ถ้ามันโยน error <C>catch</C> จะได้รับ</>}
        visual={<SafetyNet />}
      />

      <Code
        id="4-009"
        section={FAILURE}
        topic="failure"
        phase="example"
        title={<>ของที่ให้มา: <C>callGroq</C> ไม่ดัก error</>}
        body={<>ฟังก์ชันเดียวกับบท 02 แต่รับ key เข้ามา · ได้ 401 แล้วมันโยนออกทันที</>}
        snippet="callGroq"
        lines={[[21, 22], [30, 32], [35, 36]]}
        highlight={[[22, 22]]}
      />
      <Example
        id="4-010"
        section={FAILURE}
        topic="failure"
        phase="example"
        title={<>ส่ง key ผิดตั้งใจ: ได้ <C>401</C></>}
        body={<>ตั้งใจใช้ key ผิดเพราะรันซ้ำได้ทุกครั้ง · อ่าน status ด้วย <C>error.response?.status</C></>}
        snippet="example"
        lines={[[38, 45]]}
        highlight={[[43, 43]]}
      />
      <Error
        id="4-011"
        section={FAILURE}
        topic="failure"
        phase="watchout"
        title={<><C>return run()</C> ใน <C>try</C> โดยไม่ <C>await</C></>}
        symptom={<><C>catch</C> ไม่ทำงาน · error หลุดออกไป</>}
        cause={<><C>return</C> <C>Promise</C> ที่ยังไม่เสร็จ · <C>try</C> จึงจบไปก่อน</>}
        fix={<>ใส่ <C>await</C> หน้าการเรียก</>}
        visual={<SafetyNet leak />}
      />
      <Error
        id="4-012"
        section={FAILURE}
        topic="failure"
        phase="watchout"
        title={<>อ่าน <C>error.response.status</C> ตรง ๆ</>}
        symptom={<>โปรแกรมตายด้วย <C>TypeError</C></>}
        cause={<><C>response</C> เป็น <C>undefined</C> เมื่อไม่มีใครตอบ</>}
        fix={<>ใช้ <C>error.response?.status</C></>}
        visual={<ThrownError noAnswer wrong />}
      />

      <Steps
        id="4-013"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/04-axios-error/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 04</C></>,
        ]}
      />
      <Output
        id="4-014"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="4-015"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนเหมือนกันแล้ว ตัวตรวจผ่านครบข้อ</>}
        snippet="run-solutions"
      />
      <Summary
        id="4-016"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>2xx คืนค่า · ที่เหลือโยน error</>,
          <><C>error.response.status</C> = เลขที่เซิร์ฟเวอร์ตอบ</>,
          <>ไม่มีใครตอบ = <C>undefined</C> · ต้องใช้ <C>?.</C></>,
          <><C>try/catch</C> รับ error · บท 05 เปลี่ยนค่าย</>,
        ]}
      />
      <Sources
        id="4-017"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://axios-http.com/docs/handling_errors">axios: handling errors</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch">MDN: try...catch</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining">MDN: optional chaining</A>,
          <A href="https://console.groq.com/docs/errors">Groq: error codes</A>,
          <A href="https://console.groq.com/docs/rate-limits">Groq: rate limits</A>,
        ]}
      />
    </Deck>
  );
}
