import { A, C, Cover, Deck, Error, Example, Explain, Focus, Output, Sources, Steps, Summary } from '../components';
import { BeforeAfter, CardsToJson, CardsToModel, MessageCloseup, RoleSpelling } from '../visuals/part-03';
import { listings, meta, outputs, topics } from './part-03.data';

const ROLES = 'ข้อความกับ role';

export default function Part03() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="3-001"
        section="Opening"
        title={<>role ใน JSON ที่ส่งไป</>}
        body={<>บท 01–02 ส่ง <C>messages</C> ที่มีข้อความของผู้ใช้ใบเดียว · บทนี้เพิ่มอีกใบ เพื่อสั่งว่าโมเดลต้องทำตัวอย่างไร</>}
        visual={<CardsToModel only="user" />}
      />
      <Focus
        id="3-002"
        section="Opening"
        title={<>ถ้าอยากบอกโมเดลว่าต้องทำตัวอย่างไร</>}
        body={<>เราไม่ได้ส่งคำสั่งแยกไปที่อื่น · มันอยู่ใน <C>messages</C> เดียวกัน นั่นคืออีกใบที่ยังว่างอยู่</>}
        visual={<CardsToModel only="user" ghost />}
      />

      <Explain
        id="3-003"
        section={ROLES}
        topic="roles"
        phase="know"
        title={<>หนึ่งข้อความมีสองช่อง: <C>role</C> กับ <C>content</C></>}
        body={<>แต่ละใบเป็น object เดียว · <C>role</C> บอกว่าใครพูด · <C>content</C> คือข้อความของคนนั้น</>}
        visual={<MessageCloseup />}
      />
      <Explain
        id="3-004"
        section={ROLES}
        topic="roles"
        phase="know"
        title={<><C>messages</C> เป็น array ของ object</>}
        body={<>ใน JSON ที่ส่งไป <C>messages</C> เป็น array · ใบหนึ่งคือ <C>{'{ role, content }'}</C></>}
        visual={<CardsToJson />}
      />
      <Explain
        id="3-005"
        section={ROLES}
        topic="roles"
        phase="parts"
        title={<><C>role: &quot;user&quot;</C> คือสิ่งที่คนพูด</>}
        body={<>คำถามหรือประโยคที่เราส่งให้โมเดลอ่าน · ในบทนี้มีใบเดียว</>}
        visual={<CardsToModel highlight="user" />}
      />
      <Explain
        id="3-006"
        section={ROLES}
        topic="roles"
        phase="parts"
        title={<><C>role: &quot;system&quot;</C> คือคำสั่งเรื่องพฤติกรรม</>}
        body={<>กำหนดว่าโมเดลต้องทำตัวอย่างไร เช่น บุคลิกหรือรูปแบบคำตอบ · ไม่ใช่คำถาม</>}
        visual={<CardsToModel highlight="system" />}
      />
      <Explain
        id="3-007"
        section={ROLES}
        topic="roles"
        phase="parts"
        title={<><C>system</C> ต้องมาก่อน <C>user</C></>}
        body={<>โมเดลอ่านจากบนลงล่าง · ใบที่อยู่ต้นมีน้ำหนักกับทุกคำตอบที่ตามมา</>}
        visual={<CardsToModel numbers />}
      />
      <Explain
        id="3-008"
        section={ROLES}
        topic="roles"
        phase="example"
        title={<>คำถามเดิม ต่างกันที่ใบ <C>system</C></>}
        body={<>ซ้าย: ไม่มี system โมเดลตอบตามปกติ · ขวา: ใส่ system เป็นโจรสลัด ได้คำตอบอีกแบบ</>}
        visual={<BeforeAfter />}
      />
      <Example
        id="3-009"
        section={ROLES}
        topic="roles"
        phase="example"
        title={<>แบบที่ไม่มี system</>}
        body={<>ส่ง messages ที่มีใบของผู้ใช้ใบเดียว · โมเดลจึงตอบตามพฤติกรรมปกติของมัน</>}
        snippet="plain"
        lines={[[37, 37], [40, 41]]}
      />
      <Example
        id="3-010"
        section={ROLES}
        topic="roles"
        phase="example"
        title={<>แบบที่มี system</>}
        body={<>เพิ่มใบ system ไว้บนสุด แล้วคำถามเดิมก็ได้คำตอบคนละแบบ</>}
        snippet="pirate"
        lines={[[44, 48]]}
        highlight={[[45, 45]]}
      />
      <Error
        id="3-011"
        section={ROLES}
        topic="roles"
        phase="watchout"
        title={<>วาง <C>system</C> ไว้หลัง <C>user</C></>}
        symptom={<>โมเดลตอบเหมือนไม่มีคำสั่งนั้น</>}
        cause={<>ใบที่อยู่ท้ายไม่ได้อยู่ต้นบริบทที่โมเดลอ่านก่อน</>}
        fix={<>ย้าย <C>system</C> ขึ้นบนสุด</>}
        visual={<CardsToModel wrong="order" />}
      />
      <Error
        id="3-012"
        section={ROLES}
        topic="roles"
        phase="watchout"
        title={<><C>role</C> ต้องพิมพ์เล็กเป๊ะ</>}
        symptom={<>API ไม่รู้จัก role นี้ แล้วคำขอถูกปฏิเสธ</>}
        cause={<><C>&quot;System&quot;</C> กับ <C>&quot;sytem&quot;</C> ไม่ใช่ค่าที่ API รู้จัก</>}
        fix={<>พิมพ์ <C>&quot;system&quot;</C> กับ <C>&quot;user&quot;</C> ตัวเล็กเป๊ะ</>}
        visual={<RoleSpelling />}
      />

      <Steps
        id="3-013"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/03-axios-roles/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 03</C></>,
        ]}
      />
      <Output
        id="3-014"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="3-015"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนเหมือนกันแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="3-016"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>messages</C> เป็น array ของ <C>{'{ role, content }'}</C></>,
          <><C>user</C> = สิ่งที่คนพูด · <C>system</C> = คำสั่งเรื่องพฤติกรรม</>,
          <>วาง <C>system</C> ไว้บนสุด (บท 04 ต่อด้วยตอนเรียกไม่สำเร็จ)</>,
        ]}
      />
      <Sources
        id="3-017"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://console.groq.com/docs/text-chat">Groq: text generation</A>,
          <A href="https://console.groq.com/docs/prompting">Groq: prompting</A>,
          <A href="https://console.groq.com/docs/api-reference">Groq: API reference</A>,
          <A href="https://console.groq.com/docs/errors">Groq: error codes</A>,
        ]}
      />
    </Deck>
  );
}
