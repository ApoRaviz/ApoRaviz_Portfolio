# Portfolio Progress

## 26 ตุลาคม 2026 — ทดลองภาพประกอบใน Profile

- แก้ preview ที่เปิด `localhost:4200` แล้วถูก Angular SSR ปฏิเสธ: เพิ่ม `serve.options.allowedHosts` เฉพาะ `localhost` และ `127.0.0.1` ใน `angular.json` แล้ว restart dev server; ตรวจ HTTP จริงผ่านทั้งสองชื่อที่พอร์ต 4200/4201 และ host ที่ไม่อยู่ในรายการยังถูกปฏิเสธ (403)
- Branch `feat/profile-artwork`: รวมโปสเตอร์ที่ผู้ใช้เลือกเข้า AboutComponent ในเว็บหลักแล้ว — APO/RAVIZ ซ้อนหลังตัวละครเต็มตัว โดย RAVIZ มีขอบส้มสว่าง 2px และสีด้านใน 22%; ไม่มีกรอบหรือพื้นหลังภาพ ประวัติและ Margin Notes เดิมอยู่ด้านล่าง
- เก็บข้อมูลภาพ/alt ใน `PortfolioDataService`; ใช้ WebP 640px (201 KB) และ 960px (348 KB), responsive sources, lazy loading และกำหนดขนาดภาพไว้ล่วงหน้า; ยืนยันว่าต้นฉบับ PNG และ WebP โปร่งใสอยู่แล้ว จึงแก้เฉพาะพื้นหลัง/กรอบใน CSS โดยไม่ใช้ภาพที่สร้างใหม่
- ใช้ UI UX Pro Max, brainstorming, karpathy-guidelines และแนวทาง Portfolio เดิม; คงภาพเต็มและสีต้นฉบับ ไม่มี dependency ใหม่
- ตรวจผ่าน: tests 9/9, production build + SSR/prerender 1 route; browser ที่ 375/768/1024/1440px ไม่มีเนื้อหาล้นแนวนอน ภาพโหลดครบ ลำดับเนื้อหาถูกต้อง รวม keyboard navigation และ reduced motion
- [แผนและผลตรวจ](superpowers/plans/2026-10-26-profile-artwork.md); ภาพล่าสุด `integrated-desktop.png` และ `integrated-375.png` พร้อมผลตรวจอยู่ใน `tmp/profile-review/` (local artifacts); test 9/9, build/prerender ผ่านหลังรวม และตรวจเลือกครบทั้ง 8 บท ปุ่มก่อนหน้า–ถัดไป คีย์บอร์ด และลิงก์ Meet the person แล้ว
- รวม commit `eee6c05` จาก `feat/profile-artwork` เข้า local `main` แบบ fast-forward ตามคำขอเมื่อ 26 ตุลาคม 2026; code review ไม่พบประเด็นที่ต้องแก้ และทดสอบบน `main` ผ่าน 9/9 พร้อม production build + SSR/prerender 1 route; ยังไม่ได้ push งานชุดนี้ ไม่มีหัวข้อความรู้ reusable ใหม่ที่ต้องเพิ่มใน Workspace Docs

## 21 ตุลาคม 2026 — Education

- ทำบน branch `feat/education` จาก `main` (`b63e5e5`); รวม commit `e1667e2` เข้า `main` แบบ fast-forward ตามคำขอเมื่อ 21 ตุลาคม 2026 และตรวจ test 9/9 กับ production build/prerender บน `main` ผ่านอีกครั้ง
- เพิ่มบท Education หลัง Journey ก่อน Services ด้วย standalone `EducationComponent` และข้อมูลชนิด `Education` ใน `PortfolioDataService`
- แสดง B.B.A. (2012, GPA 2.8), Higher Vocational Certificate (2010, GPA 3.7) และ Vocational Certificate เป็นภาษาอังกฤษ; ปวช. ไม่แสดงปีจบ/GPA หรือช่องข้อมูลว่าง
- ใช้ธีมดำ–ส้มและฟอนต์เดิม; เชื่อมสารบัญหน้าปก เมนูเดสก์ท็อป แถบด้านข้าง ตัวเลือกมือถือ และปุ่มก่อนหน้า–ถัดไปผ่าน `BookNavService`; ซ่อนบทและเมนูเมื่อไม่มีข้อมูล
- ใช้แนวทาง brainstorming, karpathy-guidelines, UI UX Pro Max และ angular-portfolio-mentor ตามแผนที่อนุมัติ; ไม่แก้ résumé หรือเพิ่ม dependency
- ตรวจผ่าน: `npm run test:ci` 9/9, `npm run build` พร้อม SSR และ prerender 1 route, independent code review ไม่มีข้อแก้ไข
- ตรวจหน้าปก/Education ที่ 375, 768, 1024 และ 1440px: ชื่อสถาบันตัดบรรทัดได้ ไม่มีเนื้อหาล้นแนวนอน เมนูไม่ชนกัน และเลื่อนอ่านการ์ดครบ; keyboard arrows/Enter, previous/next และ reduced motion ผ่าน
- ภาพและสคริปต์ตรวจ browser อยู่ที่ `tmp/education-review/` (local artifacts, git-ignored); ภาพรวมเดสก์ท็อป `education-desktop.png`, มือถือ `education-375.png` และ `education-375-bottom.png`
- เป็นข้อมูลเฉพาะ Portfolio ไม่มีความรู้ reusable ใหม่ที่ต้องเพิ่มใน Workspace Docs

