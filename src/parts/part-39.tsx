import {
  A, B, C, Code, Cover, Deck, Error, Explain, Objectives, Output, Sources, Steps, Summary,
} from '../components';
import { AnswerSource, FilesToDocs, LoaderFamily, SourceStable, ThreeDocs, Utf8 } from '../visuals/part-39';
import { listings, meta, outputs, topics } from './part-39.data';

const DOCS = 'เอกสารของ LangChain';

export default function Part39() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="39-001"
        section="Opening"
        title={<>โหลดเอกสารจากไฟล์</>}
        body={<>ข้อความในไฟล์บนเครื่องยังใช้กับ LangChain ไม่ได้ · บทนี้แปลงไฟล์ให้เป็น <B>Document</B></>}
        visual={<FilesToDocs />}
      />
      <Objectives
        id="39-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>บอกได้ว่า <B>Document</B> มีสองช่อง</>,
          <>โหลดไฟล์ <C>.txt</C> เป็น Document ได้</>,
          <>เขียน <C>loadFolder</C> ให้อ่านทั้งโฟลเดอร์ได้</>,
        ]}
      />

      <Explain
        id="39-003"
        section={DOCS}
        topic="documents"
        phase="know"
        title={<>ไฟล์หนึ่งไฟล์ ได้ <B>Document</B> หนึ่งอัน</>}
        body={<>โหลด (load) คืออ่านไฟล์แล้วห่อข้อความไว้ใน Document · สามไฟล์จึงได้สามอัน</>}
        visual={<FilesToDocs highlight="docs" />}
      />
      <Explain
        id="39-004"
        section={DOCS}
        topic="documents"
        phase="know"
        title={<>loader คือตัวอ่านที่คืน Document</>}
        body={<><C>TextLoader</C> ใช้กับไฟล์ <C>.txt</C> · PDF กับหน้าเว็บก็มี loader ของตัวเอง · ออกมาเป็น <B>Document</B> เหมือนกัน</>}
        visual={<LoaderFamily />}
      />

      <Explain
        id="39-005"
        section={DOCS}
        topic="documents"
        phase="parts"
        title={<>ช่องแรก <C>pageContent</C> คือข้อความทั้งไฟล์</>}
        body={<>เก็บข้อความดิบของเอกสารไว้ทั้งไฟล์ ไว้ให้ค้นและส่งให้โมเดล</>}
        visual={<FilesToDocs highlight="content" />}
      />
      <Explain
        id="39-006"
        section={DOCS}
        topic="documents"
        phase="parts"
        title={<>ช่องที่สอง <C>metadata</C> เก็บข้อมูลของข้อความ</>}
        body={<>ไม่ใช่เนื้อหา แต่เป็นข้อมูลเกี่ยวกับมัน เช่น มาจากไฟล์ไหน · ไม่ใส่ก็ได้</>}
        visual={<FilesToDocs highlight="metadata" />}
      />
      <Explain
        id="39-007"
        section={DOCS}
        topic="documents"
        phase="parts"
        title={<><C>metadata.source</C> บอกว่าเอกสารมาจากไฟล์ไหน</>}
        body={<>พอโมเดลตอบจากเอกสารได้ เราจะอ้างได้ว่าคำตอบมาจากไฟล์ไหน · บท{' '}49 ต่อตรงนี้</>}
        visual={<AnswerSource />}
      />

      <Code
        id="39-008"
        section={DOCS}
        topic="documents"
        phase="example"
        title={<>TextLoader อ่านไฟล์เดียว จบในสองบรรทัด</>}
        body={<><C>new TextLoader(file).load()</C> คืน array ของ Document · ไฟล์ข้อความหนึ่งไฟล์ได้หนึ่งอัน</>}
        snippet="example"
        lines={[[12, 12], [19, 26]]}
        highlight={[[20, 21]]}
      />
      <Output
        id="39-009"
        section={DOCS}
        topic="documents"
        phase="example"
        title={<>ผลจริงจาก <C>example()</C></>}
        body={<><C>pageContent</C> 254 ตัวอักษร · <C>metadata</C> บอกไฟล์ต้นทางของมัน</>}
        snippet="example"
      />

      <Error
        id="39-010"
        section={DOCS}
        topic="documents"
        phase="watchout"
        title={<>ปล่อยให้ source เป็น path เต็มของเครื่อง</>}
        symptom={<>ย้ายเครื่องแล้ว source เปลี่ยน</>}
        cause={<><C>TextLoader</C> เอาค่าที่ส่งไปใส่ source ตรงๆ</>}
        fix={<>เก็บเป็นชื่อไฟล์ ไม่ใช่ path</>}
        visual={<SourceStable />}
      />
      <Error
        id="39-011"
        section={DOCS}
        topic="documents"
        phase="watchout"
        title={<>ส่ง Buffer ดิบเข้า pageContent</>}
        symptom={<>TypeScript ฟ้องว่าไม่ใช่ string</>}
        cause={<><C>readFile(path)</C> คืน bytes ยังไม่เป็นข้อความ</>}
        fix={<><C>readFile(path, &quot;utf8&quot;)</C> ให้มันแปลงเป็นข้อความ</>}
        visual={<Utf8 />}
      />

      <Explain
        id="39-012"
        section="Closing"
        title={<>เอกสารจริงที่ข้อ 1 จะอ่าน</>}
        body={<>ในโฟลเดอร์ <C>docs/</C> มีไฟล์นโยบายของบริษัท อ่านทีละไฟล์แล้วจะได้ Document หนึ่งอัน</>}
        visual={<ThreeDocs />}
      />
      <Steps
        id="39-013"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/39-load-documents/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 39</C></>,
        ]}
      />
      <Output
        id="39-014"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="39-015"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนครบแล้ว ผ่านทั้งข้อ</>}
        snippet="run-solutions"
      />
      <Summary
        id="39-016"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>Document มีสองช่อง: <C>pageContent</C> กับ <C>metadata</C></>,
          <><C>metadata.source</C> บอกว่าเอกสารมาจากไหน</>,
          <>loader เปลี่ยนไฟล์เป็น Document · บท{' '}40 ตัดเอกสารยาวเป็นชิ้น</>,
        ]}
      />
      <Sources
        id="39-017"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/integrations/document_loaders">LangChain: document loaders</A>,
          <A href="https://reference.langchain.com/javascript/langchain-community/document_loaders/fs/pdf/PDFLoader">PDFLoader</A>,
          <A href="https://reference.langchain.com/javascript/langchain-community/document_loaders/web/cheerio/CheerioWebBaseLoader">CheerioWebBaseLoader</A>,
          <>playground: <C>lessons/39-load-documents/lesson.ts</C></>,
          <>playground: <C>@langchain/classic</C></>,
        ]}
      />
    </Deck>
  );
}
