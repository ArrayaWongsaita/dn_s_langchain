import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary } from '../components';
import { AnswerBar, QuotaTank, ThinkingBar, TwoReasons } from '../visuals/part-13';
import { listings, meta, outputs, topics } from './part-13.data';

const CAP = 'เพดานความยาว';

export default function Part13() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="13-001"
        section="Opening"
        title={<>จำกัดความยาวคำตอบ</>}
        body={<>บท 12 นับ token · บทนี้ตั้งเพดานว่าคำตอบจะยาวได้กี่ token</>}
        visual={<AnswerBar chip={false} />}
      />
      <Objectives
        id="13-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>ตั้ง <C>maxTokens</C> ให้โมเดลได้</>,
          <>บอกได้ว่าคำตอบถูกตัดหรือจบเอง จาก <C>finish_reason</C></>,
          <>รู้ว่าเพดานที่เตี้ยเกินไปทำอะไรพัง</>,
        ]}
      />

      <Explain
        id="13-003"
        section={CAP}
        topic="max-tokens"
        phase="know"
        title={<><C>maxTokens</C> คือเพดานของคำตอบ</>}
        body={<>จำนวน token สูงสุดที่โมเดลเขียนได้ในคำตอบเดียว · นับเฉพาะคำตอบ ไม่นับคำถามของเรา</>}
        visual={<AnswerBar highlight="cap" chip={false} />}
      />
      <Explain
        id="13-004"
        section={CAP}
        topic="max-tokens"
        phase="know"
        title={<>ทุก token ที่โมเดลเขียนมีต้นทุน</>}
        body={<>คำตอบยิ่งยาวยิ่งช้าและกินโควตามาก · เพดานคือตัวเดียวที่เราคุมได้จากฝั่งเรา</>}
        visual={<QuotaTank />}
      />
      <Anatomy
        id="13-005"
        section={CAP}
        topic="max-tokens"
        phase="parts"
        title={<><C>maxTokens</C> ตั้งตอนสร้างโมเดล</>}
        body={<>เพดานนี้ติดไปกับโมเดลทุกครั้งที่เรียก</>}
        pieces={[
          { text: 'const model = ' },
          { text: 'new ChatGroq({ ', n: 1 },
          { text: 'model: "qwen/qwen3.8-27b"', n: 2 },
          { text: ', ' },
          { text: 'maxTokens: 20', n: 3 },
          { text: ' });' },
        ]}
        items={[
          <>สร้างโมเดลของ Groq</>,
          <>ชื่อโมเดลที่ใช้ตั้งแต่บท 07</>,
          <>เพดาน token ของคำตอบ — 20 ในบทนี้</>,
        ]}
      />
      <Explain
        id="13-006"
        section={CAP}
        topic="max-tokens"
        phase="parts"
        title={<>คำตอบที่ถูกตัดไม่บอกอะไรในเนื้อความ</>}
        body={<>ต้องอ่าน <C>finish_reason</C> ที่ <C>message.response_metadata</C> · ที่นั่นบอกว่าโมเดลหยุดเพราะอะไร</>}
        visual={<AnswerBar highlight="reason" />}
      />
      <Explain
        id="13-007"
        section={CAP}
        topic="max-tokens"
        phase="parts"
        title={<>สองค่าที่ต้องแยก: <C>stop</C> กับ <C>length</C></>}
        body={<>คำถามของบทนี้คือ "ตัดหรือยัง" · สองค่านี้คือคำตอบ</>}
        visual={<TwoReasons />}
      />
      <Example
        id="13-008"
        section={CAP}
        topic="max-tokens"
        phase="example"
        title={<>ตัวอย่างที่ให้มากับผลรันจริง</>}
        body={<>เพดาน 20 token สั้นกว่าเรื่องแมว · คำตอบจึงขาดกลางคำ และ <C>finish_reason</C> เป็น <C>length</C></>}
        snippet="example"
        lines={[[17, 21]]}
        highlight={[[17, 17]]}
      />
      <Error
        id="13-009"
        section={CAP}
        topic="max-tokens"
        phase="watchout"
        title={<>คำตอบที่ถูกตัดดูเหมือนตอบจบ</>}
        symptom={<>อ่านแล้วเหมือนจบ แต่ขาดกลางคำ</>}
        cause={<>ปลายคำถูกตัดที่เพดาน ไม่มีอะไรบอกในเนื้อความ</>}
        fix={<>ดู <C>finish_reason</C> ทุกครั้งก่อนเอาไปใช้</>}
        visual={<AnswerBar looksComplete />}
      />
      <Error
        id="13-010"
        section={CAP}
        topic="max-tokens"
        phase="watchout"
        title={<>โมเดลที่คิดก่อนตอบกินเพดานไปกับการคิด</>}
        symptom={<>ตั้งเตี้ยแล้วได้คำตอบสั้นมากหรือว่าง</>}
        cause={<><C>TokenMe deepseek</C> เอา token ไปคิดก่อนเขียนคำตอบ</>}
        fix={<>ตั้งให้สูงพอ (คอร์สนี้ใช้ 500)</>}
        visual={<ThinkingBar />}
      />

      <Steps
        id="13-011"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/13-max-tokens/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 13</C></>,
        ]}
      />
      <Output
        id="13-012"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="13-013"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนเหมือนกันแล้ว ข้อ 1 ผ่าน</>}
        snippet="run-solutions"
      />
      <Summary
        id="13-014"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>maxTokens</C> ตั้งเพดาน token ของคำตอบ</>,
          <><C>finish_reason</C>: <C>length</C> ถูกตัด · <C>stop</C> จบเอง</>,
          <>reasoning model กินเพดานไปกับการคิด — ตั้งสูงพอ</>,
          <>บท 14 ต่อด้วยแม่แบบคำสั่ง</>,
        ]}
        visual={<AnswerBar highlight="reason" />}
      />
      <Sources
        id="13-015"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://console.groq.com/docs/api-reference">Groq: API reference</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/messages">LangChain: finish reason</A>,
          <A href="https://docs.langchain.com/oss/javascript/integrations/chat/groq">LangChain: ChatGroq</A>,
          <A href="https://github.com/langchain-ai/langchainjs">langchainjs (GitHub)</A>,
        ]}
      />
    </Deck>
  );
}
