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
```

`git diff --check` ตรวจช่องว่างผิดรูปแบบ ตรวจไฟล์ที่เปลี่ยนทีละรายการก่อนเลือกไฟล์เพื่อ commit เฉพาะเมื่อได้รับคำสั่ง การ push เข้า `main` มีผลเผยแพร่เว็บไซต์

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

[CI และ Pages](architecture.md#cicd-flow) ทำงานแยกกัน ตรวจผลการทดสอบและการเผยแพร่ทั้งสองงานเมื่อได้รับคำสั่งให้เผยแพร่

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

เมื่อแก้ [การนำทางในเล่ม](architecture.md#ui-state-flow) ให้รัน `npm run test:ci` แล้วเปิดเว็บในเครื่องเพื่อตรวจพฤติกรรมจริง

1. บนจอใหญ่ เลือก Quests จากหน้าปก เมนูด้านบน และแถบด้านข้าง เมื่อเลื่อนเสร็จทั้งสามทางต้องพาไปการ์ดผลงานเดียวกัน ตรวจ `Open Live` และ `GitHub` ว่าชี้ไปยังเว็บและคลังโค้ดของผลงานนั้น เปิดแท็บใหม่อย่างปลอดภัย และตรวจ `Resume` ที่ส่วนหัวว่าชี้ไปยังไฟล์ PDF
2. บนมือถือ ใช้ `Choose chapter` เลือก Journey แล้วกดก่อนหน้าและถัดไป เลื่อนเองในบทยาว ตรวจว่าชื่อบทตรงกับเนื้อหา ปุ่มก่อนหน้าที่ Cover และปุ่มถัดไปที่ Contact ต้องปิดใช้งาน
3. ลอง Tab ไปยัง `Skip to content` แล้วกด Enter ลองปุ่มลูกศรและ Page Up / Page Down นอกช่องกรอกข้อมูล เมื่ออยู่ในแบบฟอร์มหรือรายการเลือก ปุ่มเหล่านี้ต้องไม่สั่งพลิกหน้า ลองเปิดโหมดลดการเคลื่อนไหวแล้วโหลดใหม่ ต้องอ่านทุกบทได้โดยไม่มีเอฟเฟกต์พลิกหน้า
4. [ชุดทดสอบ](../src/app/app.spec.ts) มีตัวอย่าง Education ทั้งแบบมีข้อมูลและว่าง เมื่อเปลี่ยนบทที่ซ่อนได้ ให้ตรวจทั้งสองกรณีด้วยข้อมูลทดสอบ ตรวจสารบัญ เมนู ตัวเลือกมือถือ จำนวน `[data-section]` และเลขบทถัดไปให้ตรงกัน ห้ามแก้ข้อมูลที่เผยแพร่เพื่อจำลองการทดสอบ
