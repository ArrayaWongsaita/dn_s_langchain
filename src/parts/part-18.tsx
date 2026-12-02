import { A, B, C, Cover, Deck, Error, Example, Explain, Output, Sources, Steps, Summary } from '../components';
import { DescribeToModel, FieldParts, NumberInt, SafeParseResult, ShapeSchema } from '../visuals/part-18';
import { listings, meta, outputs, topics } from './part-18.data';

const SHAPE = 'บอกรูปร่างข้อมูลด้วย zod';

export default function Part18() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="18-001"
        section="Opening"
        title={<>บอกรูปร่างข้อมูลด้วย zod</>}
        body={<>ข้อมูลที่เข้ามาตอนรัน (JSON, คำตอบของโมเดล) ไม่มีใครตรวจให้ · บทนี้เขียน <C>schema</C> ที่บอกว่าข้อมูลต้องมีอะไร ชนิดไหน</>}
        visual={<ShapeSchema />}
      />

      <Explain
        id="18-002"
        section={SHAPE}
        topic="schema"
        phase="know"
        title={<>TypeScript ไม่ได้ตรวจข้อมูลตอนรัน</>}
        body={<>TS ตรวจโค้ดที่เราเขียนตอนคอมไพล์ · ข้อมูลที่รับเข้ามาตอนรันไม่มีชนิดติดมาด้วย จึงผิดรูปได้</>}
        visual={<ShapeSchema highlight="bad" />}
      />
      <Explain
        id="18-003"
        section={SHAPE}
        topic="schema"
        phase="know"
        title={<>schema คือรูปร่างที่เราเขียนบอกไว้</>}
        body={<><C>z.object</C> รวม field หลายตัว · <C>z.string()</C> และ <C>z.number()</C> บอกชนิด · schema เอาไว้ตรวจข้อมูลจริงตอนรัน</>}
        visual={<ShapeSchema highlight="schema" />}
      />

      <Explain
        id="18-004"
        section={SHAPE}
        topic="schema"
        phase="parts"
        title={<>field หนึ่งบอกได้สามอย่าง</>}
        body={<>ชนิดของค่า · ข้อจำกัดของค่า · คำอธิบายของ field</>}
        visual={<FieldParts />}
      />
      <Explain
        id="18-005"
        section={SHAPE}
        topic="schema"
        phase="parts"
        title={<>ชนิด: เลือกให้ตรงกับข้อมูล</>}
        body={<><C>z.string()</C> ข้อความ · <C>z.number()</C> ตัวเลข · <C>z.enum([...])</C> รับเฉพาะค่าที่ให้ไว้</>}
        visual={<FieldParts highlight="type" />}
      />
      <Explain
        id="18-006"
        section={SHAPE}
        topic="schema"
        phase="parts"
        title={<>ข้อจำกัด: บอกค่าที่รับได้</>}
        body={<><C>.int()</C> บังคับจำนวนเต็ม · <C>.min()</C> <C>.max()</C> กำหนดช่วงค่า · ต่อท้ายชนิดได้หลายตัว</>}
        visual={<FieldParts highlight="constraints" />}
      />
      <Explain
        id="18-007"
        section={SHAPE}
        topic="schema"
        phase="parts"
        title={<>คำอธิบาย: <C>.describe()</C> ติดถ้อยคำไว้กับ field</>}
        body={<>ไม่เปลี่ยนการตรวจ · แต่บท 19 ส่งถ้อยคำนี้ให้โมเดลอ่านว่า field นี้คืออะไร</>}
        visual={<FieldParts highlight="describe" />}
      />

      <Example
        id="18-008"
        section={SHAPE}
        topic="schema"
        phase="example"
        title={<>ของที่ให้มา: สร้าง schema แล้วตรวจ</>}
        body={<><C>z.object</C> รวมสอง field · <C>parse</C> ตรวจข้อมูลที่ถูกต้องแล้วคืนค่ากลับมา</>}
        snippet="example"
        lines={[[15, 21]]}
      />
      <Explain
        id="18-009"
        section={SHAPE}
        topic="schema"
        phase="example"
        title={<><C>safeParse</C> ไม่โยน error คืนผลให้อ่าน</>}
        body={<><C>parse</C> โยน <C>ZodError</C> เมื่อข้อมูลผิด · <C>safeParse</C> คืน object: true อ่าน <C>data</C>, false อ่าน <C>error.issues</C></>}
        visual={<SafeParseResult />}
      />
      <Example
        id="18-010"
        section={SHAPE}
        topic="schema"
        phase="example"
        title={<>ข้อมูลผิด: อ่านปัญหาข้อแรก</>}
        body={<>ไม่โยน error แต่เข้า branch <C>!success</C> แล้วพิมพ์ <C>message</C> ของ issue แรก</>}
        snippet="example-bad"
        lines={[[23, 27]]}
        highlight={[[26, 26]]}
      />

      <Error
        id="18-011"
        section={SHAPE}
        topic="schema"
        phase="watchout"
        title={<><C>z.number()</C> รับ 3.5 ด้วย</>}
        symptom={<>3.5 ผ่าน schema ทั้งที่อยากได้จำนวนเต็ม</>}
        cause={<><C>z.number()</C> รับเลขทุกตัว รวมทศนิยม</>}
        fix={<>เติม <C>.int()</C> ต่อท้าย</>}
        visual={<NumberInt />}
      />
      <Error
        id="18-012"
        section={SHAPE}
        topic="schema"
        phase="watchout"
        title={<>คำอธิบายคือคำสั่งให้โมเดล</>}
        symptom={<>บท 19: โมเดลเดาค่าไม่ตรงกับที่ต้องการ</>}
        cause={<>เขียนแค่ชื่อ field ซ้ำ เช่น <C>&quot;age&quot;</C></>}
        fix={<>เขียนเป็นประโยค เช่น <C>&quot;อายุผู้ใช้ 18 ถึง 120&quot;</C></>}
        visual={<DescribeToModel />}
      />

      <Steps
        id="18-013"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/18-zod-schema/lesson.ts</C></>,
          <>เขียน schema ใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 18</C></>,
        ]}
      />
      <Output
        id="18-014"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น schema ว่าง ยังไม่ได้เขียน field</>}
        snippet="run-main"
      />
      <Output
        id="18-015"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เติมครบทั้งสาม field แล้ว ข้อ 1 ผ่าน</>}
        snippet="run-solutions"
      />
      <Summary
        id="18-016"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>schema บอก <B>field</B>, ชนิด และข้อจำกัดของค่า</>,
          <><C>safeParse</C> คืนผลเป็น object ไม่โยน error</>,
          <>บท 19: <C>.describe()</C> ที่เขียนไว้จะถูกส่งให้โมเดล</>,
        ]}
      />
      <Sources
        id="18-017"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://zod.dev/basics">zod.dev/basics (parse, safeParse, issues)</A>,
          <A href="https://zod.dev/api">zod.dev/api (numbers, integers, enums)</A>,
          <A href="https://zod.dev/metadata">zod.dev/metadata (.describe)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/structured-output">LangChain: structured output (บท 19)</A>,
        ]}
      />
    </Deck>
  );
}
