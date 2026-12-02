import { A, Anatomy, B, C, Code, Cover, Deck, Error, Example, Explain, Output, Sources, Steps, Summary } from '../components';
import { NewCall, OtherParsers, ParserPipe, WhyParser } from '../visuals/part-16';
import { listings, meta, outputs, topics } from './part-16.data';

const PARSER = 'แปลงคำตอบเป็นข้อความ';

export default function Part16() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="16-001"
        section="Opening"
        title={<>แปลงคำตอบเป็นข้อความ</>}
        body={<>โมเดลตอบกลับมาเป็น object ที่ห่อข้อความไว้ · บทนี้แปลงมันให้เป็น string ธรรมดา</>}
        visual={<ParserPipe />}
      />

      <Explain
        id="16-002"
        section={PARSER}
        topic="parser"
        phase="know"
        title={<>ผลของ <C>invoke</C> ยังเป็น object อยู่</>}
        body={<>โมเดลตอบมาเป็น <C>AIMessage</C> · ข้อความจริงอยู่ข้างใน <C>.content</C> · ทั้งก้อนเอาไปใช้เป็น string ไม่ได้</>}
        visual={<ParserPipe highlight="message" />}
      />
      <Explain
        id="16-003"
        section={PARSER}
        topic="parser"
        phase="know"
        title={<>parser ดึงข้อความข้างในออกมา</>}
        body={<><C>StringOutputParser</C> รับ <C>AIMessage</C> แล้วคืนข้อความธรรมดา · ตัวแปลงแบบนี้เรียก <B>output parser</B></>}
        visual={<ParserPipe highlight="parser" />}
      />
      <Explain
        id="16-004"
        section={PARSER}
        topic="parser"
        phase="know"
        title={<>ทำไมไม่ใช้ <C>.content</C> ไปเลย</>}
        body={<><C>.content</C> ก็ได้ string เหมือนกัน · แต่ parser เป็นชิ้นที่สลับตัวได้ และบท 17 เอาต่อเป็น chain ได้</>}
        visual={<WhyParser />}
      />
      <Explain
        id="16-005"
        section={PARSER}
        topic="parser"
        phase="know"
        title={<>ตัวแปลงมีหลายแบบ ไม่ใช่ตัวเดียว</>}
        body={<>ตัวนี้ให้ string · บท 18–19 มีตัวที่ให้ object ตามรูปร่างที่เราสั่ง</>}
        visual={<OtherParsers />}
      />

      <Anatomy
        id="16-006"
        section={PARSER}
        topic="parser"
        phase="parts"
        title={<>บรรทัดจริงตัดออกเป็นสามท่อน</>}
        pieces={[
          { text: 'const text = ' },
          { text: 'await ', n: 1 },
          { text: 'new StringOutputParser()', n: 2 },
          { text: '.invoke(message)', n: 3 },
          { text: ';' },
        ]}
        items={[
          <><C>await</C> รอผลที่ยังมาไม่ถึง</>,
          <><C>new StringOutputParser()</C> สร้างตัวแปลงหนึ่งตัว</>,
          <><C>.invoke(message)</C> ส่งผลของโมเดลเข้าไป ได้ string</>,
        ]}
      />
      <Explain
        id="16-007"
        section={PARSER}
        topic="parser"
        phase="parts"
        title={<>ผลที่ได้เป็น string เอาไปใช้ต่อได้เลย</>}
        body={<>ผลออกมาเป็นข้อความธรรมดา ไม่ใช่ object · เอาไปแสดงบนหน้าจอหรือเก็บลง DB ได้เลย</>}
        visual={<ParserPipe highlight="text" />}
      />

      <Code
        id="16-008"
        section={PARSER}
        topic="parser"
        phase="example"
        title={<>ของที่ให้มา: import กับโมเดล</>}
        body={<>ตัวแปลงมาจาก <C>@langchain/core/output_parsers</C> · โมเดลตัวเดิมของบท 07</>}
        snippet="given"
        lines={[[11, 11], [16, 16]]}
      />
      <Example
        id="16-009"
        section={PARSER}
        topic="parser"
        phase="example"
        title={<>ก่อนแปลงเป็น object หลังแปลงเป็น string</>}
        body={<>พิมพ์ <C>typeof</C> สองครั้ง · ข้อความที่ได้คือ <C>hi</C></>}
        snippet="example"
        lines={[[18, 24]]}
        highlight={[[22, 22]]}
      />

      <Error
        id="16-010"
        section={PARSER}
        topic="parser"
        phase="watchout"
        title={<>เรียกคลาสโดยไม่มี <C>new</C></>}
        symptom={<>ขึ้น <C>TypeError</C> ทันที</>}
        cause={<>เรียกคลาสเหมือนเรียกฟังก์ชัน</>}
        fix={<>เติม <C>new</C> ข้างหน้าคลาส</>}
        visual={<NewCall />}
      />
      <Error
        id="16-011"
        section={PARSER}
        topic="parser"
        phase="watchout"
        title={<>ส่งคำถามของเราเข้าตัวแปลง</>}
        symptom={<>ไม่มี error แต่ได้คำถามของเราเองกลับมา</>}
        cause={<>ตัวแปลงรับผลของโมเดล ไม่ใช่คำถาม</>}
        fix={<>เรียกโมเดลก่อน แล้วส่ง <C>message</C> เข้า parser</>}
        visual={<ParserPipe wrong="order" />}
      />

      <Steps
        id="16-012"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/16-output-parser/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 16</C></>,
        ]}
      />
      <Output
        id="16-013"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="16-014"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ข้อ 1 ผ่าน</>}
        snippet="run-solutions"
      />
      <Summary
        id="16-015"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>parser แปลง <C>AIMessage</C> เป็น string</>,
          <>สร้างตัวแปลงด้วย <C>new StringOutputParser()</C></>,
          <>แปลงหลังเรียกโมเดล ส่ง <C>message</C> เข้าไป</>,
          <>บท 17 เอาตัวแปลงไปต่อกับ prompt และโมเดล</>,
        ]}
      />
      <Sources
        id="16-016"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser">LangChain: StringOutputParser</A>,
          <A href="https://reference.langchain.com/javascript/langchain-core/output_parsers">LangChain: output_parsers</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/messages">LangChain: messages</A>,
        ]}
      />
    </Deck>
  );
}
