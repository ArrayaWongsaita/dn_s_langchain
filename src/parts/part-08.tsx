import { A, C, Code, Cover, Deck, Error, Example, Explain, Output, Sources, Steps, Summary } from '../components';
import { ContentShape, MessageBox, RawToField, TokenCut, UsageGuard } from '../visuals/part-08';
import { listings, meta, outputs, topics } from './part-08.data';

const MESSAGE = 'อ่าน AIMessage';

export default function Part08() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="8-001"
        section="Opening"
        title={<>ผลที่ได้คือ AIMessage</>}
        body={<>บทที่แล้วเรียกโมเดลแล้วได้ object กลับมา · บทนี้เปิดดูว่าข้างในมีอะไร</>}
        visual={<RawToField />}
      />

      <Explain
        id="8-002"
        section={MESSAGE}
        topic="message"
        phase="know"
        title={<>AIMessage คือ object ที่มีหลายช่อง</>}
        body={<>ไม่ใช่ก้อนข้อความเดียว · แต่ละช่องเก็บคนละอย่างและมีชื่อของมัน</>}
        visual={<MessageBox />}
      />
      <Code
        id="8-003"
        section={MESSAGE}
        topic="message"
        phase="know"
        title={<>ของที่ให้มา: ฟังก์ชันคืน AIMessage</>}
        body={<><C>askMessage</C> คือคำตอบของบท 07 · เรียกโมเดลแล้วคืนทั้งก้อน ไม่ใช่แค่ข้อความ</>}
        snippet="helper"
        lines={[[11, 12], [15, 18]]}
        highlight={[[18, 18]]}
      />

      <Explain
        id="8-004"
        section={MESSAGE}
        topic="message"
        phase="parts"
        title={<><C>.content</C> คือข้อความที่โมเดลตอบ</>}
        body={<>ช่องที่ใช้บ่อยที่สุด · เอาไปแสดงหรือบันทึกได้เลย</>}
        visual={<MessageBox highlight="content" />}
      />
      <Explain
        id="8-005"
        section={MESSAGE}
        topic="message"
        phase="parts"
        title={<>ที่บท 01–02 เดินเอง ตอนนี้อยู่ช่องเดียว</>}
        body={<><C>choices[0].message.content</C> ถูกเก็บมาไว้ที่ <C>.content</C> · เราไม่ต้องเดินเองอีก</>}
        visual={<RawToField highlight="content" />}
      />
      <Explain
        id="8-006"
        section={MESSAGE}
        topic="message"
        phase="parts"
        title={<><C>.usage_metadata</C> บอกจำนวน token ที่ใช้</>}
        body={<>สามช่อง: <C>input_tokens</C>, <C>output_tokens</C> และ <C>total_tokens</C></>}
        visual={<MessageBox highlight="usage" />}
      />
      <Explain
        id="8-007"
        section={MESSAGE}
        topic="message"
        phase="parts"
        title={<>token คือชิ้นส่วนของข้อความที่ถูกนับ</>}
        body={<>ข้อความถูกตัดเป็นชิ้นๆ · ที่เราส่งไปนับเป็น input ที่ได้กลับมานับเป็น output</>}
        visual={<TokenCut />}
      />
      <Explain
        id="8-008"
        section={MESSAGE}
        topic="message"
        phase="parts"
        title={<><C>.response_metadata</C> เก็บของจากผู้ให้บริการ</>}
        body={<>เช่น <C>finish_reason</C> บอกว่าทำไมโมเดลหยุด · ของแต่ละค่ายไม่เหมือนกัน</>}
        visual={<MessageBox highlight="response" />}
      />

      <Example
        id="8-009"
        section={MESSAGE}
        topic="message"
        phase="example"
        title={<>ตัวอย่างที่ให้มากับผลรันจริง</>}
        body={<><C>example()</C> พิมพ์ <C>.content</C> กับ <C>total_tokens</C> · คำตอบกับตัวเลขเปลี่ยนทุกครั้งที่รัน</>}
        snippet="example"
        lines={[[21, 25]]}
        highlight={[[23, 23]]}
      />

      <Error
        id="8-010"
        section={MESSAGE}
        topic="message"
        phase="watchout"
        title={<>พิมพ์ทั้งก้อน ทั้งที่อยากได้แค่ข้อความ</>}
        symptom={<>หน้าจอเต็มไปด้วย object ทั้งก้อน</>}
        cause={<><C>console.log(message)</C> พิมพ์ทุกช่อง</>}
        fix={<>พิมพ์ <C>message.content</C> แทน</>}
        visual={<MessageBox printed />}
      />
      <Error
        id="8-011"
        section={MESSAGE}
        topic="message"
        phase="watchout"
        title={<><C>.content</C> อาจไม่ใช่ string</>}
        symptom={<>ผลจริงได้ <C>typeof content → string</C></>}
        cause={<>บางรุ่นตอบเป็น array ของ block (ข้อความกับรูป)</>}
        fix={<>บทนี้ถือเป็นข้อความก่อน · เจอ array ค่อยอ่าน <C>type</C></>}
        visual={<ContentShape />}
      />
      <Error
        id="8-012"
        section={MESSAGE}
        topic="message"
        phase="watchout"
        title={<><C>usage_metadata</C> ไม่มีเสมอไป</>}
        symptom={<>อ่าน <C>total_tokens</C> แล้วได้ undefined</>}
        cause={<>บางผู้ให้บริการไม่ส่งจำนวน token มา</>}
        fix={<>เขียน <C>usage_metadata?.total_tokens</C> แล้วเผื่อค่า 0</>}
        visual={<UsageGuard />}
      />

      <Steps
        id="8-013"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/08-ai-message/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 08</C></>,
        ]}
      />
      <Output
        id="8-014"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="8-015"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนเหมือนกันแล้ว ข้อ 1 ผ่าน</>}
        snippet="run-solutions"
      />
      <Summary
        id="8-016"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>.content</C> คือข้อความ</>,
          <><C>.usage_metadata</C> คือจำนวน token · <C>.response_metadata</C> คือของค่าย</>,
          <><C>usage_metadata</C> อาจไม่มี · ใช้ <C>?.</C> เผื่อไว้</>,
          <>บท 09 ต่อด้วยคลาสของข้อความ</>,
        ]}
      />
      <Sources
        id="8-017"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/messages">LangChain: Messages</A>,
          <A href="https://console.groq.com/docs/api-reference">Groq: API reference</A>,
          <A href="https://learn.microsoft.com/en-us/dotnet/ai/conceptual/understanding-tokens">Microsoft Learn: Understand tokens</A>,
          <A href="https://github.com/langchain-ai/langchainjs">langchainjs: โค้ดของแพ็กเกจ</A>,
        ]}
      />
    </Deck>
  );
}
