# ApoRaviz Portfolio

`ApoRaviz_Portfolio` คือเว็บแนะนำตัวและแสดงผลงานของ ApoRaviz ในรูปแบบหนังสือ [ApoRaviz Book](docs/architecture.md#ui-state-flow) เลือกบท Quests เพื่อดูผลงานและเปิดเว็บไซต์หรือคลังโค้ดของแต่ละรายการ

อ่าน [กฎโครงการ](AGENTS.md) และ [คู่มือรับช่วง](docs/HANDOFF.md) ก่อนทำงาน บทเรียนทั่วไปอยู่ตามหัวข้อใน WorkDocs

## What This Project Does

- แสดง profile ของ Tanonchai Promsiri / ApoRaviz
- เป็น hub สำหรับ link ไปยัง live demo และ GitHub repo ของโปรเจกต์ลูก
- เล่าบุคลิกนักพัฒนาที่ชอบเล่นเกมผ่านบทต่าง ๆ ในเล่ม ใช้พื้นสีเข้มและสีส้มอุ่นตาม [แนวทางภาพ](docs/design-direction.md)
- เก็บข้อมูลหลัก เช่น profile, projects, skills, experience และ contact ไว้ใน `PortfolioDataService`
- แสดง `ApoRaviz_Workspace_Docs` เป็นผลงานและเป็น learning hub กลาง

## Tech Stack

- Angular 22
- Node 24 LTS
- TypeScript strict
- Tailwind CSS v4
- Angular SSR / prerender
- Standalone components
- Angular signals และ `inject()`

## Development

```bash
nvm use
npm install
npm run start
```

Node version อ่านจาก `.nvmrc` ของ repo และอิง baseline กลางใน `../ApoRaviz_Workspace_Docs/baseline.md`

Open:

```text
http://localhost:4200/
```

## Verify

```bash
npm run test:ci
npm run build
```

## Documentation

- [Architecture](docs/architecture.md)
- [Commands](docs/commands.md)
- [Design Direction](docs/design-direction.md)
- [Implementation Plan](docs/implementation-plan.md)
- [Progress](docs/progress.md)

## Learning Boundary

```text
ApoRaviz_Portfolio      = profile, showcase, job/profile site, project links
ApoRaviz_Workspace_Docs = central Thai learning docs, rules, Angular/Tailwind lessons
```

ก่อนส่งงานให้ AI ตรวจความรู้ตาม [กฎโครงการ](AGENTS.md) และใช้ลิงก์บทเดิมหากครอบคลุมแล้ว

## รับช่วงงาน

อ่าน [คู่มือรับช่วง](docs/HANDOFF.md) เพื่อตรวจฐานโค้ดและสิ่งที่ต้องทดสอบก่อนทำต่อ
