import { A, C, Code, Cover, Deck, Error, Example, Explain, Output, Sources, Steps, Summary } from '../components';
import { BraceEscape, TemplateHoles, TemplateVsString } from '../visuals/part-14';
import { listings, meta, outputs, topics } from './part-14.data';

const TEMPLATE = 'แม่แบบคำสั่ง';

export default function Part14() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="14-001"
        section="Opening"
        title={<>แม่แบบคำสั่ง</>}
        body={<>ทุกครั้งที่ถาม เราเขียนข้อความเดิมซ้ำ · คำสั่งเกือบทั้งหมดคงที่ เปลี่ยนแค่ไม่กี่ค่า</>}
        visual={<TemplateHoles />}
      />

      <Explain
        id="14-002"
        section={TEMPLATE}
        topic="template"
        phase="know"
        title={<>แม่แบบเก็บข้อความไว้ พร้อมช่องที่ยังว่าง</>}
        body={<><C>ChatPromptTemplate</C> เก็บข้อความสองใบ · <C>{'{subject}'}</C> กับ <C>{'{question}'}</C> ยังว่างจนกว่าเราจะเติม</>}
        visual={<TemplateHoles />}
      />
      <Explain
        id="14-003"
        section={TEMPLATE}
        topic="template"
        phase="know"
        title={<>ทำไมเป็น object ไม่ใช่ string ประกอบเอง</>}
        body={<>object เก็บไว้ใช้ซ้ำได้ · <C>inputVariables</C> บอกว่าต้องส่งค่าอะไร · บทหลังเอาไปต่อกับของอื่นได้</>}
        visual={<TemplateVsString />}
      />

      <Explain
        id="14-004"
        section={TEMPLATE}
        topic="template"
        phase="parts"
        title={<><C>fromMessages</C> เก็บข้อความไว้ในแม่แบบ</>}
        body={<>ส่ง array ของคู่ <C>{'["system", "…"]'}</C> กับ <C>{'["human", "…"]'}</C> · ในแม่แบบยังไม่มีค่าจริง</>}
        visual={<TemplateHoles highlight="template" />}
      />
      <Explain
        id="14-005"
        section={TEMPLATE}
        topic="template"
        phase="parts"
        title={<><C>{'{ชื่อ}'}</C> คือช่องที่รอค่า</>}
        body={<>ชื่อในวงเล็บปีกกาคือชื่อช่อง · สองช่องของเราคือ <C>subject</C> กับ <C>question</C></>}
        visual={<TemplateHoles highlight="hole" />}
      />
      <Explain
        id="14-006"
        section={TEMPLATE}
        topic="template"
        phase="parts"
        title={<><C>formatMessages</C> เติมค่าตอนเรียก</>}
        body={<>ส่ง object ที่มี key ตรงกับชื่อช่อง · ได้ข้อความสองใบกลับมาเป็น array</>}
        visual={<TemplateHoles highlight="values" />}
      />
      <Explain
        id="14-007"
        section={TEMPLATE}
        topic="template"
        phase="parts"
        title={<><C>invoke</C> ให้ข้อความชุดเดียวกันใน <C>ChatPromptValue</C></>}
        body={<><C>formatMessages</C> คืน array ของข้อความ · <C>invoke</C> ห่อข้อความชุดเดิมไว้ ส่งเข้าโมเดลได้ทั้งคู่</>}
        visual={<TemplateHoles highlight="out" />}
      />

      <Code
        id="14-008"
        section={TEMPLATE}
        topic="template"
        phase="example"
        title={<>ของที่ให้มา: แม่แบบสองข้อความ</>}
        body={<>import <C>ChatPromptTemplate</C> จาก <C>@langchain/core/prompts</C> · สองคู่ system กับ human</>}
        snippet="given"
        lines={[[11, 11], [19, 23]]}
      />
      <Example
        id="14-009"
        section={TEMPLATE}
        topic="template"
        phase="example"
        title={<>เติมค่าตอนเรียก ได้ข้อความพร้อมส่ง</>}
        body={<><C>subject</C> กับ <C>question</C> เป็น key ของช่อง · ผลคือข้อความสองใบที่เติมค่าแล้ว</>}
        snippet="example"
        lines={[[25, 28]]}
        highlight={[[26, 27]]}
      />

      <Error
        id="14-010"
        section={TEMPLATE}
        topic="template"
        phase="watchout"
        title={<>ชื่อช่องกับ key ไม่ตรงกัน</>}
        symptom={<>error ว่า <C>Missing value for input variable</C></>}
        cause={<>ช่อง <C>{'{question}'}</C> แต่ key ที่ส่งชื่อ <C>questionn</C></>}
        fix={<>ตั้งชื่อสองฝั่งให้ตรงกันเป๊ะ</>}
        visual={<TemplateHoles wrong="name" />}
      />
      <Error
        id="14-011"
        section={TEMPLATE}
        topic="template"
        phase="watchout"
        title={<><C>{'{ }'}</C> ที่อยากให้พิมพ์จริง ต้องเขียนคู่</>}
        symptom={<>error บอกว่าขาดค่าของตัวแปรชื่อ <C>{'"a": 1'}</C></>}
        cause={<><C>{'{'}</C> เปิดช่อง ระบบจึงอ่าน JSON เป็นชื่อช่อง</>}
        fix={<>เขียน <C>{'{{'}</C> กับ <C>{'}}'}</C> แทน</>}
        visual={<BraceEscape />}
      />

      <Steps
        id="14-012"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/14-prompt-template/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 14</C></>,
        ]}
      />
      <Output
        id="14-013"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="14-014"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="14-015"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>แม่แบบ = ข้อความ + ช่อง <C>{'{ชื่อ}'}</C></>,
          <>เติมค่าตอนเรียก · key ต้องตรงชื่อช่อง</>,
          <><C>{'{{ }}'}</C> เมื่ออยากได้วงเล็บปีกกาจริง</>,
          <>บท 15: สอนด้วยตัวอย่างในข้อความ (few-shot)</>,
        ]}
      />
      <Sources
        id="14-016"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate">LangChain: ChatPromptTemplate</A>,
          <A href="https://docs.langchain.com/langsmith/prompt-template-format">LangChain: prompt template format</A>,
          <A href="https://reference.langchain.com/javascript/langchain-core/prompts/">@langchain/core: prompts</A>,
        ]}
      />
    </Deck>
  );
}
