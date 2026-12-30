# Next Actions

อ่าน [คู่มือรับช่วง](HANDOFF.md) และ [กฎโครงการ](../AGENTS.md) ก่อนเลือกงานจากรายการนี้

ใช้ไฟล์นี้เพื่อจำงานถัดไปแบบสั้น ๆ ส่วน roadmap ใหญ่ยังอยู่ที่ `docs/implementation-plan.md` และสิ่งที่ทำเสร็จแล้วอยู่ที่ `docs/progress.md`

## Current Focus

ทำ Portfolio ให้พร้อมโชว์จริงหลังจาก resume, SEO และ Open Graph เริ่มใช้งานได้แล้ว

เป้าหมายรอบถัดไป:

- ให้ข้อมูลหน้าเว็บตรงกับ `public/resume.pdf` และ `public/resume.png`
- ทำ Open Graph image จริงสำหรับเวลาแชร์ link
- ตรวจหน้าเว็บก่อน commit/push รอบต่อไป

## Resume Alignment Rule

`public/resume.pdf` และ `public/resume.png` คือ source of truth สำหรับข้อมูลอาชีพ

หน้าเว็บสามารถเขียนสั้นกว่า resume ได้ และไม่จำเป็นต้องใช้คำที่ดูยกตัวเอง เช่น `Senior` หรือ `expert` ใน hero/profile role แต่ต้องไม่ขัดกันในเรื่องเหล่านี้:

- ชื่อ, role, contact, GitHub และ portfolio URL
- ทักษะหลักใน Loadout
- บริษัท ตำแหน่ง ช่วงเวลา และเนื้อหาหลักใน Journey
- selected projects ที่ต้องการโชว์ต่อ recruiter หรือคนที่เปิด portfolio

## Do Next

