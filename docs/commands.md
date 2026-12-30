# Portfolio Commands

เอกสารนี้รวมคำสั่งที่ใช้กับ `ApoRaviz_Portfolio` ไว้ไฟล์เดียว เพื่อไม่ให้ command docs แตกย่อยเกินจำเป็น

Command pattern กลางของ Angular, Tailwind CSS และ Git อยู่ที่ `ApoRaviz_Workspace_Docs`

```text
ApoRaviz_Workspace_Docs/angular/
ApoRaviz_Workspace_Docs/git/
```

ไฟล์นี้เก็บรายละเอียดเฉพาะ Portfolio เช่น script name, port ที่ใช้ตรวจ, base-href และ manual UI check ของโปรเจกต์นี้

## การทำงานร่วมกับ AI

ใช้ [กฎโครงการ](../AGENTS.md) กับคำถาม การตรวจ และงานที่อนุญาตให้แก้ไข แสดงภาพรวมเป็นภาษาไทยก่อนและตรวจความรู้ก่อนส่งงาน

Command ในไฟล์นี้ควรอ่านแบบ project note:

```text
command = ต้องพิมพ์อะไร
purpose = ใช้ทำอะไร
verify  = รู้ได้อย่างไรว่าผ่าน
caution = ต้องระวังอะไร
```

ดู [รายการตรวจ Resume เดิม](learning-resume.md) เฉพาะส่วนที่เกี่ยวข้องกับงานที่ขอ

## Setup

```bash
# macOS: nvm use   |  Windows: nvm use <version จาก .nvmrc>
nvm use
npm install
```

ใช้ Node ตาม `.nvmrc` ของ repo (= baseline ใน `ApoRaviz_Workspace_Docs/baseline.md`) แล้วติดตั้ง dependencies จาก `package-lock.json`

## Dev Server

```bash
npm run start
```

Default URL:

```text
http://localhost:4200/
```

ถ้าต้องเลือก Node version และระบุ port (machine-agnostic — เลือก Node ผ่าน `nvm use` ก่อน):

```bash
# macOS: nvm use   |  Windows: nvm use <version จาก .nvmrc>
npm run start -- --host 127.0.0.1 --port 4201
```

ใช้ port สำรองเมื่อ `4200` ถูกใช้งานอยู่

## Test

```bash
npm run test
npm run test:ci
```

หรือรันตรง (เลือก Node ผ่าน `nvm use` ก่อน):

```bash
npm run test -- --watch=false --progress=false
```

`test:ci` ใช้รันครั้งเดียวแล้วจบ เหมาะกับการตรวจงานก่อน commit/push

## Build

```bash
npm run build
```

โปรเจกต์นี้ตั้ง `build` ให้ใช้:

```text
ng build --progress=false
```

เหตุผล:

- ปิด progress output เพื่อให้ log อ่านง่าย
- ใช้ syntax ที่รันได้บน Windows/PowerShell
- โปรเจกต์เปิด SSR/prerender จึงควรเห็นข้อความ `Prerendered 1 static route.`

ถ้าต้องการ debug Angular CLI แบบเดิม:

```bash
npm run build:raw
```

## Development Build

```bash
npm run build:dev
```

ใช้เช็ก output แบบ development configuration

## Git

```bash
git status --short
git diff --check
git add .
git commit -m "Describe the change"
git push origin main
```

`git diff --check` ใช้ตรวจ whitespace error ก่อน commit

## Utility

```bash
rg "search text"
rg --files
find docs -type f | sort
sed -n '1,220p' path/to/file.md
lsof -ti :4201
kill <pid>
```

ใช้ `rg` ก่อนเมื่อค้น text หรือไฟล์ เพราะเร็วและอ่านง่ายกว่า `grep`

## CI/CD

GitHub Actions ใช้ pattern:

```text
npm ci
npm run test:ci
npm run build
deploy to GitHub Pages
```

Build สำหรับ GitHub Pages ต้องตั้ง base path:

```bash
npm run build -- --base-href /ApoRaviz_Portfolio/
```

GitHub CLI ที่อาจใช้ตรวจ workflow:

```bash
gh workflow list
gh run list
gh run watch
```

หมายเหตุ: ต้องติดตั้ง GitHub CLI และ login ก่อน

## Manual UI Check

หลังแก้ `ThemeService`, `NavbarComponent`, route, หรือ section navigation ให้เปิด dev server แล้วลอง:

- คลิกเมนูที่อยู่ไกล เช่น `Quests` หรือ `Contact`
- active underline ต้องไม่แว๊บผ่าน section กลางทาง
- mobile menu ต้องปิดหลังเลือก section
- กด `Learn Docs` แล้วต้องเปิด `ApoRaviz_Workspace_Docs` ใน tab ใหม่
