import { A, B, C, Code, Cover, Deck, Error, Example, Explain, Output, Sources, Steps, Summary } from '../components';
import { ChainGrows, ChainShape, StepsVsChain } from '../visuals/part-17';
import { listings, meta, outputs, topics } from './part-17.data';

const CHAIN = 'ต่อเป็น chain';

export default function Part17() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="17-001"
        section="Opening"
        title={<>ต่อเป็น chain</>}
        body={<>บท 14 เติมแม่แบบ · บท 07 เรียกโมเดล · บท 16 แปลงเป็น <C>string</C> — บทนี้ต่อสามขั้นเป็นสายเดียว แล้วเรียกครั้งเดียว</>}
        visual={<ChainShape />}
      />

      <Explain
        id="17-002"
        section={CHAIN}
        topic="chain"
        phase="know"
        title={<>แต่ละขั้นรับของอย่างหนึ่ง คืนของอีกอย่าง</>}
        body={<>แม่แบบรับค่าของเรา คืน <C>messages</C> · โมเดลรับ <C>messages</C> คืน <C>AIMessage</C> · parser รับ <C>AIMessage</C> คืน <C>string</C></>}
        visual={<ChainShape highlight="shapes" />}
      />
      <Explain
        id="17-003"
        section={CHAIN}
        topic="chain"
        phase="know"
        title={<><C>.pipe</C> ต่อขั้นหนึ่งเข้ากับอีกขั้น</>}
        body={<>ผลของขั้นซ้ายกลายเป็นของเข้าของขั้นขวา · ต่อครบสามขั้นได้ <B>chain</B> สายเดียว</>}
        visual={<ChainShape highlight="pipe" />}
      />

      <Explain
        id="17-004"
        section={CHAIN}
        topic="chain"
        phase="parts"
        title={<>ขั้นแรก: แม่แบบเติมค่าที่เราส่งไป</>}
        body={<>ส่ง <C>{'{ language, text }'}</C> เข้าไป ได้ข้อความ 2 ใบ (system กับ human) ที่เติมค่าแล้ว</>}
        visual={<ChainShape highlight="prompt" />}
      />
      <Explain
        id="17-005"
        section={CHAIN}
        topic="chain"
        phase="parts"
        title={<>ขั้นกลาง: โมเดลอ่านข้อความแล้วตอบ</>}
        body={<><C>messages</C> เข้าไป <C>AIMessage</C> ออกมา · ขั้นนี้ช้าที่สุดเพราะต้องรอเซิร์ฟเวอร์ของ Groq</>}
        visual={<ChainShape highlight="model" />}
      />
      <Explain
        id="17-006"
        section={CHAIN}
        topic="chain"
        phase="parts"
        title={<>ขั้นสุดท้าย: parser ดึงข้อความออกมา</>}
        body={<><C>AIMessage</C> เข้าไป <C>string</C> ออกมา · ปลายสายจึงเป็นข้อความธรรมดาที่เอาไปใช้ต่อได้</>}
        visual={<ChainShape highlight="parser" />}
      />
      <Explain
        id="17-007"
        section={CHAIN}
        topic="chain"
        phase="parts"
        title={<>ทั้งสายก็เป็น Runnable ตัวหนึ่ง</>}
        body={<>ขั้นที่รับค่าแล้วคืนค่าได้ เรียก Runnable · chain ทั้งสายเป็นแบบนั้น: เรียก <C>invoke</C> ครั้งเดียวได้ และ <C>.pipe</C> ต่อได้อีก</>}
        visual={<ChainGrows />}
      />

      <Explain
        id="17-008"
        section={CHAIN}
        topic="chain"
        phase="example"
        title={<>สามบรรทัดที่เขียนเอง กับ chain หนึ่งสาย</>}
        body={<>ตัวอย่างในไฟล์เขียนสามขั้นแยกกัน · chain ทำสามขั้นนั้นให้ในการเรียกครั้งเดียว</>}
        visual={<StepsVsChain />}
      />
      <Code
        id="17-009"
        section={CHAIN}
        topic="chain"
        phase="example"
        title={<>ของที่ให้มา: prompt กับ model</>}
        body={<><C>prompt</C> มีสองช่อง <C>{'{language}'}</C> กับ <C>{'{text}'}</C> · <C>model</C> คือตัวเดิมของบท 07 — สองตัวนี้คือปลายสาย</>}
        snippet="given"
        lines={[[17, 17], [19, 23]]}
      />
      <Example
        id="17-010"
        section={CHAIN}
        topic="chain"
        phase="example"
        title={<><C>example()</C> รันจริง: ได้คำแปลออกมา</>}
        body={<>สามขั้นเรียกด้วยมือแล้วพิมพ์ผล · ค่าที่ส่งเข้าคือ <C>language</C> กับ <C>text</C></>}
        snippet="example"
        lines={[[26, 26], [28, 31]]}
        highlight={[[31, 31]]}
      />

      <Error
        id="17-011"
        section={CHAIN}
        topic="chain"
        phase="watchout"
        title={<>ส่งค่าไม่ครบหรือชื่อไม่ตรง</>}
        symptom={<>ขึ้น error ทันที ยังไม่ทันเรียกโมเดล</>}
        cause={<>ส่ง <C>{'{ text }'}</C> แต่แม่แบบมีช่อง <C>language</C> ด้วย</>}
        fix={<>ส่ง key ให้ครบและตรงชื่อช่องเป๊ะ</>}
        visual={<ChainShape wrong="missing" />}
      />
      <Error
        id="17-012"
        section={CHAIN}
        topic="chain"
        phase="watchout"
        title={<>สลับที่ตัวแปลงกับโมเดล</>}
        symptom={<><C>TypeError</C> ที่อ่านไม่รู้เรื่อง</>}
        cause={<>ตัวแปลงได้ <C>messages</C> ซึ่งไม่ใช่ <C>AIMessage</C></>}
        fix={<>เรียงตามทางที่ข้อมูลไหล: <C>prompt</C> → <C>model</C> → <C>parser</C></>}
        visual={<ChainShape wrong="order" />}
      />

      <Steps
        id="17-013"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/17-chain-pipe/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 17</C></>,
        ]}
      />
      <Output
        id="17-014"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="17-015"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ข้อ 1 ผ่าน</>}
        snippet="run-solutions"
      />
      <Summary
        id="17-016"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>.pipe</C> ต่อสามขั้นเป็นสายเดียว</>,
          <>เรียก <C>invoke</C> ครั้งเดียวด้วยค่าของแม่แบบ</>,
          <>ค่าไม่ครบหรือลำดับผิด → error ทันที</>,
          <>บท 18: คำตอบเป็น object ด้วย zod</>,
        ]}
      />
      <Sources
        id="17-017"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://reference.langchain.com/javascript/langchain-core/runnables/Runnable">LangChain: Runnable (pipe)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-core/runnables/RunnableSequence">LangChain: RunnableSequence</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/errors/INVALID_PROMPT_INPUT/">LangChain: errors — INVALID_PROMPT_INPUT</A>,
          <A href="https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate">LangChain: ChatPromptTemplate</A>,
        ]}
      />
    </Deck>
  );
}