## 7 ตุลาคม 2026 — ปรับรายการผลงาน

- นำ MooPing Reward ออกจากข้อมูล project cards ตามคำขอ; Quests เรียงหมายเลขใหม่อัตโนมัติ
- ปรับ Quests เป็นการ์ดเต็มแถวสำหรับผลงานปัจจุบัน: ภาพซ้าย/รายละเอียดขวาบนจอใหญ่ และเรียงแนวตั้งบนมือถือ; ทบทวน layout เมื่อมีผลงานเพิ่ม
- เป็นการปรับเนื้อหาเฉพาะ Portfolio ไม่มีความรู้ reusable ใหม่ที่ต้องเพิ่มใน Workspace Docs

## 4 ตุลาคม 2026 — exuxui-design

- ปรับ ApoRaviz Book จากโครงเดิม: หน้าปกสองคอลัมน์พร้อมสารบัญ โลโก้ไม่ถูกครอป และปรับการ์ด/ตัวอักษร/ช่องไฟ
- มือถือใช้ตัวเลือกบทพร้อมปุ่มก่อนหน้า–ถัดไป; เพิ่ม aria-current, focus ring และ label ฟอร์มที่มองเห็นได้
- แก้ keyboard shortcut แย่งปุ่มลูกศรในช่องกรอก และปรับสถานะบทให้ทำงานกับบทยาวบนมือถือ
- ตรวจผ่าน: test:ci 6/6, production build + prerender, browser checks 5 ขนาดหน้าจอ และ independent code review
- แผนและผลตรวจ: [exuxui-design](superpowers/plans/2026-10-04-exuxui-design.md)
- เก็บภาพก่อน/หลังและหน้าตัวเทียบไว้ใน `tmp/visual-review/` (local artifact, git-ignored)
- คงงานบน branch `exuxui-design` สำหรับลองเทียบกับ `main`


ไฟล์นี้เก็บสถานะล่าสุดของ `ApoRaviz_Portfolio`

อ่านคู่กับ:

- `docs/next-actions.md` สำหรับงานถัดไปแบบสั้น
- `docs/implementation-plan.md` สำหรับ roadmap ใหญ่
- `docs/learning-resume.md` สำหรับโหมดเรียนแบบทำทีละ step

## Current Role

`ApoRaviz_Portfolio` คือ profile/showcase/job site ของ ApoRaviz และเป็น hub สำหรับ link ไปยังโปรเจกต์ลูก

บทเรียนกลางและความรู้ใหม่ที่ใช้ซ้ำได้ควรกลับไปอยู่ที่ `ApoRaviz_Workspace_Docs` ส่วน Portfolio เก็บเฉพาะเอกสารที่เกี่ยวกับโปรเจกต์นี้โดยตรง

## Done

