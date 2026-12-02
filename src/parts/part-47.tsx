import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary } from '../components';
import { DocsToContext, InvokeShape, KPassages, RetrieverSlot } from '../visuals/part-47';
import { listings, meta, outputs, topics } from './part-47.data';

const RETRIEVER = 'ห่อการค้นเป็น retriever';

export default function Part47() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="47-001"
        section="Opening"
        title={<>ห่อการค้นไว้เป็น retriever</>}
        body={<>ที่ผ่านมาเราเรียกการค้นของ store ตรงๆ ทุกครั้ง · บทนี้ห่อมันครั้งเดียว ให้เป็นชิ้นที่รับคำถามแล้วคืนเอกสาร</>}
        visual={<RetrieverSlot />}
      />
      <Objectives
        id="47-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>ห่อ store ด้วย <C>asRetriever({'{ k }'})</C> ได้</>,
          <>เรียก <C>retriever.invoke(คำถาม)</C> แล้วได้ <C>Document[]</C></>,
          <>บอกได้ว่า k ทำให้บริบทที่ส่งให้โมเดลใหญ่ขึ้นอย่างไร</>,
        ]}
      />

      <Explain
        id="47-003"
        section={RETRIEVER}
        topic="retriever"
        phase="know"
        title={<>การค้นเป็นเมธอด ไม่ใช่ของที่ส่งต่อได้</>}
        body={<>ทุกจุดที่อยากได้เอกสารต้องพา store, คำถาม และ k ไปด้วย · มันเสียบเข้าช่องของ chain ไม่ได้</>}
        visual={<RetrieverSlot plugged={false} highlight="store" />}
      />
      <Explain
        id="47-004"
        section={RETRIEVER}
        topic="retriever"
        phase="know"
        title={<>retriever คืออะแดปเตอร์ของการค้น</>}
        body={<>ห่อครั้งเดียว: รับคำถามเป็น string คืน <C>Document[]</C> · ข้างในยังเรียก <C>similaritySearch</C> ตัวเดิมของบท 44</>}
        visual={<RetrieverSlot highlight="adapter" />}
      />

      <Anatomy
        id="47-005"
        section={RETRIEVER}
        topic="retriever"
        phase="parts"
        title={<>k ติดไปกับ retriever ตั้งแต่ตอนสร้าง</>}
        pieces={[
          { text: 'const ' },
          { text: 'retriever', n: 1 },
          { text: ' = ' },
          { text: 'store', n: 2 },
          { text: '.asRetriever', n: 3 },
          { text: '(' },
          { text: '{ k: 2 }', n: 4 },
          { text: ')' },
          { text: ';' },
        ]}
        items={[
          <>ตัวที่เรียกซ้ำได้ (เป็น Runnable)</>,
          <>store ที่เปิดตารางแล้ว (บท 42)</>,
          <>ห่อ store เป็น runnable</>,
          <>k: จำนวนที่ขอทุกครั้ง · ไม่ใส่ = 4</>,
        ]}
      />
      <Explain
        id="47-006"
        section={RETRIEVER}
        topic="retriever"
        phase="parts"
        title={<><C>invoke</C> รับข้อความ คืน array ของ <C>Document</C></>}
        body={<>เมธอดเดียวกับที่ chain ใช้ (บท 17) · retriever เป็น Runnable จึงเรียกด้วย <C>invoke</C> ได้เหมือนกัน</>}
        visual={<InvokeShape />}
      />
      <Explain
        id="47-007"
        section={RETRIEVER}
        topic="retriever"
        phase="parts"
        title={<>k คือจำนวนชิ้นที่ขอทุกครั้ง</>}
        body={<>k มากขึ้น = บริบทมากขึ้น = token มากขึ้น · k ถูกฝังไว้ที่ retriever ไม่ได้อยู่ที่จุดเรียก</>}
        visual={<KPassages highlight={2} />}
      />
      <Explain
        id="47-008"
        section={RETRIEVER}
        topic="retriever"
        phase="parts"
        title={<>หลายใบรวมเป็นข้อความก้อนเดียว</>}
        body={<>แม่แบบของบท 46 มีช่อง <C>{'{context}'}</C> ช่องเดียว · เอา <C>pageContent</C> ของทุกใบมาเรียงต่อกัน คั่นด้วยบรรทัดว่าง</>}
        visual={<DocsToContext />}
      />

      <Example
        id="47-009"
        section={RETRIEVER}
        topic="retriever"
        phase="example"
        title={<>ของจริง: ห้าโน้ต ถามเรื่องอากาศ ขอ k=2</>}
        body={<>ผลที่สองเป็นเรื่องบอล เพราะในตารางไม่มีอะไรใกล้คำถามกว่านั้น</>}
        snippet="example"
        lines={[[63, 67]]}
      />

      <Error
        id="47-010"
        section={RETRIEVER}
        topic="retriever"
        phase="watchout"
        title={<>ต่อเอกสารติดกันโดยไม่คั่น</>}
        symptom={<>สองชิ้นกลายเป็นประโยคเดียวที่ไม่มีอยู่ในเอกสาร</>}
        cause={<>เอา <C>pageContent</C> ต่อกันด้วย <C>&quot;&quot;</C> หรือเว้นวรรคครั้งเดียว</>}
        fix={<>คั่นด้วยบรรทัดว่าง (<C>\n\n</C>) ทุกใบ</>}
        visual={<DocsToContext mode="wrong" />}
      />
      <Error
        id="47-011"
        section={RETRIEVER}
        topic="retriever"
        phase="watchout"
        title={<>ค้นไม่เจอแล้วยังได้บริบทที่ไม่ว่าง</>}
        symptom={<>โมเดลตอบทั้งที่ไม่มีประโยคของเราในบริบท</>}
        cause={<>วางข้อความอย่าง &quot;ไม่พบเอกสาร&quot; ลงในบริบท</>}
        fix={<>คืน <C>&quot;&quot;</C> — กฎของบท 46 จะตอบ &quot;ไม่ทราบ&quot; เอง</>}
        visual={<DocsToContext mode="empty" />}
      />

      <Steps
        id="47-012"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/47-retriever/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 47</C></>,
        ]}
      />
      <Output
        id="47-013"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="47-014"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="47-015"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>asRetriever({'{ k }'})</C> คืน runnable</>,
          <><C>invoke(คำถาม)</C> คืน <C>Document[]</C></>,
          <>ต่อ <C>pageContent</C> เป็น <C>{'{context}'}</C> คั่นด้วยบรรทัดว่าง</>,
          <>บท 48: ต่อเข้ากับแม่แบบบท 46</>,
        ]}
        visual={<RetrieverSlot />}
      />
      <Sources
        id="47-016"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/retrieval">LangChain: Retrieval</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/knowledge-base">LangChain: knowledge base</A>,
          <A href="https://reference.langchain.com/javascript/langchain-core/vectorstores/VectorStoreRetriever">API: VectorStoreRetriever</A>,
          <>playground: <C>lessons/47-retriever/lesson.ts</C></>,
          <><C>@langchain/core</C>: k = 4</>,
        ]}
      />
    </Deck>
  );
}
