import {
  A, Anatomy, C, Code, Compare, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary,
} from '../components';
import { EmbedOnce, EmptyTopK, FourSteps, NearestDocs, RankedList, SortMovesDocs } from '../visuals/part-38';
import { listings, meta, outputs, topics } from './part-38.data';

const SEARCH = 'ค้นด้วยความหมาย';

export default function Part38() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="38-001"
        section="Opening"
        title={<>ค้นด้วยความหมาย</>}
        body={<>จบบทนี้คุณค้นเอกสารด้วย embedding ได้ และหยิบมาแค่ไม่กี่ตัวที่ใกล้คำถามที่สุด</>}
        visual={<NearestDocs />}
      />
      <Objectives
        id="38-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>ทำไมค้นด้วยความหมายไม่ต้องมีคำตรงกัน</>,
          <>embed เอกสารทั้งชุดครั้งเดียว</>,
          <>ให้คะแนนทุกเอกสาร แล้วเก็บแค่ไม่กี่ตัว</>,
        ]}
      />

      <Explain
        id="38-003"
        section={SEARCH}
        topic="rank"
        phase="know"
        title={<>คำถามคือจุดหนึ่งบนแผนที่เอกสาร</>}
        body={<>embed เอกสารทุกข้อความเก็บไว้ก่อน · คำถามใหม่ก็ embed เป็นอีกจุด · เก็บไว้ k ตัวที่ใกล้ที่สุด</>}
        visual={<NearestDocs highlight="near" />}
      />
      <Explain
        id="38-004"
        section={SEARCH}
        topic="rank"
        phase="know"
        title={<>สี่ขั้นตอนจากเอกสารถึง k คำตอบ</>}
        body={<>เตรียมเอกสารครั้งเดียว ตอนถามทำอีกสามขั้น · ไม่ส่งทั้งกองให้โมเดล อ่านแค่ไม่กี่ตัว</>}
        visual={<FourSteps />}
      />

      <Code
        id="38-005"
        section={SEARCH}
        topic="rank"
        phase="parts"
        title={<>เอกสารทั้งชุด แปลงในคำขอเดียว</>}
        body={<><C>embedDocuments</C> รับ array ของข้อความ คืนเวกเตอร์เรียงตามลำดับเดิม · <C>embedDocs</C> ใส่ id <C>d0</C>, <C>d1</C> … ให้</>}
        snippet="lesson"
        lines={[[43, 46]]}
        highlight={[[44, 44]]}
      />
      <Explain
        id="38-006"
        section={SEARCH}
        topic="rank"
        phase="parts"
        title={<>คำถามจ่ายทุกครั้ง เอกสารจ่ายครั้งเดียว</>}
        body={<><C>embedQuery</C> แปลงคำถามหนึ่งข้อความ · เวกเตอร์ของเอกสารถูกเก็บไว้แล้ว จึงไม่ต้อง embed ซ้ำ</>}
        visual={<EmbedOnce highlight="query" />}
      />
      <Anatomy
        id="38-007"
        section={SEARCH}
        topic="rank"
        phase="parts"
        title={<>ทุกเอกสารได้คะแนนหนึ่งค่า</>}
        body={<>เรียกครั้งเดียวต่อหนึ่งเอกสาร · ยิ่งใกล้ 1 ยิ่งใกล้ความหมาย</>}
        pieces={[
          { text: 'cosineSimilarity(', n: 1 },
          { text: 'queryVector', n: 2 },
          { text: ', ' },
          { text: 'doc.vector', n: 3 },
          { text: ')' },
        ]}
        items={[
          <>ฟังก์ชันจากบท 37 (ให้มาแล้ว)</>,
          <>เวกเตอร์ของคำถาม</>,
          <>เวกเตอร์ของเอกสารหนึ่งตัว</>,
        ]}
      />
      <Explain
        id="38-008"
        section={SEARCH}
        topic="rank"
        phase="parts"
        title={<>เรียงจากมากไปน้อย แล้วตัดเหลือ k</>}
        body={<>เรียงด้วย <C>b.score - a.score</C> · คะแนนมากอยู่บน · เก็บ k ตัวแรก ที่เหลือทิ้ง</>}
        visual={<RankedList highlight="cut" />}
      />

      <Example
        id="38-009"
        section={SEARCH}
        topic="rank"
        phase="example"
        title={<>ผลจริง: ห้าข้อความถูกจัดอันดับ</>}
        body={<>คำถาม วิธีทำไข่เจียว · <C>example()</C> embed โน้ตห้าข้อความแล้วให้คะแนนทุกตัว</>}
        snippet="example"
        lines={[[56, 57]]}
        highlight={[[57, 57]]}
      />
      <Compare
        id="38-010"
        section={SEARCH}
        topic="rank"
        phase="example"
        title={<>ค้นด้วยคำ กับค้นด้วยความหมาย</>}
        left={<>เจอเฉพาะข้อความที่มีคำนั้น</>}
        right={<>เจอทุกข้อความ เรียงตามคะแนน</>}
        takeaway={<>คำถาม วิธีทำไข่เจียว · ต้มยำกุ้งได้ 0.631 ทั้งที่ไม่มีคำนี้</>}
        visual={<RankedList highlight="meaning" />}
      />

      <Error
        id="38-011"
        section={SEARCH}
        topic="rank"
        phase="watchout"
        title={<><C>sort</C> เรียง array ตัวมันเอง</>}
        symptom={<>docs ของคนเรียกถูกสลับลำดับ</>}
        cause={<>เรียก <C>docs.sort(...)</C> บน array ที่รับเข้ามา</>}
        fix={<>ให้คะแนนลง array ใหม่ก่อน แล้วเรียงตัวใหม่นั้น</>}
        visual={<SortMovesDocs />}
      />
      <Error
        id="38-012"
        section={SEARCH}
        topic="rank"
        phase="watchout"
        title={<>ไม่มีเอกสาร หรือ k = 0</>}
        symptom={<>ได้ <C>undefined</C> แล้ว <C>.length</C> พัง</>}
        cause={<>เขียนโค้ดเผื่อว่ามีเอกสารเสมอ</>}
        fix={<>คืน <C>[]</C> เสมอ · k เกินจำนวนได้เท่าที่มี</>}
        visual={<EmptyTopK />}
      />

      <Steps
        id="38-013"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/38-semantic-rank/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 38</C></>,
        ]}
      />
      <Output
        id="38-014"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="38-015"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="38-016"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>embed เอกสารครั้งเดียว · embed คำถามทุกครั้ง</>,
          <>ให้คะแนนทุกเอกสารด้วย cosine similarity</>,
          <>เรียงมากไปน้อย เก็บแค่ k ตัวแรก</>,
          <>บท 39: เอกสารมาจากไฟล์จริง</>,
        ]}
      />
      <Sources
        id="38-017"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://en.wikipedia.org/wiki/Cosine_similarity">Wikipedia: Cosine similarity</A>,
          <A href="https://ai.google.dev/gemini-api/docs/embeddings">Gemini API: Embeddings</A>,
          <>playground: <C>@langchain/google-genai</C> <C>embeddings.d.ts</C></>,
          <>playground: <C>lessons/38-semantic-rank/lesson.ts</C></>,
        ]}
      />
    </Deck>
  );
}
