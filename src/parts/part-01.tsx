import {
  A, Anatomy, B, C, Code, Cover, Deck, Error, Explain, Objectives, Output, Sources, Steps, Summary, Topic,
} from '../components';
import { Exchange, KeyPlace, ReplyShape, RequestAnatomy } from '../visuals/part-01';
import { listings, meta, outputs, topics } from './part-01.data';

const REQUEST = 'คำขอที่ส่งไป';
const REPLY = 'คำตอบที่ได้กลับมา';

export default function Part01() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      <Cover
        id="1-001"
        section="Opening"
        title={<>เรียกโมเดลด้วย HTTP ธรรมดา</>}
        body={<>บทแรกของคอร์ส: ส่งคำถามหนึ่งข้อไปที่ Groq แล้วดู <B>JSON ดิบ</B>ที่ตอบกลับมาทั้งก้อน</>}
        visual={<Exchange />}
      />
      <Objectives
        id="1-002"
        section="Opening"
        title={<>จบบทนี้ทำอะไรได้</>}
        items={[
          <>อธิบายได้ว่า LLM API คือบริการบนเซิร์ฟเวอร์ ไม่ใช่ไลบรารี</>,
          <>ส่งคำถามไปที่ Groq ด้วย <C>axios.post</C> ได้</>,
          <>ได้ JSON ดิบกลับมา และรู้ว่าบท 02 จะอ่านอะไร</>,
        ]}
      />
      <Explain
        id="1-003"
        section="Opening"
        title={<>LLM คือบริการบนเซิร์ฟเวอร์</>}
        body={<>โมเดลคือโปรแกรมที่รับข้อความแล้วเขียนตอบ · เราไม่ได้ติดตั้งมันลงเครื่อง เราแค่ส่ง HTTP ไปขอให้เครื่องของ Groq ตอบ</>}
        visual={<Exchange highlight="server" />}
      />

      <Topic
        id="1-004"
        section={REQUEST}
        topic="request"
        title={<>คำขอที่ส่งไป</>}
        body={<>หนึ่งคำขอมีสามส่วน: URL · header · body</>}
        visual={<RequestAnatomy />}
      />
      <Explain
        id="1-005"
        section={REQUEST}
        topic="request"
        phase="know"
        title={<>หนึ่งคำขอ พาสามส่วนไปด้วยกัน</>}
        body={<>POST คือการส่งข้อมูลไปให้เซิร์ฟเวอร์ คำขอหนึ่งก้อนจึงมี URL, header และ body อยู่ในนั้น</>}
        visual={<RequestAnatomy highlight="request" />}
      />
      <Anatomy
        id="1-006"
        section={REQUEST}
        topic="request"
        phase="parts"
        title={<>URL คือที่อยู่ของปลายทาง</>}
        pieces={[
          { text: 'const GROQ_URL = ' },
          { text: '"https://api.groq.com', n: 1 },
          { text: '/openai', n: 2 },
          { text: '/v1/chat/completions"', n: 3 },
          { text: ';' },
        ]}
        items={[
          <><C>"https://api.groq.com</C> คือเครื่องของ Groq</>,
          <><C>/openai</C> แปลว่าใช้รูปแบบเดียวกับ OpenAI</>,
          <><C>/v1/chat/completions</C> คือบริการที่สร้างคำตอบ</>,
        ]}
      />
      <Anatomy
        id="1-007"
        section={REQUEST}
        topic="request"
        phase="parts"
        title={<>key ไปกับ header ไม่ใช่ body</>}
        body={<>key คือรหัสที่บอกว่าเราเป็นใคร</>}
        pieces={[
          { text: 'Authorization', n: 1 },
          { text: ': ' },
          { text: '`Bearer ', n: 2 },
          { text: '${' },
          { text: 'process.env', n: 3 },
          { text: '.' },
          { text: 'GROQ_API_KEY', n: 4 },
          { text: '}`,' },
        ]}
        items={[
          <>header ที่พา key ไป</>,
          <>คำว่า <C>Bearer</C> กับวรรคหนึ่งครั้ง</>,
          <><C>process.env</C> อ่านค่าตอนรัน</>,
          <>ชื่อ key ใน <C>.env</C></>,
        ]}
      />
      <Explain
        id="1-008"
        section={REQUEST}
        topic="request"
        phase="parts"
        title={<>body เป็น JSON ที่บอกว่าอยากได้อะไร</>}
        body={<>สามฟิลด์: <C>model</C> ชื่อโมเดล · <C>messages</C> ข้อความของเรา · <C>max_tokens</C> เพดานความยาวคำตอบ</>}
        visual={<RequestAnatomy highlight="body" />}
      />
      <Code
        id="1-009"
        section={REQUEST}
        topic="request"
        phase="example"
        title={<>รวมเป็นการเรียกครั้งเดียว</>}
        body={<><C>axios.post</C> รับสามอย่าง: url, body และ config ที่ซ่อน header ไว้</>}
        snippet="example"
        lines={[[18, 30]]}
      />
      <Error
        id="1-010"
        section={REQUEST}
        topic="request"
        phase="watchout"
        title={<>ฝัง key ไว้ในไฟล์โค้ด</>}
        symptom={<>key ติดขึ้น Git ไปกับ repo</>}
        cause={<>พิมพ์ key เป็นข้อความตรงๆ ในไฟล์ <C>.ts</C></>}
        fix={<>เก็บใน <C>.env</C> แล้วอ่านด้วย <C>process.env.GROQ_API_KEY</C></>}
        visual={<KeyPlace />}
      />
      <Error
        id="1-011"
        section={REQUEST}
        topic="request"
        phase="watchout"
        title={<>ลืมคำว่า Bearer หน้า key</>}
        symptom={<>API ตอบ 401</>}
        cause={<>header ต้องเป็น <C>Bearer &lt;key&gt;</C> ไม่ใช่ key เดี่ยวๆ</>}
        fix={<>เติม <C>Bearer</C> กับวรรคหนึ่งครั้งหน้า key</>}
        visual={<RequestAnatomy highlight="header" wrong />}
      />

      <Topic
        id="1-012"
        section={REPLY}
        topic="reply"
        title={<>คำตอบที่ได้กลับมา</>}
        body={<>ได้ JSON ก้อนหนึ่ง ไม่ใช่ข้อความ</>}
        visual={<ReplyShape />}
      />
      <Explain
        id="1-013"
        section={REPLY}
        topic="reply"
        phase="know"
        title={<>ข้างในก้อนนั้นมีมากกว่าคำตอบ</>}
        body={<>ก้อนเดียวมีทั้งข้อมูลของโมเดลและคำตอบของมัน · บท 02 จะพาไปเปิดดูข้างใน</>}
        visual={<ReplyShape highlight="object" />}
      />
      <Output
        id="1-014"
        section={REPLY}
        topic="reply"
        phase="example"
        title={<>ของจริงจากการรันครั้งหนึ่ง</>}
        body={<>ตัดมาแค่หัวไฟล์ ที่เหลือยาวกว่านี้อีกมาก</>}
        snippet="example"
      />

      <Steps
        id="1-015"
        section="Closing"
        title={<>ลงมือทำใน playground</>}
        items={[
          <>เปิด <C>lessons/01-axios-call/lesson.ts</C></>,
          <>เขียนโค้ดใต้บรรทัด 👉 ของข้อ 1</>,
          <>รัน <C>pnpm lesson 01</C></>,
        ]}
      />
      <Output
        id="1-016"
        section="Closing"
        title={<>รันบน branch main: ยังไม่ได้ทำ</>}
        body={<>ข้อ 1 ยังเป็น <C>todo()</C> อยู่</>}
        snippet="run-main"
      />
      <Output
        id="1-017"
        section="Closing"
        title={<>รันบน branch solutions: ผ่าน</>}
        body={<>เขียนเหมือนกันแล้ว ได้ ✅</>}
        snippet="run-solutions"
      />
      <Summary
        id="1-018"
        section="Closing"
        title={<>จบบทนี้</>}
        items={[
          <>LLM API คือ HTTP POST ไปที่เซิร์ฟเวอร์ของเจ้าของโมเดล</>,
          <><C>axios.post</C> รับ url, body, config</>,
          <>ได้ JSON ดิบกลับมา บท 02 อ่านคำตอบจากข้างใน</>,
        ]}
      />
      <Sources
        id="1-019"
        section="Closing"
        title={<>แหล่งที่มา</>}
        items={[
          <A href="https://console.groq.com/docs/api-reference">console.groq.com/docs/api-reference</A>,
          <A href="https://console.groq.com/docs/openai">console.groq.com/docs/openai</A>,
          <A href="https://console.groq.com/docs/quickstart">console.groq.com/docs/quickstart</A>,
          <A href="https://platform.openai.com/docs/api-reference/authentication">OpenAI: authentication (Bearer)</A>,
        ]}
      />
    </Deck>
  );
}