- [x] สร้าง Angular project พร้อม routing, SSR/prerender และ standalone components
- [x] Upgrade frontend baseline ปัจจุบันเป็น Angular 22 + TypeScript 6.0.x
- [x] ใช้ Node 24, TypeScript strict, Angular signals และ `inject()`
- [x] เพิ่ม Tailwind CSS v4 และ dark/orange ApoRaviz visual direction
- [x] แยกข้อมูลหลักไว้ใน `PortfolioDataService`
- [x] แยก scroll/theme state ไว้ใน `ThemeService`
- [x] เพิ่ม section components: navbar, hero, about, skills, projects, services, experience, testimonials, contact, footer
- [x] เพิ่ม `docs/architecture.md`
- [x] เพิ่ม `docs/design-direction.md`
- [x] เพิ่ม `docs/commands.md`
- [x] เพิ่ม `docs/implementation-plan.md`
- [x] เพิ่ม `docs/next-actions.md`
- [x] เพิ่ม `docs/learning-resume.md` สำหรับโหมดเรียน resume/SEO/Open Graph แบบทำทีละ step
- [x] รวม command docs ย่อยให้เหลือ `docs/commands.md`
- [x] ปรับ README ให้บอกว่า Portfolio คือ profile/showcase hub
- [x] ย้าย project skill ไปที่ `.codex/skills/angular-portfolio-mentor/SKILL.md`
- [x] ลบ generic UI skill copy ที่ซ้ำกับกติกากลาง
- [x] ลบ prompt/spec เก่าเพื่อไม่ให้สับสนกับ frontend baseline ปัจจุบัน
- [x] เพิ่ม `ApoRaviz_Mooping` เป็น project card ใน portfolio
- [x] เพิ่ม `ApoRaviz_Workspace_Docs` เป็น project card ใน portfolio
- [x] ปรับ Quest section ให้ยังคงตัวตนแบบเกม แต่สื่อชัดขึ้นว่าเป็นผลงานจริง พร้อมแก้ live/GitHub link
- [x] เพิ่ม screenshot preview ให้ Quest Board และซ่อน Portfolio self-card ไม่ให้ซ้ำกับเว็บปัจจุบัน
- [x] ตรวจ Quest Board บน desktop และ mobile หลัง build
- [x] ซ่อน placeholder สำคัญ เช่น LINE/Facebook/testimonial/demo projects จนกว่าจะมีข้อมูลจริง
- [x] เพิ่ม GitHub Actions สำหรับ CI และ GitHub Pages deploy
- [x] เอา external Google Fonts ออกจาก build path เพื่อลด dependency กับ network
- [x] ปรับ build script ให้ใช้ command ที่รันได้บน Windows และปิด progress output
- [x] ลบ internal learning pages/docs ของ Portfolio เพื่อให้ Workspace Docs เป็น learning hub เดียว
- [x] ปรับ navbar ให้มี link ไป `ApoRaviz_Workspace_Docs`
- [x] เพิ่ม resume PDF และ resume PNG preview ใน `public`
- [x] ปรับ resume links ใน `PortfolioDataService` ให้เปิด `resume.pdf` และ `resume.png`
- [x] ปรับปุ่ม About ให้มี `Download Resume` และ `Preview Resume`
- [x] แก้ SEO title/description ใน `src/index.html`
- [x] เพิ่ม Open Graph และ Twitter card meta ใน `src/index.html`
- [x] ปรับ `app.ts` ให้ title/description runtime ตรงกับ `index.html`
- [x] ทดสอบ share preview ใน LINE แล้วเห็น `og:title`, description และ image preview
- [x] ปรับ `Build Journey` ให้ใช้ตำแหน่งและเนื้อหาตาม resume โดยไม่บังคับให้ hero/profile role ใช้คำว่า Senior
- [x] ปรับ `Tool Loadout` ให้ยึด skill จาก resume โดยยังแสดงเป็น badge อ่านง่ายบนหน้าเว็บ
- [x] ปรับ SEO title/description ให้เป็น `Developer Portfolio` และโทน friendly แทนการใช้ `Senior Full Stack Developer` เป็นตัวตนหลัก
- [x] แก้ TypeScript warning ใน `tsconfig.app.json` ด้วย `rootDir: "./src"`
- [x] ตั้งค่า Prettier ใน `.vscode/settings.json` และ `.prettierrc`
- [x] เพิ่มบทเรียน Angular config files ใน `_docs/angular`

## Current Docs

```text
README.md
docs/architecture.md
docs/commands.md
docs/design-direction.md
docs/implementation-plan.md
docs/learning-resume.md
docs/next-actions.md
docs/progress.md
.codex/skills/angular-portfolio-mentor/SKILL.md
```

## Keep In Mind

- ถ้าเจอ Angular concept, Tailwind CSS pattern, command pattern หรือศัพท์ใหม่ ให้เพิ่มบทเรียนที่ `ApoRaviz_Workspace_Docs`
- Portfolio ควรเพิ่ม project card ผ่าน `PortfolioDataService` ไม่ hardcode ใน HTML
- Resume PDF/PNG เป็น source of truth ของข้อมูลอาชีพ ส่วนหน้าเว็บเขียนให้สั้นและอ่านง่ายกว่าได้
- Hero/profile role ใช้ภาษาที่เจ้าของเว็บสบายใจได้ ไม่จำเป็นต้องใช้คำว่า `Senior` หรือ `expert`
- โทนหน้าเว็บควรเป็น friendly learner/gamer ส่วน `Build Journey` ใช้ข้อมูลหน้างานจริง
- โค้ดใหม่ควรมี comment ภาษาไทยเฉพาะจุดที่สอน intent หรือ decision สำคัญ

## Next

ดู checklist ล่าสุดใน:

```text
docs/next-actions.md
```
