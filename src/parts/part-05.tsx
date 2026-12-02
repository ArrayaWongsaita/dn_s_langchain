import { A, C, Code, Cover, Deck, Error, Example, Explain, Focus, Output, Sources, Steps, Summary } from '../components';
import { CurlRead, FieldCompare, KeyMistake, ModelCut, ReplyPath, SwapProvider } from '../visuals/part-05';
import { listings, meta, outputs, topics } from './part-05.data';

const SWAP = 'สลับค่าย';

export default function Part05() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="5-001"
        section="Opening"
        title={<>เปลี่ยนไปเรียก TokenMe</>}
        body={<>บท 01–04 ยิงคำถามไปที่ Groq · บทนี้ยิงคำถามเดิมไปที่ TokenMe ค่ายที่สอง โดยไม่แตะโค้ดที่ยิง HTTP</>}
        visual={<SwapProvider />}
      />
      <Focus
        id="5-002"
        section="Opening"
        title={<>สลับค่าย = เปลี่ยนการ์ดใบเดียว</>}
        body={<>การ์ด <C>Provider</C> เก็บสามอย่างที่ต่างกัน: <C>url</C>, <C>model</C>, <C>apiKey</C> · <C>askChat</C> ที่ให้มาใช้การ์ดนี้</>}
        visual={<SwapProvider highlight="provider" />}
      />

      <Explain
        id="5-003"
        section={SWAP}
        topic="swap"
        phase="know"
        title={<>ค่ายใหม่รับคำขอชุดเดิม</>}
        body={<>TokenMe เป็นแบบ OpenAI-compatible: ฟิลด์ใน body ชื่อเดียวกับ Groq · เปลี่ยนแค่ปลายทาง</>}
        visual={<SwapProvider highlight="servers" />}
      />
      <Explain
        id="5-004"
        section={SWAP}
        topic="swap"
        phase="know"
        title={<>คำตอบก็เดินทางเส้นเดิม</>}
        body={<>ทั้งสองค่ายคืน <C>choices[0].message.content</C> · TokenMe มีช่อง <C>reasoning</C> เพิ่มมา ข้ามได้</>}
        visual={<ReplyPath />}
      />
      <Code
        id="5-005"
        section={SWAP}
        topic="swap"
        phase="parts"
        title={<><C>Provider</C> รวมสามอย่างที่ต่างกัน</>}
        body={<><C>url</C>, <C>model</C>, <C>apiKey</C> อยู่ใน object เดียว · การ์ดของ Groq เขียนไว้แล้ว</>}
        snippet="provider"
        lines={[[21, 21], [43, 47]]}
      />
      <Explain
        id="5-006"
        section={SWAP}
        topic="swap"
        phase="parts"
        title={<><C>url</C>: ปลายทางของค่ายนั้น</>}
        body={<>ที่อยู่เต็มที่รับคำขอ · ของ Groq ขึ้นต้น <C>api.groq.com</C> · ของ TokenMe อยู่ใน curl ของมัน</>}
        visual={<FieldCompare highlight="url" />}
      />
      <Explain
        id="5-007"
        section={SWAP}
        topic="swap"
        phase="parts"
        title={<><C>model</C>: ชื่อรุ่นของค่ายนั้น</>}
        body={<>ชื่อรุ่นของค่ายหนึ่งใช้กับอีกค่ายไม่ได้ · TokenMe มีชื่อรุ่นของมันเองในเอกสาร</>}
        visual={<FieldCompare highlight="model" />}
      />
      <Explain
        id="5-008"
        section={SWAP}
        topic="swap"
        phase="parts"
        title={<><C>apiKey</C>: key ของค่ายนั้น</>}
        body={<>ค่ายละใบ ใช้แทนกันไม่ได้ · อ่านจาก env ของค่ายนั้นตอนรัน</>}
        visual={<FieldCompare highlight="apiKey" />}
      />
      <Explain
        id="5-009"
        section={SWAP}
        topic="swap"
        phase="example"
        title={<>อ่าน curl ในเอกสารของค่าย</>}
        body={<>เอกสารของค่ายยกตัวอย่างคำสั่ง curl มาด้วย · สามอย่างที่ต้องยกออกมาคือ <C>url</C>, key และ <C>model</C></>}
        visual={<CurlRead />}
      />
      <Code
        id="5-010"
        section={SWAP}
        topic="swap"
        phase="example"
        title={<><C>askChat</C> ไม่ต้องแก้อะไร</>}
        body={<><C>url</C> กับ <C>model</C> อ่านจาก provider · key ไปกับ header</>}
        notice={<>max_tokens 500 เพราะ TokenMe คิดก่อนตอบ ตั้งต่ำกว่านี้ได้คำตอบว่าง</>}
        snippet="askChat"
        lines={[[25, 31], [33, 35]]}
        highlight={[[27, 27], [29, 29]]}
      />
      <Example
        id="5-011"
        section={SWAP}
        topic="swap"
        phase="example"
        title={<>รันคำถามเดิมผ่าน <C>askChat</C></>}
        body={<><C>example()</C> ส่งการ์ดของ Groq เข้าไป · สลับค่ายคือส่งอีกใบเข้าฟังก์ชันเดิม</>}
        snippet="example"
        lines={[[49, 53]]}
      />
      <Error
        id="5-012"
        section={SWAP}
        topic="swap"
        phase="watchout"
        title={<>หยิบ key ของอีกค่ายมาใช้</>}
        symptom={<>ได้ 401 กลับมาแทนคำตอบ</>}
        cause={<>การ์ดของ TokenMe อ่าน <C>GROQ_API_KEY</C></>}
        fix={<>อ่าน <C>TOKENME_API_KEY</C> ของค่ายนั้น</>}
        visual={<KeyMistake />}
      />
      <Error
        id="5-013"
        section={SWAP}
        topic="swap"
        phase="watchout"
        title={<>คัดลอกชื่อโมเดลมาครึ่งเดียว</>}
        symptom={<>เซิร์ฟเวอร์ตอบว่าไม่รู้จักรุ่นนี้</>}
        cause={<>ขาด <C>deepseek-ai/</C> ข้างหน้าและ <C>-1017</C> ข้างหลัง</>}
        fix={<>คัดลอกทั้งชื่อจาก curl</>}
        visual={<ModelCut />}
      />

      <Steps
        id="5-014"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/05-axios-swap/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 05</C></>,
        ]}
      />
      <Output
        id="5-015"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="5-016"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนเหมือนกันแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="5-017"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>สลับค่าย = เปลี่ยน <C>url</C>, <C>model</C>, <C>apiKey</C></>,
          <>คำขอและคำตอบรูปแบบเดียวกัน <C>askChat</C> จึงไม่ต้องแก้</>,
          <>คัดลอกชื่อรุ่นให้ครบ (บท 06 ต่อด้วยค่ายสำรอง)</>,
        ]}
      />
      <Sources
        id="5-018"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://console.groq.com/docs/openai">Groq: OpenAI compatibility</A>,
          <A href="https://platform.openai.com/docs/api-reference/chat/object">OpenAI: chat completion object</A>,
          <A href="https://console.groq.com/docs/errors">Groq: error codes</A>,
          <A href="https://www.tokenme.limited/">TokenMe: AI Inference</A>,
        ]}
      />
    </Deck>
  );
}
