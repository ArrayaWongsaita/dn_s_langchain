import { A, C, Code, Cover, Deck, Error, Example, Explain, Output, Sources, Steps, Summary } from '../components';
import { AnswersBeforeAfter, ExampleCount, MessageLadder } from '../visuals/part-15';
import { listings, meta, outputs, topics } from './part-15.data';

const FEW_SHOT = 'สอนด้วยตัวอย่าง';

export default function Part15() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="15-001"
        section="Opening"
        title={<>สอนด้วยตัวอย่าง</>}
        body={<>บอกว่า &quot;ตอบสั้นๆ&quot; อย่างเดียวไม่พอ · บทนี้วางคู่ตัวอย่างไว้ใน <C>messages</C> ให้โมเดลเห็นรูปแบบแล้วทำตาม — เรียกว่า few-shot</>}
        visual={<MessageLadder />}
      />

      <Explain
        id="15-002"
        section={FEW_SHOT}
        topic="few-shot"
        phase="know"
        title={<>รีวิวเดิม สองคำตอบ</>}
        body={<>system บอกแค่หัวข้อ → โมเดลอธิบายยาวจนชน <C>maxTokens</C> 30 · ใส่คู่ตัวอย่างให้ดู → ตอบคำเดียว</>}
        visual={<AnswersBeforeAfter />}
      />
      <Explain
        id="15-003"
        section={FEW_SHOT}
        topic="few-shot"
        phase="know"
        title={<>คู่ตัวอย่างอยู่ก่อนคำถามจริง</>}
        body={<><C>messages</C> 6 ใบ: system 1 · คู่ตัวอย่าง 2 คู่ (4 ใบ) · คำถามจริง 1 — โมเดลเห็นแบบแล้วตอบตามแบบ วิธีนี้คือ few-shot</>}
        visual={<MessageLadder highlight="examples" />}
      />

      <Explain
        id="15-004"
        section={FEW_SHOT}
        topic="few-shot"
        phase="parts"
        title={<>หนึ่งคู่ = คำถามของคน + คำตอบของโมเดล</>}
        body={<>ขึ้นด้วย <C>HumanMessage</C> แล้วตามด้วย <C>AIMessage</C> ที่เป็นคำตอบที่อยากได้ · หนึ่งคู่จึงกิน 2 ใบ</>}
        visual={<MessageLadder highlight="pair" />}
      />
      <Explain
        id="15-005"
        section={FEW_SHOT}
        topic="few-shot"
        phase="parts"
        title={<>คำถามจริงปิดท้าย ไม่มี <C>AIMessage</C> ต่อจากมัน</>}
        body={<>โมเดลอ่านจากบนลงล่าง ใบสุดท้ายคือสิ่งที่ต้องตอบ · คำตอบของมันคือใบที่เรายังไม่เขียน</>}
        visual={<MessageLadder highlight="real" />}
      />
      <Explain
        id="15-006"
        section={FEW_SHOT}
        topic="few-shot"
        phase="parts"
        title={<>ใช้สักกี่คู่: 2–5 คู่มักพอ</>}
        body={<>ทุกคู่ถูกนับเป็น token ขาเข้าทุกครั้งที่เรียก (บท 12) · เพิ่มคู่ไปเรื่อยๆ ไม่ได้ทำให้ดีขึ้นเสมอ</>}
        visual={<ExampleCount />}
      />

      <Code
        id="15-007"
        section={FEW_SHOT}
        topic="few-shot"
        phase="example"
        title={<>ของที่ให้มา: โมเดลกับรูปร่างของคู่</>}
        body={<><C>model</C> มาจากบท 07 ไม่ต้องแก้ · <C>Example</C> คือรูปร่างของคู่: <C>input</C> กับ <C>output</C> อย่างละ string</>}
        snippet="given"
        lines={[[15, 19]]}
      />
      <Example
        id="15-008"
        section={FEW_SHOT}
        topic="few-shot"
        phase="example"
        title={<>ไม่มีตัวอย่าง: โมเดลเดารูปแบบเอง</>}
        body={<>system บอกแค่ &quot;จัดหมวดความรู้สึกของรีวิว&quot; · โมเดลจึงอธิบายยาวและถูกตัดที่ <C>maxTokens</C> 30</>}
        snippet="example-plain"
        lines={[[24, 29]]}
        highlight={[[26, 26]]}
      />
      <Example
        id="15-009"
        section={FEW_SHOT}
        topic="few-shot"
        phase="example"
        title={<>มีสองคู่: ตอบตามแบบที่เห็น</>}
        body={<>system บอกคำตอบที่ต้องการ และสองคู่ข้างบนทำให้เห็นจริง · ได้ผลเป็นคำเดียว</>}
        snippet="example-few"
        lines={[[32, 39]]}
        highlight={[[35, 35], [37, 37]]}
      />

      <Error
        id="15-010"
        section={FEW_SHOT}
        topic="few-shot"
        phase="watchout"
        title={<>คู่ตัวอย่างที่ขัดกันเอง</>}
        symptom={<>โมเดลเดา เลือกข้างใดข้างหนึ่ง</>}
        cause={<>ประโยคเดียวกันถูกจับคู่ <C>positive</C> แล้ว <C>negative</C></>}
        fix={<>ให้ทุกคู่ใช้กฎเดียวกัน</>}
        visual={<MessageLadder wrong="contradict" />}
      />
      <Error
        id="15-011"
        section={FEW_SHOT}
        topic="few-shot"
        phase="watchout"
        title={<>ตัวอย่างที่รูปแบบไม่ตรงกับที่ต้องการ</>}
        symptom={<>ขอคำเดียว แต่ได้ประโยคยาว</>}
        cause={<>โมเดลลอกแบบจากคู่ ไม่ใช่จากคำสั่ง</>}
        fix={<>ให้คู่ตัวอย่างตอบในรูปแบบที่อยากได้จริง</>}
        visual={<MessageLadder wrong="format" />}
      />

      <Steps
        id="15-012"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/15-few-shot/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 15</C></>,
        ]}
      />
      <Output
        id="15-013"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="15-014"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="15-015"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>few-shot = คู่ตัวอย่างก่อนคำถาม</>,
          <>คู่ = <C>HumanMessage</C> + <C>AIMessage</C></>,
          <>2–5 คู่มักพอ · ทุกคู่กิน token</>,
          <>ไม่ขัดกัน · ตรงรูปแบบที่ต้องการ</>,
          <>บท 16: อ่านคำตอบเป็นข้อความ</>,
        ]}
      />
      <Sources
        id="15-016"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/messages">LangChain: Messages</A>,
          <A href="https://docs.langchain.com/langsmith/prompt-template-format">LangChain: prompt template format</A>,
          <A href="https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate">@langchain/core: FewShotPromptTemplate</A>,
          <A href="https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices">Anthropic: prompting best practices</A>,
        ]}
      />
    </Deck>
  );
}
