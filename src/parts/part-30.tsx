import {
  A, Anatomy, B, C, Code, Cover, Deck, Error, Example, Explain, Focus, Objectives, Output, Sources, Steps, Summary,
} from '../components';
import { MemoryBox, TwoThreads } from '../visuals/part-30';
import { listings, meta, outputs, topics } from './part-30.data';

const MEMORY = 'ความจำของ agent';

export default function Part30() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="30-001"
        section="Opening"
        title={<>ให้ agent จำบทสนทนา</>}
        body={<>บท 10 เราถือประวัติเองทุกครั้ง · บทนี้ agent เก็บให้ เราแค่บอกว่าคุยใน <B>thread</B> ไหน</>}
        visual={<TwoThreads />}
      />
      <Objectives
        id="30-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>ใส่ <C>checkpointer</C> ให้ agent จำได้</>,
          <>บอก thread ด้วย <C>thread_id</C> ตอน <C>invoke</C></>,
          <>รู้ว่า thread ไหนจำอะไร และเมื่อไหร่หาย</>,
        ]}
      />

      <Explain
        id="30-003"
        section={MEMORY}
        topic="memory"
        phase="know"
        title={<>agent ลืมทุกครั้งที่เรียก</>}
        body={<>ใช้ agent ตัวเดิม แต่ไม่มีอะไรถูกเก็บไว้ · รอบสองจึงเห็นแค่คำถามใหม่ใบเดียว</>}
        visual={<MemoryBox state="empty" highlight="box" />}
      />
      <Explain
        id="30-004"
        section={MEMORY}
        topic="memory"
        phase="know"
        title={<>ใส่ checkpointer แล้วมันจำได้</>}
        body={<><C>checkpointer</C> เก็บข้อความไว้หลังจบแต่ละขั้น · รอบถัดไป agent อ่านของเก่าก่อนเริ่มตอบ</>}
        visual={<MemoryBox state="stored" highlight="answer" />}
      />

      <Code
        id="30-005"
        section={MEMORY}
        topic="memory"
        phase="parts"
        title={<>สองบรรทัดที่ทำให้ agent จำได้</>}
        body={<><C>new MemorySaver()</C> สร้างกล่อง · <C>checkpointer,</C> ส่งกล่องนั้นเข้า <C>createAgent</C></>}
        snippet="example-lines"
        lines={[[18, 18], [42, 47]]}
        highlight={[[18, 18], [45, 45]]}
      />
      <Anatomy
        id="30-006"
        section={MEMORY}
        topic="memory"
        phase="parts"
        title={<>thread_id คือชื่อบทสนทนา</>}
        pieces={[
          { text: '{ ' },
          { text: 'configurable:', n: 1 },
          { text: ' { ' },
          { text: 'thread_id:', n: 2 },
          { text: ' "t1"', n: 3 },
          { text: ' } },' },
        ]}
        items={[
          <>อาร์กิวเมนต์ที่สองของ <C>invoke</C></>,
          <>ช่องที่ LangGraph อ่าน ว่า thread ไหน</>,
          <>ชื่อ thread — เราเลือกเอง</>,
        ]}
      />
      <Explain
        id="30-007"
        section={MEMORY}
        topic="memory"
        phase="parts"
        title={<>แต่ละ thread มีข้อความของตัวเอง</>}
        body={<>ถามชื่อใน t2 ก็ไม่มีอะไรให้อ่าน · thread ใหม่จึงเริ่มจากศูนย์เสมอ</>}
        visual={<TwoThreads highlight="t2" />}
      />

      <Example
        id="30-008"
        section={MEMORY}
        topic="memory"
        phase="example"
        title={<>รอบแรก บอกชื่อไว้ใน t1</>}
        body={<>ข้อความนี้ถูกเก็บลงกล่องของ t1 พร้อมคำตอบของ agent</>}
        snippet="example-t1"
        lines={[[49, 53]]}
        highlight={[[51, 51]]}
      />
      <Example
        id="30-009"
        section={MEMORY}
        topic="memory"
        phase="example"
        title={<>รอบสอง ถามใน t1 อีกครั้ง</>}
        body={<>รอบนี้ไม่ได้บอกชื่อ แต่ agent อ่านข้อความเก่าได้ จึงตอบชื่อถูก</>}
        snippet="example-t1-again"
        lines={[[55, 59]]}
        highlight={[[57, 57]]}
      />
      <Example
        id="30-010"
        section={MEMORY}
        topic="memory"
        phase="example"
        title={<>คำถามเดิม แต่อยู่คนละ thread</>}
        body={<>t2 ไม่มีข้อความเก่าให้อ่าน agent จึงไม่รู้จักชื่อ</>}
        snippet="example-t2"
        lines={[[61, 65]]}
        highlight={[[63, 63]]}
      />

      <Error
        id="30-011"
        section={MEMORY}
        topic="memory"
        phase="watchout"
        title={<>ลืมส่ง thread_id</>}
        symptom={<>error ว่า <C>missing a required &quot;thread_id&quot;</C></>}
        cause={<>มี <C>checkpointer</C> แต่ไม่ได้บอก thread</>}
        fix={<>ใส่ <C>thread_id</C> ใน <C>configurable</C> (อาร์กิวเมนต์ที่สอง)</>}
        visual={<MemoryBox state="unkeyed" />}
      />
      <Error
        id="30-012"
        section={MEMORY}
        topic="memory"
        phase="watchout"
        title={<>ใช้ thread_id เดียวกับทุกคน</>}
        symptom={<>ผู้ใช้ B เห็นชื่อของผู้ใช้ A</>}
        cause={<><C>thread_id</C> คือกุญแจของบทสนทนา ใช้ร่วมกันก็ปนกัน</>}
        fix={<>หนึ่งบทสนทนา หนึ่ง id เช่น <C>user-42</C></>}
        visual={<TwoThreads mode="mixed" />}
      />
      <Focus
        id="30-013"
        section={MEMORY}
        topic="memory"
        phase="watchout"
        title={<>MemorySaver อยู่ใน RAM</>}
        body={<>ปิดโปรแกรมหรือรีสตาร์ท กล่องก็ว่าง · จะจำข้ามรอบต้องเก็บลงฐานข้อมูล — บท 31</>}
        visual={<MemoryBox state="gone" highlight="box" />}
      />

      <Steps
        id="30-014"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/30-agent-memory/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 30</C></>,
        ]}
      />
      <Output
        id="30-015"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="30-016"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ข้อ 1 ผ่าน</>}
        snippet="run-solutions"
      />
      <Summary
        id="30-017"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>checkpointer</C> เก็บข้อความของแต่ละ thread</>,
          <><C>thread_id</C> บอกว่า <C>invoke</C> นี้คุยที่ไหน</>,
          <>บท 31: เก็บความจำลง Postgres ให้อยู่ข้ามรอบ</>,
        ]}
      />
      <Sources
        id="30-018"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/short-term-memory">LangChain: short-term memory</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/checkpointers">LangGraph: checkpointers</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/persistence">LangGraph: persistence</A>,
        ]}
      />
    </Deck>
  );
}
