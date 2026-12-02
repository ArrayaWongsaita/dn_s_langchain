import {
  A, C, Code, Cover, Deck, Error, Example, Explain, Focus, Output, Sources, Steps, Summary,
} from '../components';
import { ArrayVsObject, FieldCompare, JsonLayers, JsonShell } from '../visuals/part-02';
import { listings, meta, outputs, topics } from './part-02.data';

const WALK = 'เดินลงไปในก้อน JSON';

export default function Part02() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="2-001"
        section="Opening"
        title={<>อ่านคำตอบจาก JSON</>}
        body={<>บทที่แล้วได้ JSON ดิบทั้งก้อนกลับมา · บทนี้เปิดก้อนนั้นอ่านข้อความที่โมเดลตอบ</>}
        visual={<JsonShell />}
      />
      <Focus
        id="2-002"
        section="Opening"
        title={<>คำตอบของโมเดลอยู่ตรงไหน</>}
        body={<>ไม่ได้อยู่ทั้งก้อน และไม่ได้อยู่ชั้นบนสุด · มันซ่อนอยู่ข้างใน</>}
        visual={<JsonShell question />}
      />

      <Explain
        id="2-003"
        section={WALK}
        topic="path"
        phase="know"
        title={<>JSON คือกล่องซ้อนกล่อง</>}
        body={<>ก้อนหนึ่งมีฟิลด์อยู่ข้างใน · ฟิลด์หนึ่งมีกล่องซ้อนอีกชั้น</>}
        visual={<JsonLayers />}
      />
      <Explain
        id="2-004"
        section={WALK}
        topic="path"
        phase="know"
        title={<>เดินลงไปทีละชั้น ไม่ข้ามชั้น</>}
        body={<>แต่ละชั้นอ่านด้วยชื่อฟิลด์ หรือด้วยตำแหน่งใน array · สลับกันจนถึงข้อความ</>}
        visual={<JsonLayers highlight={['choices', 'index0', 'message', 'content']} />}
      />
      <Explain
        id="2-005"
        section={WALK}
        topic="path"
        phase="parts"
        title={<>ชั้นที่ 1: <C>choices</C> เป็นชื่อฟิลด์</>}
        body={<>เลือกฟิลด์ด้วยชื่อของมัน ไม่ต้องนับตำแหน่ง · <C>choices</C> คือฟิลด์ที่เก็บคำตอบ</>}
        visual={<JsonLayers highlight={['choices']} />}
      />
      <Explain
        id="2-006"
        section={WALK}
        topic="path"
        phase="parts"
        title={<><C>choices</C> เป็น array เพราะคืนได้หลายคำตอบ</>}
        body={<>array เป็นรายการ อ่านด้วยตำแหน่ง · object เป็นกล่อง อ่านด้วยชื่อฟิลด์</>}
        visual={<ArrayVsObject />}
      />
      <Explain
        id="2-007"
        section={WALK}
        topic="path"
        phase="parts"
        title={<><C>[0]</C> คือหยิบอันแรกของ array</>}
        body={<>ตำแหน่งแรกนับจาก 0 · ของเรามีชิ้นเดียว ก็ยังต้องบอกตำแหน่ง</>}
        visual={<JsonLayers highlight={['index0']} />}
      />
      <Explain
        id="2-008"
        section={WALK}
        topic="path"
        phase="parts"
        title={<><C>message</C> แล้วถึง <C>content</C></>}
        body={<><C>[0]</C> ให้ object หนึ่งก้อน · ข้างในมี <C>message</C> และในนั้นมี <C>content</C> ซึ่งเป็นข้อความ</>}
        visual={<JsonLayers highlight={['message', 'content']} />}
      />
      <Code
        id="2-009"
        section={WALK}
        topic="path"
        phase="example"
        title={<>ของที่ให้มา: ฟังก์ชันคืน JSON ดิบ</>}
        body={<><C>askGroqRaw</C> มาจากบทที่แล้ว · POST ไปถาม Groq แล้วคืน JSON ทั้งก้อน</>}
        snippet="askGroqRaw"
        lines={[[18, 25], [32, 33]]}
        highlight={[[32, 32]]}
      />
      <Example
        id="2-010"
        section={WALK}
        topic="path"
        phase="example"
        title={<>เดินสองชั้นแล้วพิมพ์ออกมาดู</>}
        body={<><C>data.model</C> อยู่ชั้นแรก · <C>data.choices[0]</C> มี <C>finish_reason</C> ให้อ่าน · ชั้นในสุดเป็นงานของข้อ 1</>}
        snippet="example"
        lines={[[35, 40]]}
      />
      <Error
        id="2-011"
        section={WALK}
        topic="path"
        phase="watchout"
        title={<>ลืม <C>[0]</C> แล้วอ่าน <C>message</C></>}
        symptom={<>TypeError: Cannot read properties of undefined (reading &apos;content&apos;)</>}
        cause={<><C>choices</C> เป็น array ไม่มีฟิลด์ <C>message</C></>}
        fix={<>หยิบ <C>[0]</C> ก่อนแล้วค่อยอ่าน</>}
        visual={<JsonLayers wrong="skipIndex" />}
      />
      <Error
        id="2-012"
        section={WALK}
        topic="path"
        phase="watchout"
        title={<><C>choices[0].text</C> ไม่มีในรูปแบบนี้</>}
        symptom={<>ได้ <C>undefined</C> ตอนอ่าน <C>text</C></>}
        cause={<><C>text</C> เป็นฟิลด์ของ API แบบเก่า (text completion)</>}
        fix={<>รูปแบบแชทเก็บข้อความไว้ใน <C>message</C></>}
        visual={<FieldCompare />}
      />

      <Steps
        id="2-013"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/02-axios-read-reply/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 02</C></>,
        ]}
      />
      <Output
        id="2-014"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="2-015"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนเหมือนกันแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="2-016"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>JSON เป็นกล่องซ้อนกล่อง ข้อความของโมเดลอยู่ชั้นในสุด</>,
          <>เดินทีละชั้น: ชื่อฟิลด์ → ตำแหน่งใน array → ชื่อฟิลด์</>,
          <>array ต้องหยิบ <C>[0]</C> ก่อน (บท 03 ต่อด้วย role)</>,
        ]}
      />
      <Sources
        id="2-017"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://console.groq.com/docs/api-reference">Groq: API reference</A>,
          <A href="https://platform.openai.com/docs/api-reference/chat/object">OpenAI: ChatCompletion object</A>,
          <A href="https://platform.openai.com/docs/api-reference/completions/object">OpenAI: completions object (รูปแบบเก่า)</A>,
          <A href="https://console.groq.com/docs/openai">Groq: OpenAI compatibility</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array">MDN: Array (ตำแหน่งเริ่มที่ 0)</A>,
        ]}
      />
    </Deck>
  );
}
