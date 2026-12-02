import { A, C, Code, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary } from '../components';
import { FieldMap, ModelSwap, ThinkingBudget, UrlSplit } from '../visuals/part-21';
import { listings, meta, outputs, topics } from './part-21.data';

const SWAP = 'สลับผู้ให้บริการ';

export default function Part21() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="21-001"
        section="Opening"
        title={<>สลับผู้ให้บริการใน LangChain</>}
        body={<>บท 05 เปลี่ยนค่ายด้วยการแก้ <C>url</C>, <C>model</C>, <C>key</C> · บทนี้เปลี่ยนค่ายด้วยการเปลี่ยนการ์ดโมเดลที่ส่งเข้าโค้ดเดิม</>}
        visual={<ModelSwap />}
      />
      <Objectives
        id="21-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>สร้างการ์ดของ TokenMe ด้วย <C>ChatOpenAI</C> ได้</>,
          <>อธิบายได้ว่าทำไม <C>textOf</C> ไม่ต้องแก้เลย</>,
          <>บอกได้ว่าทำไม <C>baseURL</C> หยุดที่ <C>/api/v1</C></>,
        ]}
      />

      <Explain
        id="21-003"
        section={SWAP}
        topic="swap"
        phase="know"
        title={<>โค้ดที่เรียกไม่รู้จักค่าย</>}
        body={<><C>textOf</C> รับอะไรก็ได้ที่มี <C>invoke</C> · มันจึงไม่ต้องรู้ว่าเบื้องหลังคือ Groq หรือ TokenMe</>}
        visual={<ModelSwap highlight="call" />}
      />
      <Explain
        id="21-004"
        section={SWAP}
        topic="swap"
        phase="know"
        title={<>สลับค่าย = สลับการ์ดใบเดียว</>}
        body={<>การ์ดสองใบมี <C>invoke</C> เหมือนกัน · ใบหนึ่งชี้ไป Groq อีกใบชี้ไป TokenMe — โค้ดเดิมรับได้ทั้งคู่</>}
        visual={<ModelSwap highlight="cards" />}
      />

      <Code
        id="21-005"
        section={SWAP}
        topic="swap"
        phase="parts"
        title={<>ที่อยู่กับ key อยู่ใน curl</>}
        body={<>หัวไฟล์ของบทนี้ยก curl ของ TokenMe มาให้ · ชื่อรุ่นอยู่ในบรรทัด <C>-d</C> ถัดลงไป</>}
        snippet="curl"
        lines={[[11, 13]]}
      />
      <Explain
        id="21-006"
        section={SWAP}
        topic="swap"
        phase="parts"
        title={<>ที่อยู่ของค่าย กลายเป็น <C>baseURL</C></>}
        body={<>บท 05 เก็บที่อยู่เต็มไว้ใน <C>url</C> · <C>ChatOpenAI</C> เรียกช่องเดียวกันนี้ว่า <C>baseURL</C></>}
        visual={<FieldMap highlight="url" />}
      />
      <Explain
        id="21-007"
        section={SWAP}
        topic="swap"
        phase="parts"
        title={<><C>baseURL</C> หยุดที่ <C>/api/v1</C></>}
        body={<>ไลบรารีเติม <C>/chat/completions</C> ให้เอง · เราจึงส่งแค่ฐานของที่อยู่ ไม่ใช่ path เต็ม</>}
        visual={<UrlSplit />}
      />
      <Explain
        id="21-008"
        section={SWAP}
        topic="swap"
        phase="parts"
        title={<>ชื่อรุ่นกับ key ย้ายมาเป็นช่องของตัวเอง</>}
        body={<><C>model</C> คือชื่อรุ่นของ TokenMe จาก curl · <C>apiKey</C> มาจาก <C>process.env.TOKENME_API_KEY</C></>}
        visual={<FieldMap highlight="names" />}
      />
      <Code
        id="21-009"
        section={SWAP}
        topic="swap"
        phase="parts"
        title={<>ของที่ให้มา: การ์ด Groq กับ <C>textOf</C></>}
        body={<><C>groqModel</C> สร้างครั้งเดียว (บท 07) · <C>textOf</C> รับเฉพาะของที่มี <C>invoke</C> — จึงเป็นที่ที่การ์ดใหม่เข้าไปแทน</>}
        snippet="given"
        lines={[[26, 26], [30, 35]]}
      />

      <Example
        id="21-010"
        section={SWAP}
        topic="swap"
        phase="example"
        title={<><C>example()</C> รันจริง: คำตอบผ่าน <C>textOf</C></>}
        body={<>ส่งการ์ดของ Groq เข้าไป · สลับค่ายคือส่งการ์ดอีกใบเข้าฟังก์ชันเดิม ไม่ต้องแก้ <C>textOf</C></>}
        snippet="example"
        lines={[[37, 41]]}
      />
      <Explain
        id="21-011"
        section={SWAP}
        topic="swap"
        phase="example"
        title={<>การ์ดอีกใบเข้าไปในช่องเดิม</>}
        body={<>TokenMe ไม่ใช่ OpenAI แต่พูดภาษาเดียวกัน · <C>ChatOpenAI</C> จึงคุยกับมันได้ ถ้าบอกที่อยู่ของมัน</>}
        visual={<ModelSwap highlight="swap" />}
      />

      <Error
        id="21-012"
        section={SWAP}
        topic="swap"
        phase="watchout"
        title={<>ใส่ path เต็มลง <C>baseURL</C></>}
        symptom={<>ได้ 404 กลับมา ไม่ใช่คำตอบ</>}
        cause={<>path ซ้ำ เพราะไลบรารีเติม <C>/chat/completions</C> ให้แล้ว</>}
        fix={<>ตัดทิ้ง ให้ <C>baseURL</C> จบที่ <C>/api/v1</C></>}
        visual={<UrlSplit wrong />}
      />
      <Error
        id="21-013"
        section={SWAP}
        topic="swap"
        phase="watchout"
        title={<><C>maxTokens</C> น้อยกับโมเดลที่คิดก่อนตอบ</>}
        symptom={<>ได้ <C>content</C> ว่าง ทั้งที่ไม่มี error</>}
        cause={<>โควตาหมดไปกับการคิด (reasoning) ก่อนถึงคำตอบ</>}
        fix={<>ตั้งอย่างน้อย 500 ตามหัวไฟล์บทนี้</>}
        visual={<ThinkingBudget />}
      />

      <Steps
        id="21-014"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/21-swap-provider/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 21</C></>,
        ]}
      />
      <Output
        id="21-015"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="21-016"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนการ์ดครบแล้ว ข้อ 1 ผ่าน</>}
        snippet="run-solutions"
      />
      <Summary
        id="21-017"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>สลับค่าย = สร้างการ์ดอีกใบส่งเข้าโค้ดเดิม</>,
          <><C>baseURL</C> จบที่ <C>/api/v1</C> เพราะไลบรารีเติม <C>/chat/completions</C> เอง</>,
          <>บท 22: สลับค่ายเองเมื่อค่ายแรกพัง</>,
        ]}
      />
      <Sources
        id="21-018"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/integrations/chat/openai">LangChain: ChatOpenAI — Custom URLs</A>,
          <A href="https://reference.langchain.com/javascript/langchain-openai/ChatOpenAI">LangChain reference: ChatOpenAI</A>,
          <A href="https://platform.openai.com/docs/api-reference/chat">OpenAI: create chat completion</A>,
          <A href="https://www.tokenme.limited/">TokenMe</A>,
        ]}
      />
    </Deck>
  );
}
