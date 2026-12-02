import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary } from '../components';
import { AwaitFirst, ChunkShape, Conveyor, Count16, Timeline } from '../visuals/part-20';
import { listings, meta, outputs, topics } from './part-20.data';

const STREAM = 'ตอบทีละคำ';

export default function Part20() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="20-001"
        section="Opening"
        title={<>ตอบทีละคำ</>}
        body={<>บท 17 ต่อ chain แล้วเรียกครั้งเดียวจบ · บทนี้ให้โมเดลเขียนคำตอบมาเป็นชิ้น แล้วอ่านได้ตั้งแต่ชิ้นแรก</>}
        visual={<Timeline />}
      />
      <Objectives
        id="20-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>เรียก <C>model.stream</C> แล้วอ่านทุก chunk ได้</>,
          <>บอกได้ว่าทำไมผู้ใช้เห็นข้อความขึ้นทีละส่วน</>,
          <>รู้ว่า chunk ที่ <C>.content</C> ว่างไม่ใช่ error</>,
        ]}
      />

      <Explain
        id="20-003"
        section={STREAM}
        topic="stream"
        phase="know"
        title={<>รอทั้งก้อน หรือรับทีละชิ้น</>}
        body={<><C>invoke</C> รอจนโมเดลเขียนจบแล้วคืนข้อความทั้งก้อน · <C>stream</C> คืนชิ้นเล็กๆ ที่เรียกว่า chunk ระหว่างที่มันยังเขียนอยู่</>}
        visual={<Timeline highlight="chunk" />}
      />
      <Explain
        id="20-004"
        section={STREAM}
        topic="stream"
        phase="know"
        title={<><C>model.stream</C> ให้ของที่หยิบทีละชิ้น</>}
        body={<>เรียกด้วยคำถามเหมือน <C>invoke</C> แต่ผลที่ได้ยังไม่ใช่ข้อความ: เป็นของที่หยิบได้ทีละชิ้น</>}
        visual={<Timeline highlight="stream" />}
      />

      <Anatomy
        id="20-005"
        section={STREAM}
        topic="stream"
        phase="parts"
        title={<>หนึ่งบรรทัด แยกได้สี่ส่วน</>}
        pieces={[
          { text: 'const stream = ' },
          { text: 'await ', n: 1 },
          { text: 'model', n: 2 },
          { text: '.stream(', n: 3 },
          { text: '"นับ 1 ถึง 5"', n: 4 },
          { text: ');' },
        ]}
        items={[
          <><C>await</C> รอจน stream มาถึงก่อน</>,
          <><C>model</C> ตัวเดิมของบท 07</>,
          <><C>.stream(</C> เมธอดที่ขอคำตอบเป็นชิ้น</>,
          <>คำถามเดียวกับที่ <C>invoke</C> รับ</>,
        ]}
      />
      <Explain
        id="20-006"
        section={STREAM}
        topic="stream"
        phase="parts"
        title={<>หนึ่ง chunk คือ <C>AIMessageChunk</C></>}
        body={<><C>.content</C> เก็บข้อความส่วนที่เพิ่งมาถึง · ชิ้นเดียวจึงสั้นมาก และชิ้นต่อกันเป็นคำตอบเต็ม</>}
        visual={<ChunkShape />}
      />
      <Explain
        id="20-007"
        section={STREAM}
        topic="stream"
        phase="parts"
        title={<><C>for await</C> หยิบทีละใบจนจบ</>}
        body={<>แต่ละรอบได้ chunk หนึ่งใบ · วนจนไม่มีใบใหม่ แล้วออกจากลูปเอง</>}
        visual={<Conveyor />}
      />

      <Example
        id="20-008"
        section={STREAM}
        topic="stream"
        phase="example"
        title={<><C>example()</C> รันจริง: 16 chunk</>}
        body={<>พิมพ์ทุก chunk ทันทีที่มาถึง · คำตอบ 1, 2, 3, 4, 5 มาจาก 16 ชิ้น</>}
        snippet="example"
        lines={[[19, 26]]}
        highlight={[[22, 22]]}
      />
      <Explain
        id="20-009"
        section={STREAM}
        topic="stream"
        phase="example"
        title={<>16 chunk ไม่เท่ากับ 5 คำ</>}
        body={<>โมเดลไม่ได้ส่งมาทีละคำ · ตัวเลข 5 ตัวมาจาก 16 ชิ้น ชิ้นหนึ่งอาจเป็นหลายตัว หรือมีแต่ข้อมูลกำกับ</>}
        visual={<Count16 />}
      />

      <Error
        id="20-010"
        section={STREAM}
        topic="stream"
        phase="watchout"
        title={<><C>for await</C> ต้องอยู่ใน <C>async</C></>}
        symptom={<>TypeError … is not async iterable</>}
        cause={<>ลืม <C>await</C> หน้า <C>model.stream</C></>}
        fix={<><C>await</C> ก่อน แล้วอยู่ในฟังก์ชัน <C>async</C></>}
        visual={<AwaitFirst />}
      />
      <Error
        id="20-011"
        section={STREAM}
        topic="stream"
        phase="watchout"
        title={<>chunk ที่ <C>.content</C> ว่างไม่ใช่ error</>}
        symptom={<>เห็น chunk ว่างแล้วนึกว่า stream พัง</>}
        cause={<>ใบสุดท้ายของ Groq มีแค่ <C>response_metadata</C></>}
        fix={<>ข้ามใบว่างไป ไม่ใช่ error</>}
        visual={<Conveyor highlight="empty" />}
      />

      <Steps
        id="20-012"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/20-stream/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 20</C></>,
        ]}
      />
      <Output
        id="20-013"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="20-014"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนโค้ดครบแล้ว ข้อ 1 ผ่าน</>}
        snippet="run-solutions"
      />
      <Summary
        id="20-015"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>stream</C> คืนชิ้นระหว่างที่โมเดลยังเขียน</>,
          <><C>model.stream</C> คืนของที่ <C>for await</C> หยิบได้</>,
          <>chunk ที่ <C>.content</C> ว่างไม่ใช่ error</>,
          <>บท 21: สลับผู้ให้บริการ</>,
        ]}
      />
      <Sources
        id="20-016"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/models">LangChain: models — streaming</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/streaming">LangChain: streaming</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for-await...of">MDN: for await...of</A>,
          <A href="https://console.groq.com/docs/api-reference">Groq: API reference</A>,
        ]}
      />
    </Deck>
  );
}
