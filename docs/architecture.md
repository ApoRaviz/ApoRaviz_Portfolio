# Portfolio Architecture

เอกสารนี้อธิบายโครงสร้างของ `ApoRaviz_Portfolio` ในฐานะ profile/showcase site ไม่ใช่ learning hub กลาง

## Runtime

```text
Angular 22
Node 24 LTS
TypeScript 6.0.x strict
Tailwind CSS v4
Angular SSR / prerender
GitHub Pages static deploy
```

## Source Structure

```text
src/app/models/      = TypeScript interfaces
src/app/services/    = portfolio data และ shared UI state
src/app/components/  = section components
src/app/pages/       = routed page components
docs/                = project-specific docs only
docs/commands.md     = command reference เฉพาะ Portfolio
```

คัดความรู้ที่ใช้ซ้ำได้ตาม [กฎโครงการ](../AGENTS.md) เก็บรายละเอียดของ Portfolio ที่นี่

## Routes

```text
/  = HomePageComponent
** = redirect กลับ /
```

[Angular Router](../src/app/app.routes.ts) เปิดหนังสือทั้งเล่มที่เส้นทางเดียว เมื่อเลือกบท หน้าจะเลื่อนภายใน `main#book-content` ส่วนการเปิด WorkDocs ใช้ลิงก์ `Open Live` ในการ์ดผลงานที่บท Quests

## Data Flow

[PortfolioDataService](../src/app/services/portfolio-data.service.ts) เก็บข้อมูลส่วนกลางและคำนวณรายการที่แสดง เช่น `projects()` → `visibleProjects()` กรองรายการตัวอย่าง → `quests()` จัดรูปข้อมูลให้ [การ์ดผลงาน](../src/app/components/projects/projects.component.html) สถานะที่ใช้เฉพาะบท เช่น หมวดทักษะที่เลือก (`activeCat`) อยู่ใน [SkillsComponent](../src/app/components/skills/skills.component.ts)

## UI State Flow

[BookNavService](../src/app/services/book-nav.service.ts) คำนวณสารบัญ `chapters()` และเก็บตำแหน่งบท `active` ชื่อในตารางเป็นรหัสที่ใช้ค้นหาบทในบริการ ลำดับต้องตรงกับคอมโพเนนต์ที่มี `[data-section]` ใน [หน้าเล่ม](../src/app/pages/home-page/home-page.component.html) รวมถึงเงื่อนไข `@if` ทุกจุด

| รหัสบท | คอมโพเนนต์ | แสดงเมื่อ |
|---|---|---|
| `cover` | `app-hero` | เสมอ |
| `profile` | `app-about` | เสมอ |
| `loadout` | `app-skills` | เสมอ |
| `quests` | `app-projects` | `quests()` มีรายการ |
| `journey` | `app-experience` | เสมอ |
| `education` | `app-education` | `education()` มีรายการ |
| `services` | `app-services-section` | `services()` มีรายการ |
| `voices` | `app-testimonials` | `visibleTestimonials()` มีรายการ |
| `contact` | `app-contact` | เสมอ |

1. เมื่อกด Quests ที่ [หน้าปก](../src/app/components/hero/hero.component.html) ปุ่มใช้ `indexOf('quests')` หาเลขตำแหน่งปัจจุบันแล้วเรียก `go()` ถ้าไม่มีผลงาน ปุ่มและบทนี้จะหายไป บทถัดไปจะเลื่อนลำดับขึ้น
2. [HomePageComponent](../src/app/pages/home-page/home-page.component.ts) ลงทะเบียน `turnTo()` ผ่าน `attachNavigator()` ทั้งปุ่มเลือกบทและ `turn(±1)` ใช้ทางนี้ ตัวหน้าคุมขอบเขตตำแหน่ง เลื่อนหน้าจอ และข้ามเอฟเฟกต์พลิกหน้าเมื่อเปิดโหมดลดการเคลื่อนไหว
3. เมื่อผู้อ่านเลื่อนเองหรือเปลี่ยนขนาดจอ `updateChapter()` คำนวณบทที่ตำแหน่ง 30% จากขอบบนของพื้นที่อ่าน แล้วอัปเดต `active` ให้เมนูและตัวเลือกมือถือใช้ร่วมกัน

งานที่ต้องอ่านหน้าจอเริ่มใน `afterNextRender()` เพื่อให้สร้างหน้าล่วงหน้าได้ [RevealDirective](../src/app/directives/reveal.directive.ts) ใช้ `IntersectionObserver` สำหรับการเผยเนื้อหา ส่วนการติดตามบทใช้ตำแหน่งเลื่อน ตรวจ [วิธีทดสอบ](commands.md#manual-ui-check) เมื่อเปลี่ยนลำดับหรือเงื่อนไข

## CI/CD Flow

- [CI](../.github/workflows/ci.yml) ทำงานเมื่อ push เข้า `main` หรือเปิด pull request เข้า `main` โดยรัน `npm ci`, `npm run test:ci` และ `npm run build`
- [Pages](../.github/workflows/deploy-pages.yml) ทำงานแยกเมื่อ push เข้า `main` หรือสั่งเอง สร้างเว็บด้วย `--base-href /ApoRaviz_Portfolio/` แล้วเผยแพร่ `dist/portfolio/browser` จึงต้องตรวจผลทั้งสองงานแยกกัน

## Local Build Note

ใน Windows/PowerShell ห้ามเขียน npm script แบบ `CI=1 ng ...` เพราะเป็น syntax ฝั่ง mac/Linux และจะรันไม่ผ่าน

```bash
ng build --progress=false
```

ดังนั้น `npm run build` ถูกปรับให้ใช้ command นี้เป็น default และเก็บ `npm run build:raw` ไว้สำหรับ debug Angular CLI แบบเดิม

[src/index.html](../src/index.html) เชื่อม Google Fonts และ [src/styles.css](../src/styles.css) กำหนดฟอนต์สำรอง หาก build หยุดที่ขั้นฝังฟอนต์ ให้ตรวจการเข้าถึงแหล่งฟอนต์จากเครื่องที่ build แยกจากการแสดงผลในเบราว์เซอร์
