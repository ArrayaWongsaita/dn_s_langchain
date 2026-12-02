import {
  A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary,
} from '../components';
import { DistanceScale, HandVsCall, ModelMismatch, QueryPath, ResultPair } from '../visuals/part-44';
import { listings, meta, outputs, topics } from './part-44.data';

const SEARCH = 'ค้นในตาราง';

export default function Part44() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="44-001"
        section="Opening"
        title={<>ค้นเอกสารด้วยความหมาย</>}
        body={<>ตารางของบท 43 มีเอกสารอยู่แล้ว · บทนี้ถามเป็นคำถาม แล้วให้ Postgres หาแถวที่ใกล้ที่สุดให้</>}
        visual={<QueryPath />}
      />
      <Objectives
        id="44-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>เรียก <C>similaritySearchWithScore</C> ได้คู่ Document กับคะแนน</>,
          <>อ่านคะแนนเป็นระยะทาง: น้อย = ใกล้</>,
          <>เขียน <C>findRelated</C> คืน <C>{'{ text, score }'}</C></>,
        ]}
      />

      <Explain
        id="44-003"
        section={SEARCH}
        topic="search"
        phase="know"
        title={<>บท 38 จัดอันดับเอง · บทนี้ให้ Postgres จัด</>}
        body={<>งานเดียวกัน: embed คำถาม เทียบกับทุกแถว เก็บ k อันแรก · ต่างที่ใครทำ</>}
        visual={<HandVsCall />}
      />
      <Explain
        id="44-004"
        section={SEARCH}
        topic="search"
        phase="know"
        title={<>คำถามเดินทางเดียว</>}
        body={<>ข้อความถูก embed เป็นเวกเตอร์ แล้ว Postgres เรียงแถวตาม <C>{'<=>'}</C> ให้ · store ทำสองขั้นนี้ในหนึ่งการเรียก</>}
        visual={<QueryPath highlight="sql" />}
      />

      <Anatomy
        id="44-005"
        section={SEARCH}
        topic="search"
        phase="parts"
        title={<>ชื่อเมธอดบอกสองอย่าง</>}
        pieces={[
          { text: 'store', n: 1 },
          { text: '.similaritySearch', n: 2 },
          { text: 'WithScore(', n: 3 },
          { text: 'query', n: 4 },
          { text: ', ' },
          { text: '2', n: 5 },
          { text: ')' },
        ]}
        items={[
          <>store ที่เปิดตารางไว้ (บท 42)</>,
          <>ค้นด้วยความหมาย อย่างบท 38</>,
          <>...และขอคะแนนมาด้วย</>,
          <>คำถามเป็นข้อความ ไม่ใช่เวกเตอร์</>,
          <>k: ขอมากสุดกี่ผล</>,
        ]}
      />
      <Explain
        id="44-006"
        section={SEARCH}
        topic="search"
        phase="parts"
        title={<>k คือจำนวนที่ขอ ไม่ใช่ที่รับประกัน</>}
        body={<>ขอบบนของจำนวนผล · ตารางมีสามแถว ขอ k=5 ก็ได้สาม · ตารางว่างก็ได้ array ว่าง</>}
        visual={<QueryPath highlight="topk" />}
      />
      <Explain
        id="44-007"
        section={SEARCH}
        topic="search"
        phase="parts"
        title={<>คะแนนที่ได้เป็นระยะทาง</>}
        body={<><C>{'<=>'}</C> ให้ระยะทาง cosine = 1 − ความเหมือน · 0 = ทางเดียวกัน · 2 = ตรงข้าม · น้อยกว่า = ใกล้กว่า · store คืนค่านี้ตรงๆ</>}
        visual={<DistanceScale />}
      />

      <Example
        id="44-008"
        section={SEARCH}
        topic="search"
        phase="example"
        title={<>ของจริง: ห้าข้อความ k=2</>}
        body={<>เก็บโน้ตห้าอันแล้วถาม <C>อากาศวันนี้</C> · ผลที่สองเป็นเรื่องบอลเพราะในตารางไม่มีอะไรใกล้กว่านั้น</>}
        snippet="example"
        lines={[[62, 63], [65, 65]]}
        highlight={[[63, 63]]}
      />
      <Explain
        id="44-009"
        section={SEARCH}
        topic="search"
        phase="example"
        title={<>หนึ่งผลคือคู่ของเอกสารกับตัวเลข</>}
        body={<>store คืน array ของคู่ <C>{'[Document, score]'}</C> · ข้อความอยู่ที่ <C>doc.pageContent</C> · ตัวเลขคือระยะทาง</>}
        visual={<ResultPair />}
      />

      <Error
        id="44-010"
        section={SEARCH}
        topic="search"
        phase="watchout"
        title={<>สับสนระยะทางกับความเหมือน</>}
        symptom={<>ผลที่ใกล้ที่สุดไปอยู่ล่าง</>}
        cause={<>เรียงมากไปน้อย ทั้งที่น้อย = ใกล้</>}
        fix={<>เชื่อลำดับที่ store คืนมา หรือเรียงจากน้อยไปมาก</>}
        visual={<DistanceScale wrong />}
      />
      <Error
        id="44-011"
        section={SEARCH}
        topic="search"
        phase="watchout"
        title={<>ฝังคำถามด้วยโมเดลอื่น</>}
        symptom={<>ระยะทางไม่มีความหมาย หรือมิติไม่ตรง</>}
        cause={<>ตอนเก็บ 768 มิติ · ตอนค้นคนละโมเดล</>}
        fix={<>ใช้ <C>makeEmbeddings()</C> ตัวเดียวกันทั้งสองทาง</>}
        visual={<ModelMismatch />}
      />

      <Steps
        id="44-012"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/44-pgvector-search/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 44</C></>,
        ]}
      />
      <Output
        id="44-013"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="44-014"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="44-015"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <><C>similaritySearchWithScore</C> embed คำถามแล้วค้น</>,
          <>ได้คู่ <C>{'[Document, score]'}</C> ใกล้สุดก่อน</>,
          <>score เป็นระยะทาง น้อย = ใกล้</>,
          <>บท 45: กรองด้วย metadata</>,
        ]}
        visual={<QueryPath />}
      />
      <Sources
        id="44-016"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/integrations/vectorstores/pgvector">LangChain JS: PGVectorStore</A>,
          <A href="https://github.com/pgvector/pgvector#querying">pgvector: cosine distance</A>,
          <>playground: <C>lessons/44-pgvector-search/lesson.ts</C></>,
          <><C>@langchain/pgvector</C> <C>dist/vectorstores.js</C></>,
        ]}
      />
    </Deck>
  );
}
