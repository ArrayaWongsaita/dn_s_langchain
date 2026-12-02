import { A, Bars, C, Cover, Deck, Error, Example, Explain, Output, Sources, Steps, Summary } from '../components';
import { FreeLimits, HistoryResent, TokenFlow, TokenPieces, TokenSum, TwoLanguages } from '../visuals/part-12';
import { listings, meta, outputs, topics } from './part-12.data';

const COUNTING = 'การนับ token';

export default function Part12() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="12-001"
        section="Opening"
        title={<>token คือหน่วยที่ถูกนับ</>}
        body={<>อ่านได้ว่าคำขอหนึ่งครั้งกินไปกี่ token · บท&nbsp;08 เจอ <C>usage_metadata</C> ในกล่อง AIMessage แต่ยังไม่ได้เปิดดูว่ามันนับอะไร</>}
        visual={<TokenPieces />}
      />

      <Explain
        id="12-002"
        section={COUNTING}
        topic="tokens"
        phase="know"
        title={<>token คือชิ้นส่วน ไม่ใช่คำ</>}
        body={<>โมเดลตัดข้อความเป็นชิ้นเล็ก ๆ ที่เรียกว่า token · หนึ่งชิ้นอาจเป็นครึ่งคำหรือหลายคำติดกัน</>}
        visual={<TokenPieces highlight={2} />}
      />
      <Explain
        id="12-003"
        section={COUNTING}
        topic="tokens"
        phase="know"
        title={<>ภาษาไทยมักถูกตัดเป็นชิ้นเล็กกว่า</>}
        body={<>ความหมายเดียวกัน ไทยเขียนติดกันไม่มีช่องว่างระหว่างคำ จึงถูกแบ่งเป็นชิ้นมากกว่าอังกฤษ · มัก = ไม่ใช่ทุกครั้ง</>}
        visual={<TwoLanguages />}
      />

      <Explain
        id="12-004"
        section={COUNTING}
        topic="tokens"
        phase="parts"
        title={<><C>input_tokens</C> คือทุกอย่างที่เราส่งไป</>}
        body={<>นับรวมคำสั่ง system ประวัติบทสนทนาทั้งก้อน และคำถามใหม่ · ไม่ใช่แค่คำถามล่าสุด</>}
        visual={<TokenFlow highlight="input" />}
      />
      <Explain
        id="12-005"
        section={COUNTING}
        topic="tokens"
        phase="parts"
        title={<><C>output_tokens</C> คือทุกอย่างที่โมเดลเขียน</>}
        body={<>นับทุกคำที่มันสร้างกลับมา รวมถึงส่วนที่เราอาจไม่ได้เอาไปใช้</>}
        visual={<TokenFlow highlight="output" />}
      />
      <Explain
        id="12-006"
        section={COUNTING}
        topic="tokens"
        phase="parts"
        title={<><C>total_tokens</C> คือผลบวกของสองตัว</>}
        body={<>input + output = total · โมเดลบวกให้แล้ว เราแค่อ่านจาก <C>usage_metadata</C></>}
        visual={<TokenSum />}
      />
      <Explain
        id="12-007"
        section={COUNTING}
        topic="tokens"
        phase="parts"
        title={<>เพดานฟรีนับเป็น token</>}
        body={<>Groq ฟรี: 30 คำขอ/นาที · 1,000 คำขอ/วัน · 8,000 token/นาที</>}
        visual={<FreeLimits />}
      />

      <Explain
        id="12-008"
        section={COUNTING}
        topic="tokens"
        phase="example"
        title={<>ตัวเลขจริงจากการรันครั้งนี้</>}
        body={<>ประโยคสั้นสองประโยคนี้ได้เท่ากัน 19 · ตัวเลขมาจาก <C>usage_metadata</C> ของคำตอบจริง ไม่ได้เดาจากจำนวนคำ</>}
        visual={<Bars bars={[{ label: 'อังกฤษ', value: 19 }, { label: 'ไทย', value: 19 }]} />}
      />
      <Example
        id="12-009"
        section={COUNTING}
        topic="tokens"
        phase="example"
        title={<>ตัวอย่างที่ให้มา: สองประโยค สองตัวเลข</>}
        body={<>สองบรรทัดนี้พิมพ์จำนวน token ขาเข้าของคำตอบสองก้อน</>}
        snippet="example"
        lines={[[19, 20], [23, 23], [25, 25]]}
      />

      <Error
        id="12-010"
        section={COUNTING}
        topic="tokens"
        phase="watchout"
        title={<>คิดว่า token คือคำหรือตัวอักษร</>}
        symptom={<>นับคำแล้วคาดว่าจะได้เท่ากัน</>}
        cause={<>ชิ้นถูกตัดตามคลังของโมเดล ตัดกลางคำได้</>}
        fix={<>อ่านจำนวนจริงจาก <C>usage_metadata</C> ไม่เดา</>}
        visual={<TokenPieces wrong="word" />}
      />
      <Error
        id="12-011"
        section={COUNTING}
        topic="tokens"
        phase="watchout"
        title={<>ลืมว่าประวัติถูกส่งไปใหม่ทุกเทิร์น</>}
        symptom={<>เทิร์นที่ 3 ใช้ input มากกว่าเทิร์นแรก</>}
        cause={<><C>messages</C> ทั้งก้อนถูกส่งทุกครั้ง นับซ้ำ</>}
        fix={<>ยิ่งคุยนาน input ยิ่งโต · บทหลังสอนย่อ</>}
        visual={<HistoryResent />}
      />

      <Steps
        id="12-012"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/12-tokens/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 12</C></>,
        ]}
      />
      <Output
        id="12-013"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="12-014"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนเหมือนกันแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="12-015"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>token คือชิ้นส่วนที่ถูกนับ ไม่ใช่คำหรือตัวอักษร</>,
          <>input + output = total · ไทยมักกินมากกว่า</>,
          <>เพดานฟรีนับเป็น token · บท 13 ต่อด้วยการจำกัดความยาวคำตอบ</>,
        ]}
      />
      <Sources
        id="12-016"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://reference.langchain.com/javascript/types/_langchain_core.messages.UsageMetadata.html">LangChain: UsageMetadata</A>,
          <A href="https://console.groq.com/docs/rate-limits">Groq: rate limits</A>,
          <A href="https://console.groq.com/docs/api-reference">Groq: API reference</A>,
          <A href="https://help.openai.com/en/articles/4936856-understanding-tokens">OpenAI Help: what are tokens</A>,
        ]}
      />
    </Deck>
  );
}
