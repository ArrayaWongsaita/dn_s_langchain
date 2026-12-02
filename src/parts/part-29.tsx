import { A, Anatomy, C, Code, Cover, Deck, Error, Example, Explain, Focus, Objectives, Output, Sources, Steps, Summary } from '../components';
import { AgentLoop, FieldVague, ResultState, TwoPlaces, WhoReads } from '../visuals/part-29';
import { listings, meta, outputs, topics } from './part-29.data';

const OBJECT = 'คำตอบสุดท้ายเป็น object';

export default function Part29() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="29-001"
        section="Opening"
        title={<>agent ตอบเป็น object</>}
        body={<>บท 27–28: agent วนใช้เครื่องมือแล้วตอบเป็นข้อความ · บทนี้ให้มันตอบเป็น object ตาม schema ที่เรากำหนด</>}
        visual={<AgentLoop />}
      />
      <Objectives
        id="29-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>ใส่ <C>responseFormat</C> เป็น zod schema ให้ <C>createAgent</C></>,
          <>อ่าน <C>result.structuredResponse</C> ได้ตรงๆ</>,
          <>บอกได้ว่าเมื่อไหร่ควรใช้แบบนี้</>,
        ]}
      />
      <Focus
        id="29-003"
        section="Opening"
        title={<>โค้ดอื่นเป็นคนอ่านคำตอบ</>}
        body={<>ข้อความต้องแกะเองก่อนเอาไปใส่ DB หรือส่งต่อ API · object ใช้ได้ทันที</>}
        visual={<WhoReads />}
      />

      <Explain
        id="29-004"
        section={OBJECT}
        topic="object"
        phase="know"
        title={<>ตอนจบมีประตูให้เติม schema</>}
        body={<>หลังเครื่องมือเสร็จ โมเดลถูกเรียกอีกครั้งให้เติมค่าตาม schema แล้ววงจรจึงจบด้วย object</>}
        visual={<AgentLoop highlight="gate" />}
      />
      <Explain
        id="29-005"
        section={OBJECT}
        topic="object"
        phase="know"
        title={<>schema ตัวเดียวกับบท 19 แค่ย้ายที่</>}
        body={<>บท 19 ผูก schema กับโมเดล · บทนี้ผูกกับ agent — ทั้งคู่ได้ object เหมือนกัน</>}
        visual={<TwoPlaces />}
      />

      <Code
        id="29-006"
        section={OBJECT}
        topic="object"
        phase="parts"
        title={<>เพิ่มอีก key ในตัวเลือกของ createAgent</>}
        body={<><C>responseFormat</C> รับ schema ของคำตอบสุดท้าย ต่อจาก <C>model</C> กับ <C>tools</C></>}
        snippet="example-call"
        lines={[[37, 41]]}
        highlight={[[40, 40]]}
      />
      <Explain
        id="29-007"
        section={OBJECT}
        topic="object"
        phase="parts"
        title={<>ผลที่ได้มีสองส่วน</>}
        body={<><C>messages</C> เหมือนเดิม และ <C>structuredResponse</C> เป็น object ที่อ่านได้ตรงๆ · ถ้าไม่ได้ตั้ง <C>responseFormat</C> มันจะเป็น <C>undefined</C></>}
        visual={<ResultState highlight="after" />}
      />
      <Anatomy
        id="29-008"
        section={OBJECT}
        topic="object"
        phase="parts"
        title={<>อ่าน field ที่ต้องการได้ตรงๆ</>}
        pieces={[
          { text: 'const sum = ' },
          { text: 'result', n: 1 },
          { text: '.' },
          { text: 'structuredResponse', n: 2 },
          { text: '?.' },
          { text: 'result', n: 3 },
          { text: ';' },
        ]}
        items={[
          <>state ที่ <C>agent.invoke</C> คืนมา</>,
          <>object ที่ได้ตาม schema</>,
          <>field ของเรา ชนิด number</>,
        ]}
      />

      <Example
        id="29-009"
        section={OBJECT}
        topic="object"
        phase="example"
        title={<>ของจริง: เรียกครั้งเดียว ได้ object</>}
        body={<><C>result</C> เป็น number จริง ไม่ใช่ <C>&quot;42&quot;</C></>}
        snippet="example"
        lines={[[43, 48]]}
      />

      <Error
        id="29-010"
        section={OBJECT}
        topic="object"
        phase="watchout"
        title={<>ขอค่าที่ agent ไม่มีทางรู้</>}
        symptom={<>schema ผ่าน แต่ค่าเป็นการเดา</>}
        cause={<>schema ตรวจแค่ว่ามีช่องและชนิดถูก</>}
        fix={<>ถามเฉพาะสิ่งที่เครื่องมือกับคำถามให้มาถึง</>}
        visual={<AgentLoop wrong />}
      />
      <Error
        id="29-011"
        section={OBJECT}
        topic="object"
        phase="watchout"
        title={<><C>.describe</C> ไม่ชัด ค่าไปลงผิดช่อง</>}
        symptom={<>ได้ <C>result: 12</C> แทน 42</>}
        cause={<>ไม่ได้บอกว่า field นั้นเก็บอะไร</>}
        fix={<>เติม <C>.describe</C> ให้บอกความหมายของค่า</>}
        visual={<FieldVague />}
      />

      <Steps
        id="29-012"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/29-agent-structured-output/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 29</C></>,
        ]}
      />
      <Output
        id="29-013"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="29-014"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>ข้อ 1 เขียน schema กับ <C>responseFormat</C> ครบแล้ว</>}
        snippet="run-solutions"
      />
      <Summary
        id="29-015"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>responseFormat</C> รับ schema ของคำตอบ</>,
          <>อ่านค่าได้จาก <C>result.structuredResponse</C></>,
          <>ใช้เมื่อโค้ดอื่นอ่าน · <C>.describe</C> ต้องชัด</>,
          <>บท 30: agent จำบทสนทนา</>,
        ]}
      />
      <Sources
        id="29-016"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/structured-output">LangChain: structured output</A>,
          <A href="https://reference.langchain.com/javascript/langchain/index/createAgent">LangChain reference: createAgent</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/agents">LangChain: agents</A>,
          <A href="https://zod.dev/metadata">zod: metadata (.describe)</A>,
        ]}
      />
    </Deck>
  );
}
