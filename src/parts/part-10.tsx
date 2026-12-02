import { A, Anatomy, Bars, C, Code, Cover, Deck, Error, Example, Explain, Output, Sources, Steps, Summary } from '../components';
import { CopyVsMutate, ForgetCalls, HistoryStack } from '../visuals/part-10';
import { listings, meta, outputs, topics } from './part-10.data';

const HISTORY = 'ประวัติบทสนทนา';

export default function Part10() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="10-001"
        section="Opening"
        title={<>โมเดลไม่จำอะไรเลย</>}
        body={<>บท 09 ส่ง <C>array</C> ของข้อความได้แล้ว · บทนี้: พอถามรอบสอง โมเดลไม่รู้ว่าเราเป็นใคร เพราะมันจำอะไรไม่ได้เลย</>}
        visual={<ForgetCalls />}
      />

      <Explain
        id="10-002"
        section={HISTORY}
        topic="history"
        phase="know"
        title={<>เรียกครั้งที่สอง มันเริ่มจากศูนย์</>}
        body={<>ไม่มีอะไรค้างอยู่ที่เซิร์ฟเวอร์ · ครั้งที่สองโมเดลเห็นแค่ใบเดียวที่เราส่งไป — คำถามใหม่ ไม่มีชื่อ</>}
        visual={<ForgetCalls highlight="second" />}
      />
      <Example
        id="10-003"
        section={HISTORY}
        topic="history"
        phase="know"
        title={<>สองคำขอแยกกัน ไม่มีอะไรต่อกัน</>}
        body={<><C>example()</C> เรียก <C>invoke</C> สองครั้งแยกกัน · ครั้งที่สองได้ array ใหม่ที่มีคำถามใบเดียว</>}
        snippet="example"
        lines={[[20, 21], [24, 25]]}
        highlight={[[24, 24]]}
      />

      <Explain
        id="10-004"
        section={HISTORY}
        topic="history"
        phase="parts"
        title={<>ประวัติคือ array ที่เราถือไว้เอง</>}
        body={<>บทสนทนาคือ array ของข้อความ เก็บไว้ในตัวแปรของเรา ไม่ได้อยู่ที่โมเดล · รอบแรกมีใบเดียว รอบสองมีสามใบ</>}
        visual={<HistoryStack />}
      />
      <Anatomy
        id="10-005"
        section={HISTORY}
        topic="history"
        phase="parts"
        title={<>คำตอบของโมเดลก็เป็นข้อความอีกใบ</>}
        pieces={[
          { text: 'new', n: 1 },
          { text: ' ' },
          { text: 'AIMessage', n: 2 },
          { text: '(' },
          { text: 'first.content', n: 3 },
          { text: '),' },
        ]}
        items={[
          <><C>new</C> — สร้างข้อความใบใหม่</>,
          <><C>AIMessage</C> — ข้อความของโมเดล</>,
          <><C>first.content</C> — คำตอบของรอบแรก</>,
        ]}
      />
      <Explain
        id="10-006"
        section={HISTORY}
        topic="history"
        phase="parts"
        title={<>ส่งทั้งกองทุกครั้ง</>}
        body={<>คำถามใหม่เป็นใบสุดท้าย · ที่ส่งไปคือ array ทั้งชุด ตั้งแต่ใบแรกจนถึงใบใหม่ ไม่ใช่แค่ใบใหม่</>}
        visual={<HistoryStack highlight="sent" />}
      />
      <Explain
        id="10-007"
        section={HISTORY}
        topic="history"
        phase="parts"
        title={<>ยิ่งคุยนาน ยิ่งส่งไปมากขึ้น</>}
        body={<>ส่งทุกใบซ้ำทุกรอบ: รอบ 1 = 1 ใบ · รอบ 2 = 3 ใบ · รอบ 3 = 5 ใบ — input โตขึ้นทุกครั้ง (บท 12 นับ token · บท 33 ย่อประวัติ)</>}
        visual={<Bars bars={[{ label: 'รอบ 1', value: 1 }, { label: 'รอบ 2', value: 3 }, { label: 'รอบ 3', value: 5 }]} max={5} />}
      />

      <Code
        id="10-008"
        section={HISTORY}
        topic="history"
        phase="example"
        title={<>ของที่ให้มา: โมเดลกับคลาสสองตัว</>}
        body={<><C>model</C> สร้างไว้ตั้งแต่บท 07 · บทนี้ <C>import</C> เพิ่ม <C>AIMessage</C> มาด้วย</>}
        snippet="model"
        lines={[[11, 11], [15, 16]]}
      />
      <Example
        id="10-009"
        section={HISTORY}
        topic="history"
        phase="example"
        title={<>ตัวอย่าง: ส่งประวัติทั้งชุด</>}
        body={<>คำถามเดิม · คำตอบเดิมของโมเดล · คำถามใหม่ — เรียงกันใน array เดียว</>}
        snippet="example-history"
        lines={[[28, 32]]}
        highlight={[[30, 30]]}
      />

      <Error
        id="10-010"
        section={HISTORY}
        topic="history"
        phase="watchout"
        title={<>ลืมต่อคำตอบของโมเดล</>}
        symptom={<>รอบต่อไปโมเดลก็ยังไม่รู้ชื่อ</>}
        cause={<>ในประวัติมีแต่คำถามของเรา ไม่มีคำตอบของโมเดล</>}
        fix={<>ต่อท้ายทั้งใบคำถามและใบคำตอบ — <C>new AIMessage(reply)</C></>}
        visual={<HistoryStack missing="ai" />}
      />
      <Error
        id="10-011"
        section={HISTORY}
        topic="history"
        phase="watchout"
        title={<>แก้ array เดิมแทนที่จะสร้างใหม่</>}
        symptom={<>array ที่อื่นที่ถือใบเดียวกันเปลี่ยนตาม</>}
        cause={<><C>push</C> แก้ array ใบเดิมในที่</>}
        fix={<>คืน array ใหม่ — <C>[...history, ...]</C></>}
        visual={<CopyVsMutate />}
      />

      <Steps
        id="10-012"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/10-history/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 10</C></>,
        ]}
      />
      <Output
        id="10-013"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="10-014"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="10-015"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>โมเดลจำไม่ได้ — ส่ง array ทั้งชุดทุกครั้ง</>,
          <>ทุกรอบต่อ <C>HumanMessage</C> แล้ว <C>AIMessage</C></>,
          <>อย่าแก้ array เดิม — สร้างใหม่</>,
          <>บท 11: ความสุ่มของคำตอบ (<C>temperature</C>)</>,
        ]}
      />
      <Sources
        id="10-016"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/messages">LangChain: Messages</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/short-term-memory">LangChain: short-term memory</A>,
          <A href="https://console.groq.com/docs/api-reference">Groq: chat completions</A>,
        ]}
      />
    </Deck>
  );
}
