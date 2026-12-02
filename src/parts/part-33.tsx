import { A, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Steps, Summary } from '../components';
import { CountBars, Knobs, MessageFold, TokenCurve } from '../visuals/part-33';
import { listings, meta, outputs, topics } from './part-33.data';

const SUMMARIZE = 'การย่อประวัติ';

export default function Part33() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="33-001"
        section="Opening"
        title={<>ย่อบทสนทนายาว</>}
        body={<>บท 30 ให้ agent จำได้แล้ว · บทนี้ทำให้มันจำแบบสั้นลง: ย่อของเก่าเป็นใบเดียว เก็บของล่าสุดไว้</>}
        visual={<MessageFold />}
      />

      <Explain
        id="33-002"
        section={SUMMARIZE}
        topic="summarize"
        phase="know"
        title={<>ยิ่งคุยนาน state ยิ่งยาว</>}
        body={<>ทุกเทิร์นเพิ่ม 2 ข้อความ · บท 12: ข้อความยิ่งมาก token ยิ่งมาก และโมเดลมีเพดานบริบท</>}
        visual={<MessageFold highlight="old" />}
      />
      <Explain
        id="33-003"
        section={SUMMARIZE}
        topic="summarize"
        phase="know"
        title={<>ของเก่าถูกย่อเป็นใบเดียว</>}
        body={<><C>summarizationMiddleware</C> ให้โมเดลเขียนสรุปของเก่า แล้วแทนที่ด้วยใบเดียว · ใบล่าสุดยังอยู่ครบ</>}
        visual={<MessageFold highlight="summary" />}
      />

      <Code
        id="33-004"
        section={SUMMARIZE}
        topic="summarize"
        phase="parts"
        title={<>เพิ่มหนึ่งบรรทัดใน middleware array</>}
        body={<><C>summarizationMiddleware({'{...}'})</C> คืน middleware หนึ่งตัว ใส่ใน array เหมือนบท 32</>}
        snippet="example"
        lines={[[38, 44]]}
        highlight={[[39, 39]]}
      />
      <Explain
        id="33-005"
        section={SUMMARIZE}
        topic="summarize"
        phase="parts"
        title={<>model คือโมเดลที่เขียนสรุป</>}
        body={<>ไม่ใช่โมเดลที่ตอบผู้ใช้ · มันถูกเรียกอีกครั้งเพื่อย่อของเก่า (ใช้ตัวเดียวกันก็ได้)</>}
        visual={<MessageFold highlight="model" />}
      />
      <Explain
        id="33-006"
        section={SUMMARIZE}
        topic="summarize"
        phase="parts"
        title={<>trigger: เริ่มย่อเมื่อไหร่</>}
        body={<>ก่อนเรียกโมเดลทุกครั้ง middleware นับข้อความ · ถึง 4 ข้อความแล้วจึงย่อ (นับเป็น token ก็ได้)</>}
        visual={<Knobs highlight="trigger" />}
      />
      <Explain
        id="33-007"
        section={SUMMARIZE}
        topic="summarize"
        phase="parts"
        title={<>keep: เก็บใบล่าสุดกี่ใบ</>}
        body={<>ใบล่าสุด 3 ใบไม่ถูกแตะ · ที่เหลือถูกรวมเป็นใบเดียว (ไม่ตั้งค่า = เก็บ 20)</>}
        visual={<Knobs highlight="keep" />}
      />

      <Example
        id="33-008"
        section={SUMMARIZE}
        topic="summarize"
        phase="example"
        title={<>คุย 4 รอบ แล้วนับของจริง</>}
        body={<><C>example()</C> ตั้ง trigger 4 · keep 3 แล้วถาม 4 รอบ จากนั้นอ่าน state มาดู</>}
        snippet="example"
        lines={[[47, 48], [52, 53]]}
      />
      <Explain
        id="33-009"
        section={SUMMARIZE}
        topic="summarize"
        phase="example"
        title={<>8 ข้อความที่ส่งไป เหลือ 5 ใน state</>}
        body={<>ใบแรกคือใบสรุป · อีก 4 ใบคือของล่าสุด (3 ใบที่ <C>keep</C> ไว้ บวกคำตอบใหม่อีก 1)</>}
        visual={<CountBars />}
      />
      <Output
        id="33-010"
        section={SUMMARIZE}
        topic="summarize"
        phase="example"
        title={<>ข้อความแรกใน state คือใบสรุป</>}
        body={<>ขึ้นต้นด้วยประโยคที่ middleware ใส่ให้ · ข้างในมีชื่อที่เราบอกไว้ตั้งแต่รอบแรก</>}
        snippet="summary-text"
      />
      <Compare
        id="33-011"
        section={SUMMARIZE}
        topic="summarize"
        phase="example"
        title={<>บทสนทนายาว: token ไม่โตขึ้นตลอด</>}
        left={<>ไม่มีย่อ: ทุกเทิร์นเพิ่มขึ้นตลอด</>}
        right={<>มีย่อ: ขึ้นถึงเกณฑ์แล้วถูกตัดลง</>}
        takeaway={<>ภาพประกอบ ไม่ใช่ผลรัน</>}
        visual={<TokenCurve />}
      />

      <Error
        id="33-012"
        section={SUMMARIZE}
        topic="summarize"
        phase="watchout"
        title={<>รายละเอียดเก่าหายไปกับสรุป</>}
        symptom={<>agent ลืมสิ่งที่คุยไว้หลายรอบก่อน</>}
        cause={<>สรุปคือการเลือกเก็บ · ใบเก่าที่ถูกย่ออ่านไม่ได้อีก</>}
        fix={<>เพิ่ม <C>keep</C> หรือ <C>trigger</C> ถ้าอยากได้รายละเอียด</>}
        visual={<MessageFold highlight="lossy" />}
      />
      <Error
        id="33-013"
        section={SUMMARIZE}
        topic="summarize"
        phase="watchout"
        title={<>การย่อกินโมเดลเพิ่มหนึ่งครั้ง</>}
        symptom={<>ค่าใช้จ่ายและเวลารอเพิ่มขึ้น</>}
        cause={<>ให้โมเดลเขียนสรุป · จึงมีคำขอเพิ่มหนึ่งครั้ง</>}
        fix={<>ตั้ง <C>trigger</C> ให้ไม่ถี่เกินไป หรือใช้โมเดลเล็กราคาถูก</>}
        visual={<MessageFold highlight="cost" />}
      />

      <Steps
        id="33-014"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/33-summarization/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 33</C></>,
        ]}
      />
      <Output
        id="33-015"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="33-016"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนเหมือนกันแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="33-017"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>summarizationMiddleware</C> ย่อของเก่าเป็นใบเดียว เก็บใบล่าสุดไว้</>,
          <><C>trigger</C> = เริ่มย่อเมื่อไหร่ · <C>keep</C> = เก็บกี่ใบ</>,
          <>บท 34: ให้คนอนุมัติก่อนเรียกเครื่องมือ</>,
        ]}
      />
      <Sources
        id="33-018"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/built-in">LangChain: prebuilt middleware — Summarization</A>,
          <A href="https://reference.langchain.com/javascript/langchain/index/summarizationMiddleware">LangChain reference: summarizationMiddleware</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/short-term-memory">LangChain: short-term memory</A>,
        ]}
      />
    </Deck>
  );
}
