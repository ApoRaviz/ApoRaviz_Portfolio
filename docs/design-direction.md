# Design Direction

เอกสารนี้คือทิศทางใหม่ของเว็บ `ApoRaviz_Portfolio` หลังจากคุยกันว่าเว็บควรสื่อความเป็นตัวตนมากขึ้น

## Core Idea

เว็บนี้ไม่ควรเป็น portfolio template ที่พยายามดูเก่งหรือดูทางการเกินไป

เป้าหมายใหม่คือ:

```text
Gamer-minded developer profile
```

หรือพูดง่าย ๆ:

```text
โปรแกรมเมอร์ที่ชอบเกม สนุกง่าย แคร์คนรอบตัว และชอบสร้างของที่ใช้งานได้จริง
```

## Personality

สิ่งที่เว็บควรสื่อ:

- ชอบเล่นเกม
- เป็นโปรแกรมเมอร์
- รักเพื่อนและแคร์คนอื่น
- ง่าย ๆ สนุกสนาน
- ชอบ fantasy/RPG mood
- ชอบตัวละครผู้หญิงเท่ ๆ ใส่เกราะ ถือขวาน
- กำลังเติบโตและพัฒนาฝีมือ ไม่ต้องขายตัวเองว่าเป็นผู้เชี่ยวชาญ

## Content Balance

เว็บนี้มี 2 โหมดที่ต้องอยู่ด้วยกันให้พอดี:

- `Journey` ใช้ข้อมูลตามหน้างานจริง เช่น company, job title, period, WMS/TMS/ERP, reports, integration และ workflow ที่เคยทำ
- Hero, About, Loadout และ copy ทั่วไปใช้โทน friendly, playful, learner, gamer-minded และเป็นกันเอง

หลักคิด:

```text
ประวัติงานต้องจริงและชัด ส่วนบุคลิกหน้าเว็บต้องอบอุ่น สนุก และไม่โอ้อวด
```

ดังนั้นตำแหน่งจริงอย่าง `Senior Programmer` ใส่ใน Journey ได้ แต่ไม่จำเป็นต้องใช้คำว่า `Senior`, `expert`, หรือ `specialist` เป็นตัวตนหลักบน hero/profile

## Words To Avoid

ไม่ควรใช้คำเหล่านี้ใน copy หลักของเว็บ:

- pro
- professional
- expert
- guru
- master
- elite
- specialist ถ้าไม่จำเป็น

เหตุผล:

- เจ้าของเว็บไม่ได้อยากวางตัวเป็นผู้เชี่ยวชาญ
- โทนเว็บควรจริงใจ เป็นกันเอง และไม่โอ้อวด
- ให้ผลงานและวิธีคิดเล่าแทนคำใหญ่ ๆ

## Voice And Tone

ควรใช้ประโยคแบบ:

- I build web apps, small tools, bots, and automations.
- I like turning messy workflows into simple tools.
- I enjoy games, code, and helping people around me.
- Learning, building, and improving one project at a time.
- Friendly builder of web apps and useful systems.
- A practical developer with real enterprise experience, still learning and building one step at a time.

ไม่ควรใช้ประโยคแบบ:

- I deliver professional-grade solutions.
- I am an expert full-stack developer.
- I build enterprise-level scalable systems.

## Visual Mood

ApoRaviz Book เล่าเรื่องเหมือนเปิดหนังสือทีละบท ผสมบุคลิกคนเล่นเกมผ่านชื่อ Loadout และ Quests ให้ภาพและการเคลื่อนไหวช่วยนำสายตา หลีกเลี่ยงแถบวัดระดับทักษะและเอฟเฟกต์ที่บังข้อความ

## Color Palette

ยึดค่า `@theme` ใน [src/styles.css](../src/styles.css) เมื่อต้องใช้สีและตัวอักษร

- พื้นเล่มใช้ `--color-dark` การ์ดและเส้นขอบใช้ `--color-dark-card` และ `--color-dark-border`
- สีส้มอุ่นสำหรับปุ่มและจุดเน้นใช้ `--color-primary` กับ `--color-primary-light` ข้อความใช้กลุ่ม `--color-ink` ตรวจให้อ่านชัดบนพื้นหลังจริง
- หัวเรื่องใช้ `--font-display` เนื้อหาใช้ `--font-body` ส่วนเลขบทและป้ายสั้นใช้ `--font-mono`

## การนำทางในเล่ม

ใช้ชื่อและลำดับจาก [BookNavService](../src/app/services/book-nav.service.ts) ตาม [ตารางบทและเงื่อนไข](architecture.md#ui-state-flow) หน้าปกมีสารบัญสำหรับไปยังบทอื่น โลโก้พากลับ Cover ส่วนหัวมีลิงก์ Resume

บนจอใหญ่ให้เมนูด้านบนและแถบด้านข้างชี้บทเดียวกัน บนมือถือใช้ตัวเลือกบทและปุ่มก่อนหน้าและถัดไป คงการใช้คีย์บอร์ด ลิงก์ข้ามไปยังเนื้อหา และการลดการเคลื่อนไหวตาม [วิธีทดสอบ](commands.md#manual-ui-check)

## Character Direction

ใช้เป็น visual identity ได้:

```text
Original armored axe heroine
```

กติกา:

- เป็นตัวละคร original เท่านั้น
- ไม่อิงตัวละครจากเกมจริง
- ใช้เป็น mood/companion visual ไม่แย่งตัวตนเจ้าของเว็บ
- ถ้ายังไม่มีภาพจริง ให้ทำเป็น concept card ก่อน

## Admin Idea

ตอนนี้ยังไม่ควรทำหลังบ้านทันที

ลำดับที่เหมาะกว่า:

1. ทำ identity ของเว็บให้ชัด
2. จัด data model ให้พร้อมต่อยอด
3. ถ้ามีผลงานเพิ่มบ่อย ค่อยทำ `/admin`

แนวหลังบ้านในอนาคต:

- Login เฉพาะเจ้าของเว็บ
- CRUD projects
- Upload project images
- Draft / publish
- ใช้ Supabase หรือ Firebase

## Design System Notes

แนวทางสำหรับเล่มนี้

- ใช้พื้นที่อ่านแบบเต็มจอ ให้บทยาวเลื่อนต่อได้บนมือถือ
- Motion-driven แบบพอดี
- Friendly typography
- Avoid corporate templates
- Avoid generic layouts
- Respect `prefers-reduced-motion`

เว็บนี้ควรเป็น profile ที่จริงใจและมีตัวตน ไม่ต้องใช้คำใหญ่หรือ layout ที่ดูเหมือน template บริษัท