- [ ] เทียบรายการ Resume เดิมกับ [คู่มือรับช่วง](HANDOFF.md) เมื่อทำงานในส่วนนั้น
- [ ] สร้าง Open Graph image จริง เช่น `public/portfolio-og.png` ขนาด 1200x630
- [ ] เปลี่ยน `og:image` และ `twitter:image` ใน `src/index.html` ให้ใช้รูป Open Graph ใหม่
- [x] ปรับ `Tool Loadout` ใน `PortfolioDataService` ให้ยึด skill จาก `public/resume.png`
- [x] ปรับ `Build Journey` ใน `PortfolioDataService` ให้สอดคล้องกับ experience ใน resume
- [ ] ตรวจ accessibility ของ nav, buttons, links และ contact section
- [ ] Run build แล้วตรวจว่า title/meta/resume links ยังถูกต้อง
- [ ] เมื่อเจ้าของสั่ง commit และ push ให้ตรวจ [CI และ Pages](architecture.md#cicd-flow) แล้วตรวจภาพตัวอย่างเมื่อแชร์ลิงก์

## Portfolio Data Notes

ดู [PortfolioDataService](../src/app/services/portfolio-data.service.ts) คู่กับ [การแสดงแต่ละบท](architecture.md#ui-state-flow)

- Cover และ Profile ใช้ `cover`, `profile`, `profileCopy` และ `profileArtwork`
- Loadout ใช้ `loadout()` และ `builds()` ตรวจทักษะกับ Resume
- Journey ใช้ `journey()` ที่แปลงจาก `experiences()` ตรวจประวัติกับ Resume และเล่าแบบสั้นโดยเน้นผลของงาน
- Quests ใช้ `quests()` จาก `visibleProjects()` ตรวจข้อมูล `projects` ก่อนเพิ่มผลงาน

สำหรับ hero/profile role ให้ใช้ภาษาที่เจ้าของเว็บสบายใจ ไม่ต้องบังคับให้ตรงกับ resume แบบคำต่อคำ

โทนรวมของหน้าเว็บควรเป็น friendly, playful, learner, gamer-minded และเป็นกันเอง ส่วน `Journey` ให้ตรงตามหน้างานจริง

`Split Order TXT Tool` มีอยู่ใน resume แล้ว แต่ยังไม่ควรเพิ่มเป็น project card จนกว่าจะมี screenshot/หน้าอธิบาย หรือปรับปุ่ม project card ให้รองรับ GitHub-only tool โดยไม่ใช้คำว่า `Open Live`

## Later

- [ ] หากพบความรู้ Git หรือ VitePress ที่ใช้ซ้ำได้ ให้ตรวจบทเดิมใน WorkDocs ตามกฎโครงการ
- [ ] ตรวจความรู้ก่อนปิดงานตาม [กฎโครงการ](../AGENTS.md) และส่งลิงก์เรื่องที่เกี่ยวข้อง
- [ ] วาง publish flow สำหรับโปรเจกต์ลูก
- [ ] เพิ่ม unit tests สำหรับ service/form/SSR guards

## Memory Rule

```text
next-actions.md          = ตอนนี้ต้องทำอะไรต่อ
implementation-plan.md   = roadmap ใหญ่ของ Portfolio
progress.md              = สิ่งที่ทำเสร็จแล้ว
learning-resume.md       = บันทึกและรายการตรวจ Resume เดิม
ApoRaviz_Workspace_Docs  = ความรู้กลางที่เอาไปเรียนซ้ำได้
```

## Portfolio 2026 System Plan

รอบนี้เป็นแผนระยะยาวก่อนลงมือแก้ UI ใหญ่ เป้าหมายคือทำให้ Portfolio เป็นเว็บ profile/showcase/job site ที่น่าเชื่อในยุค 2026 โดยยังใช้สีหลักเดิม: dark/charcoal + orange accent

แนวคิดหลัก:

```text
Portfolio ไม่ต้องใหญ่ที่สุด
แต่ต้องทำให้คนเชื่อเร็วที่สุดว่า ApoRaviz ทำระบบงานจริง อธิบายงานเป็น และมีหลักฐานให้ดูต่อ
```

### Priority 1 - Share-ready Foundation

- [ ] ทำ `public/portfolio-og.png` ขนาด 1200x630 ให้เป็น OG image จริง
- [ ] เปลี่ยน `og:image` และ `twitter:image` ให้ชี้ไป `portfolio-og.png`
- [ ] ตรวจลิงก์ `Resume` บนเดสก์ท็อปและมือถือ
- [ ] ตรวจลิงก์ติดต่อ อีเมล โทรศัพท์ และ GitHub ที่แสดงจริง
- [ ] ตรวจ browser title, meta description, Open Graph output หลัง build
- [ ] ตรวจ deploy แล้วแชร์ LINE อีกครั้ง

### Priority 2 - Proof Of Work

- [ ] เพิ่มหรือปรับ section `Enterprise Systems Experience` สำหรับ WMS/TMS/ERP แบบไม่เปิดเผย code บริษัท
- [ ] ปรับ project card ให้เล่าแบบ `Problem -> Role -> Tech -> Result`
- [ ] เพิ่ม project screenshot/preview ที่โชว์ได้จริง
- [ ] เพิ่ม `Split Order TXT Tool` เมื่อมีรูปหรือคำอธิบายที่เหมาะกับ GitHub-only tool
- [ ] เพิ่ม `Confidential WMS/TMS/ERP` เป็น evidence card หรือ section เฉพาะ

### Priority 3 - Case Study Layer

- [ ] วางโครง case study summary สำหรับ `Split Order TXT Tool`
- [ ] วางโครง case study summary สำหรับ `ApoRaviz Workspace Docs`
- [ ] วางโครง case study summary สำหรับ `Confidential Enterprise Work`
- [ ] ให้ case study ใน Portfolio เป็นสรุปผลงาน ไม่ใช่บทเรียนกลาง

### Priority 4 - Bilingual TH/EN Experience

- [ ] วางแนวทาง `English-first` สำหรับ hiring/global audience และ `Thai support` สำหรับคนไทยที่อยากอ่านเร็ว
- [ ] เตรียม data model ให้รองรับข้อความแบบ `{ en, th }` ก่อนเพิ่ม UI toggle
- [ ] เพิ่มปุ่มเลือกภาษา `TH / EN` แบบเล็ก กระชับ และไม่รบกวน flow สมัครงาน
- [ ] เก็บค่าภาษาที่เลือกไว้ใน `localStorage` โดยต้อง guard browser API ให้ปลอดภัยกับ SSR
- [ ] เริ่มแปลเฉพาะ section สำคัญก่อน: Hero, About, Experience, Projects, Resume, Contact
- [ ] ก่อนเพิ่มไลบรารีแปลภาษา ให้อธิบายปัญหาที่แก้และทางเลือกที่ใช้ของเดิม

### Priority 5 - Personal Data And Security

- [ ] แยกข้อมูลทุกอย่างเป็น 3 กลุ่ม: `Public`, `Redacted`, `Private`
- [ ] ตรวจ `resume.pdf`, `resume.png`, และรูปอื่นใน `public/` ว่าไม่มีที่อยู่บ้าน, เลขบัตร, เงินเดือน, internal URL, real customer data, barcode, order number, หรือข้อมูลบริษัท
- [ ] ตรวจ metadata ของ PDF/image ก่อน publish ถ้ามีข้อมูลส่วนตัวหรือ path เครื่องให้ export ใหม่
- [ ] เล่า WMS/TMS/ERP แบบไม่ระบุชื่อบริษัท ลูกค้า warehouse location database schema หรือ screenshot จริงจากระบบบริษัท
- [ ] ถ้าต้องโชว์ผลลัพธ์ ให้ใช้ข้อมูลจำลอง mock data หรือคำอธิบายเชิง outcome เช่น `reduced manual work`, `improved picking flow`
- [ ] ตรวจ GitHub repo ว่าไม่มี `.env`, secret, token, API key, service account, private notes, หรือไฟล์จากบริษัท
- [ ] ตรวจ external links ให้ใช้ `rel="noopener noreferrer"` เมื่อเปิดแท็บใหม่
- [ ] [ฟอร์ม Contact](../src/app/components/contact/contact.component.ts) เปิดโปรแกรมอีเมลผ่าน `mailto:` หากจะเพิ่มระบบรับข้อความ ให้เตรียมการตรวจข้อมูล ป้องกันสแปม จำกัดคำขอ และกำหนดระยะเก็บข้อมูลก่อน
- [ ] ก่อนเพิ่ม analytics ให้ระบุข้อมูลที่เก็บ เหตุผล และผลต่อความเป็นส่วนตัว

### Priority 6 - Quality Foundation

- [ ] Accessibility pass: semantic HTML, focus state, alt text, button/link purpose
- [ ] Performance pass: image size, lazy loading, Core Web Vitals mindset
- [ ] Security pass: no secret in frontend, no unsafe DOM/HTML binding without reason
- [ ] 404/fallback route สำหรับ GitHub Pages ถ้าจำเป็น
- [ ] เพิ่ม test เฉพาะส่วนที่มี logic สำคัญ เช่น data service, link mapping, SSR guard

### Priority 7 - Optional Private/Admin Area

- [ ] ยังไม่เปิด SSO ให้ public portfolio
- [ ] ใช้ SSO เฉพาะเมื่อมี admin/private route จริง เช่น `/admin`, draft projects, private notes
- [ ] ถ้าทำ SSO ให้จดบทเรียน reusable ไป `ApoRaviz_Workspace_Docs` หมวด Auth/SSO/Angular guard

## Current Recommended Next Step

เริ่มจากงานที่มีผลต่อการแชร์และสมัครงานทันที:

```text
1. ทำ portfolio-og.png
2. อัปเดต og:image/twitter:image
3. ตรวจ resume buttons + contact links
4. วาง Enterprise Systems Experience section แบบยังไม่แตะ UI ใหญ่
```
