# AGENTS.md

คู่มือทำงานร่วมกันของ AI agents ในโปรเจกต์ `ApoRaviz_Portfolio`

ไฟล์นี้เป็น shared working agreement สำหรับ Codex, Claude และ AI ตัวอื่น ให้อ่านก่อนแก้ code หรือ docs เสมอ

## กฎร่วมของ ApoRaviz

ใช้ [กฎกลาง 24 ข้อ](../ApoRaviz_Workspace_Docs/WORKSPACE_RULES.md#phase-1) และ [ขั้นตรวจความรู้](../ApoRaviz_Workspace_Docs/AI_UPDATE_RULE.md#knowledge-check) ร่วมกับข้อจำกัดของโครงการ ประเมินความเสี่ยงตามงาน อธิบายภาพรวมเป็นภาษาไทยก่อน ไม่สอบหรือขอให้เล่ากลับ ถ้าเจ้าของให้คุยอย่างเดียว ขอแผน หรือห้ามแก้ไฟล์ ให้งดเขียนทุกที่และตอบในห้องเดิม งดสร้างห้องเรียนหรือ Page เพิ่ม

- ก่อนส่งมอบให้ AI ที่รับงาน [ตรวจงานเชิงรุก](../ApoRaviz_Workspace_Docs/WORKSPACE_RULES.md#proactive-review) ตามขอบเขตและความเสี่ยง เทียบเส้นทางผู้เข้าชมจากหน้าแนะนำไปถึงผลงานและลิงก์ปลายทางกับแนวทางภาพของเว็บ ตรวจการเข้าถึงบนมือถือ คีย์บอร์ด และการแสดงผลเมื่อเปิดลิงก์ตรงตามส่วนที่เปลี่ยน
- ก่อนจบทุกงานรวมถึงคำถามและการวิเคราะห์ ให้ AI ที่รับงานตรวจความรู้เอง หากไม่มีประเด็นใช้ซ้ำให้งดแก้ ถ้ามีให้ค้นและอ่านบทเดิม ครบแล้วส่งลิงก์ ขาดหรือผิดให้เติมหรือแก้ที่เดิม สร้างบทใหม่เฉพาะเมื่อจำเป็นและยังไม่มีที่เหมาะ
- ภายในขอบเขตที่อนุญาตให้บันทึกอัตโนมัติในเครื่องตาม [แนวทางเขียน](../ApoRaviz_Workspace_Docs/TEACHING_RULES.md) ใช้เฉพาะตัวอย่างที่ยืนยันได้และเปิดเผยได้ เก็บหลักฐานเฉพาะระบบในโครงการ ห้ามส่งข้อมูลลูกค้า ข้อมูลส่วนตัว ความลับ หรือบันทึกดิบไป WorkDocs
- เมื่อแก้ WorkDocs ให้ทำตาม [ขั้นตรวจ WorkDocs](../ApoRaviz_Workspace_Docs/docs/HANDOFF.md#ตรวจเมื่อแก้ไข) จากรากคลังนั้นและตรวจหน้าที่เปลี่ยน แล้วแจ้งผล ลิงก์ หรือเหตุผลที่ไม่แก้ในห้องงานเดิม หากไม่มีโฟลเดอร์ข้างเคียงให้เทียบ [ต้นฉบับบน GitHub](https://github.com/ApoRaviz/ApoRaviz_Workspace_Docs) ตามสิทธิ์ รุ่นอาจต่างกัน ถ้ายังตรวจหรือเขียนไม่ได้ให้แจ้งส่วนที่ค้าง ห้ามเผยแพร่ก่อนได้รับคำสั่ง

## Project Snapshot

- ทำอะไร: เว็บ profile / showcase / job site ของ ApoRaviz + hub link ไปโปรเจกต์ลูก
- Stack: Angular + Tailwind CSS + standalone components + signals + SSR/prerender, deploy GitHub Pages
- Node: ตาม `.nvmrc` / `../ApoRaviz_Workspace_Docs/baseline.md`
- ใช้งานเป็นเว็บแสดงผลงาน เก็บรายละเอียดเฉพาะของเว็บไซต์ในโครงการ

รายละเอียดเต็มอยู่ใน `README.md` และ `docs/`

## Workspace Rule

ใช้ [รุ่นตั้งต้น](../ApoRaviz_Workspace_Docs/baseline.md) และ [คู่มือเริ่มโครงการ](../ApoRaviz_Workspace_Docs/NEW_PROJECT_GUIDE.md) เมื่อเกี่ยวข้อง เทียบรุ่นกับไฟล์และข้อกำหนดที่ใช้จริงในโครงการ

## Project-specific Skill

tone / design direction / section ownership เฉพาะเว็บนี้อยู่ใน `.codex/skills/angular-portfolio-mentor/SKILL.md` — ยึดอันนั้นสำหรับงาน design ของ Portfolio

## Commands (machine-agnostic — ใช้ได้ทั้ง PC และ Mac)

```bash
# เลือก Node version ก่อน: macOS `nvm use`, Windows `nvm use <version จาก .nvmrc>`
npm install
npm start
npm run build
npm run test:ci
```

อย่า hardcode path เต็มของ Node เพราะ PC กับ Mac path ต่างกัน — `.nvmrc` + `../ApoRaviz_Workspace_Docs/baseline.md` คือความจริงเดียว

## Before Finishing

- build/test รันแล้ว หรือบอกเหตุผลสั้น ๆ
- ตรวจความรู้ตามกฎร่วมและรายงานผลรวมกับงานที่ส่งมอบ
- handoff ให้ agent ถัดไปเข้าใจสถานะจากไฟล์ใน repo

## การรับช่วงงาน

เริ่มจาก [คู่มือรับช่วง](docs/HANDOFF.md) แล้วอ่านเอกสารต้นทางตามหัวข้อ ตรวจ branch, HEAD และงานค้างก่อนใช้ข้อสรุปเดิม เมื่อบันทึกภายในขอบเขตที่อนุญาต ให้ตรวจข้อมูลเดิมก่อนแก้ที่ต้นทาง ระบุวันที่ ฐานโค้ด หลักฐาน ผลกระทบ สิ่งที่ยังไม่ยืนยัน และวิธีตรวจต่อ หากเป็นข้อสันนิษฐานให้ระบุชัดเจน อัปเดตคู่มือรับช่วงเมื่อจุดเริ่มงานเปลี่ยน ห้ามใส่ข้อมูลลับ ข้อมูลลูกค้า หรือ log ดิบ และตรวจลิงก์ก่อนจบงาน

งานทั่วไปใช้ main ใน checkout เดิมเมื่อไม่มีงานอื่นปะปน งานใหญ่ที่ต้องแยกการทดลองจึงพิจารณา branch หรือ worktree ตามขอบเขตที่ตกลง ตรวจผลของ CI และการเผยแพร่ก่อนส่งงานเสมอ
