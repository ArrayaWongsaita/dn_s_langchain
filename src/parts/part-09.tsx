import { A, Anatomy, C, Code, Cover, Deck, Error, Example, Explain, Output, Sources, Steps, Summary } from '../components';
import { BareString, MessageClasses, MessageInside, PlainVsClass, RequestShape } from '../visuals/part-09';
import { listings, meta, outputs, topics } from './part-09.data';

const MESSAGES = 'ข้อความแบบคลาส';

export default function Part09() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="9-001"
        section="Opening"
        title={<>คลาสของข้อความ</>}
        body={<>บท 03 เราเขียน <C>{'{ role, content }'}</C> เองด้วยมือ · บทนี้ใช้คลาสที่ LangChain เตรียมไว้ — ข้อความแต่ละแบบมีคลาสของมัน</>}
        visual={<MessageClasses />}
      />

      <Explain
        id="9-002"
        section={MESSAGES}
        topic="messages"
        phase="know"
        title={<>ส่งเข้า <C>invoke</C> เป็น array ของข้อความ</>}
        body={<>สองใบที่คลาสต่างกัน กลายเป็นสอง object ที่มี <C>role</C> ต่างกันใน JSON ที่ส่งไปจริง</>}
        visual={<RequestShape />}
      />
      <Explain
        id="9-003"
        section={MESSAGES}
        topic="messages"
        phase="know"
        title={<>ข้างในข้อความหนึ่งใบ: <C>type</C> กับ <C>content</C></>}
        body={<>คลาสเป็นตัวกำหนด <C>type</C> · <C>content</C> คือข้อความที่ส่ง · <C>HumanMessage</C> ได้ <C>&quot;human&quot;</C></>}
        visual={<MessageInside />}
      />

      <Explain
        id="9-004"
        section={MESSAGES}
        topic="messages"
        phase="parts"
        title={<><C>SystemMessage</C> คือ role system</>}
        body={<>คำสั่งเรื่องพฤติกรรม เหมือน <C>role: &quot;system&quot;</C> ในบท 03 · เขียนข้อความลงในวงเล็บได้เลย</>}
        visual={<MessageClasses highlight="system" />}
      />
      <Explain
        id="9-005"
        section={MESSAGES}
        topic="messages"
        phase="parts"
        title={<><C>HumanMessage</C> คือ role user</>}
        body={<>คำพูดของคน เหมือน <C>role: &quot;user&quot;</C> ในบท 03 · ข้อความที่คนพิมพ์ถาม</>}
        visual={<MessageClasses highlight="user" />}
      />
      <Anatomy
        id="9-006"
        section={MESSAGES}
        topic="messages"
        phase="parts"
        title={<>สร้างข้อความด้วย <C>new</C> + ชื่อคลาส</>}
        body={<>เหมือน <C>new Date()</C> ที่คุ้นเคย</>}
        pieces={[
          { text: 'const m = ' },
          { text: 'new', n: 1 },
          { text: ' HumanMessage', n: 2 },
          { text: '(' },
          { text: '"ฟ้าสีอะไร"', n: 3 },
          { text: ');' },
        ]}
        items={[
          <><C>new</C> — สร้าง object จากคลาส</>,
          <>ชื่อคลาส = ชนิดของข้อความ</>,
          <>ข้อความที่จะส่ง</>,
        ]}
      />

      <Explain
        id="9-007"
        section={MESSAGES}
        topic="messages"
        phase="parts"
        title={<>หลายใบอยู่ใน array เดียว</>}
        body={<>ส่งทั้ง array เข้า <C>model.invoke()</C> · ลำดับใน array คือลำดับที่โมเดลอ่าน</>}
        visual={<RequestShape highlight="in" />}
      />
      <Explain
        id="9-008"
        section={MESSAGES}
        topic="messages"
        phase="parts"
        title={<>ส่ง string เดี่ยว = <C>HumanMessage</C> หนึ่งใบ</>}
        body={<>บท 07 ส่ง string ตรง ๆ ได้ · LangChain ห่อให้เป็นข้อความของคนให้เอง จึงไม่มี system</>}
        visual={<BareString />}
      />

      <Code
        id="9-009"
        section={MESSAGES}
        topic="messages"
        phase="example"
        title={<>ของที่ให้มา: สองคลาสกับโมเดล</>}
        body={<>import สองคลาสจาก <C>@langchain/core/messages</C> · <C>model</C> สร้างไว้ตั้งแต่บท 07 ไม่ต้องแก้</>}
        snippet="model"
        lines={[[11, 11], [15, 16]]}
      />
      <Example
        id="9-010"
        section={MESSAGES}
        topic="messages"
        phase="example"
        title={<><C>example()</C>: สองใบใน array เดียว</>}
        body={<><C>system</C> สั่งให้ตอบอังกฤษ · <C>human</C> ถามว่าฟ้าสีอะไร</>}
        snippet="example"
        lines={[[20, 24]]}
        highlight={[[21, 22]]}
      />

      <Error
        id="9-011"
        section={MESSAGES}
        topic="messages"
        phase="watchout"
        title={<>วาง <C>SystemMessage</C> ไว้ล่างสุด</>}
        symptom={<>โมเดลตอบเหมือนไม่มีคำสั่งนั้น</>}
        cause={<>array เรียงตามที่เขียน ใบแรกถูกอ่านก่อน</>}
        fix={<>วาง <C>SystemMessage</C> ไว้บนสุด</>}
        visual={<RequestShape wrong="order" />}
      />
      <Error
        id="9-012"
        section={MESSAGES}
        topic="messages"
        phase="watchout"
        title={<>object ธรรมดาก็ได้ แต่คอร์สใช้คลาส</>}
        symptom={<>ไม่มี error เตือน</>}
        cause={<><C>LangChain</C> แปลง <C>{'{ role, content }'}</C> ให้เอง</>}
        fix={<>ใช้คลาส — อ่านออกว่าเป็นข้อความแบบไหน</>}
        visual={<PlainVsClass />}
      />

      <Steps
        id="9-013"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/09-messages/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 09</C></>,
        ]}
      />
      <Output
        id="9-014"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="9-015"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="9-016"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>SystemMessage</C> = system · <C>HumanMessage</C> = user</>,
          <>array ของข้อความ → <C>{'{ role, content }'}</C></>,
          <>string เดี่ยว = <C>HumanMessage</C> หนึ่งใบ</>,
          <>บท 10: ประวัติแชท</>,
        ]}
      />
      <Sources
        id="9-017"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/messages">LangChain: Messages</A>,
          <A href="https://reference.langchain.com/javascript/langchain-core/messages">@langchain/core: messages</A>,
          <A href="https://console.groq.com/docs/api-reference">Groq: API reference</A>,
        ]}
      />
    </Deck>
  );
}
