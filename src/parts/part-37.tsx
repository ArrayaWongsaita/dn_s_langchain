import { A, Anatomy, C, Code, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary } from '../components';
import { FormulaPieces, LengthTriangle, MismatchDims, ThreeCases, TwoVectors, WhyDivide, ZeroVector } from '../visuals/part-37';
import { listings, meta, outputs, topics } from './part-37.data';

const COSINE = 'ความใกล้ของเวกเตอร์';

export default function Part37() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="37-001"
        section="Opening"
        title={<>วัดความใกล้ของเวกเตอร์</>}
        body={<>จบบทนี้คุณเขียน cosine similarity เองได้ และอ่านค่าที่ได้ว่า 1, 0, -1 แปลว่าอะไร</>}
        visual={<TwoVectors />}
      />
      <Objectives
        id="37-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>อ่านค่า 1, 0 และ -1 ออกว่าหมายถึงอะไร</>,
          <>คำนวณ dot และความยาวเวกเตอร์ได้ด้วยมือ</>,
          <>เขียน <C>cosineSimilarity</C> ได้เอง</>,
        ]}
      />

      <Explain
        id="37-003"
        section={COSINE}
        topic="cosine"
        phase="know"
        title={<>สองเวกเตอร์มีมุมระหว่างกัน</>}
        body={<>cosine similarity ให้เลขตัวเดียว บอกว่าสองเวกเตอร์ชี้ทางเดียวกันแค่ไหน · มุมยิ่งเล็ก ค่ายิ่งใกล้ 1</>}
        visual={<TwoVectors highlight="angle" />}
      />
      <Explain
        id="37-004"
        section={COSINE}
        topic="cosine"
        phase="know"
        title={<>ค่าที่ได้มีสามแบบ</>}
        body={<>ค่าอยู่ระหว่าง -1 ถึง 1 · ตัวเลขบอกแค่มุม ไม่บอกความยาว</>}
        visual={<ThreeCases />}
      />

      <Explain
        id="37-005"
        section={COSINE}
        topic="cosine"
        phase="parts"
        title={<>สูตรมีสามส่วน</>}
        body={<>ตัวเศษคือ dot · ตัวส่วนคือความยาวของ a คูณความยาวของ b · หารแล้วเหลือแต่ทิศทาง</>}
        visual={<FormulaPieces />}
      />
      <Code
        id="37-006"
        section={COSINE}
        topic="cosine"
        phase="parts"
        title={<>dot: ผลคูณทีละคู่รวมกัน</>}
        body={<>dot((2,1), (1,2)) = 2×1 + 1×2 = 4 · ฟังก์ชันนี้ให้มาแล้ว</>}
        snippet="lesson"
        lines={[[24, 30]]}
      />
      <Explain
        id="37-007"
        section={COSINE}
        topic="cosine"
        phase="parts"
        title={<>ความยาว: รากที่สองของ dot(v, v)</>}
        body={<>เวกเตอร์ (3,4) ยาว 5 เพราะ dot(v, v) = 3² + 4² = 25 แล้ว √25 = 5</>}
        visual={<LengthTriangle />}
      />
      <Explain
        id="37-008"
        section={COSINE}
        topic="cosine"
        phase="parts"
        title={<>ทำไมต้องหารด้วยความยาว</>}
        body={<>dot ให้เวกเตอร์ยาวชนะ: คู่ที่ทางเดียวกันได้ 3 แต่อีกคู่ที่เอียงกว่าได้ 4 · หารแล้วคู่ที่ทางเดียวกันชนะ (1 กับ 0.71)</>}
        visual={<WhyDivide />}
      />

      <Example
        id="37-009"
        section={COSINE}
        topic="cosine"
        phase="example"
        title={<>ผลจริงจาก example()</>}
        body={<>ทั้งสองค่าเป็น dot ยังไม่ใช่ cosine · ต้องหารด้วยความยาวก่อน</>}
        snippet="example"
        lines={[[36, 39]]}
        highlight={[[36, 37]]}
      />
      <Anatomy
        id="37-010"
        section={COSINE}
        topic="cosine"
        phase="example"
        title={<>แทนสูตรด้วยเลขจริง</>}
        body={<>คู่ (2,1) กับ (1,2) เขียนมือ</>}
        pieces={[
          { text: 'cos = ' },
          { text: '4', n: 1 },
          { text: ' / ' },
          { text: '5', n: 2 },
          { text: ' = ' },
          { text: '0.8', n: 3 },
        ]}
        items={[
          <>dot = 2×1 + 1×2 = 4</>,
          <>√5 × √5 = 5 เพราะยาว √5 ทั้งคู่</>,
          <>4 ÷ 5 = 0.8</>,
        ]}
      />

      <Error
        id="37-011"
        section={COSINE}
        topic="cosine"
        phase="watchout"
        title={<>เวกเตอร์ศูนย์ทำให้หารด้วยศูนย์</>}
        symptom={<>ได้ NaN ไม่ใช่ 0</>}
        cause={<>ความยาวของ (0,0) เป็น 0 แล้วเจอ 0 หาร 0</>}
        fix={<>ถ้าความยาวตัวใดเป็น 0 ให้คืน 0</>}
        visual={<ZeroVector />}
      />
      <Error
        id="37-012"
        section={COSINE}
        topic="cosine"
        phase="watchout"
        title={<>เวกเตอร์คนละมิติเทียบกันไม่ได้</>}
        symptom={<>ได้เลขที่ดูปกติ แต่ไม่มีความหมาย</>}
        cause={<>dot วนตามความยาวของ a แล้วหยุด ตัวที่เกินมาถูกทิ้ง</>}
        fix={<>ตรวจความยาวให้เท่ากันก่อน แล้วจึงคำนวณ</>}
        visual={<MismatchDims />}
      />

      <Steps
        id="37-013"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/37-cosine-similarity/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 37</C></>,
        ]}
      />
      <Output
        id="37-014"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="37-015"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="37-016"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>cosine similarity = dot หารด้วยความยาวทั้งสอง</>,
          <>1 = ทางเดียวกัน · 0 = ตั้งฉาก · -1 = สวนทาง</>,
          <>บท 38: เอาค่านี้ไปเรียงว่าประโยคไหนใกล้ที่สุด</>,
        ]}
      />
      <Sources
        id="37-017"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://en.wikipedia.org/wiki/Cosine_similarity">Wikipedia: Cosine similarity</A>,
          <>playground: <C>lessons/37-cosine-similarity/lesson.ts</C></>,
          <>playground: <C>@langchain/core</C> <C>dist/utils/math.js</C></>,
        ]}
      />
    </Deck>
  );
}
