# รับช่วง Portfolio

ทบทวนเอกสาร 30 ธันวาคม 2026 เทียบ `main` ฐาน `8df4a60` ตรวจ [ตารางบทและผู้ดูแลสถานะ](architecture.md#ui-state-flow) กับ [แนวทางภาพ](design-direction.md) ตามโค้ดของเล่มจริง ดู [ประวัติงาน](progress.md) และ [งานถัดไป](next-actions.md) ประกอบ การทบทวนนี้ปรับคู่มือ สกิลและคำอธิบายในไฟล์บริการ โดยคงพฤติกรรมเว็บเดิม

ผลในเครื่องเทียบโค้ดหลังตัดคำอธิบายแล้วตรงกับฐานเดิมทั้งสองไฟล์บริการ ทดสอบผ่าน 9 กรณีและสร้างเว็บผ่าน ตรวจ [การนำทาง](commands.md#manual-ui-check) ด้วย Edge ที่ความกว้าง 1,440 และ 390 พิกเซล ข้อมูลชุดนี้แสดง 8 บทจากที่กำหนดไว้ 9 บท จำนวนบทในเมนู ตัวเลือกมือถือ และเนื้อหาตรงกัน ตรวจคีย์บอร์ด การเลื่อน และทางเข้า Quests บนจอใหญ่ รวมถึงการสลับบทบนมือถือจำลอง ผลนี้ครอบคลุมเว็บที่สร้างในเครื่อง ยังไม่ได้ตรวจบนโทรศัพท์จริงหรือเผยแพร่การแก้ไขรอบนี้

ตรวจ 28 ธันวาคม 2026 ฐาน main `1355fbd` รวมโปสเตอร์ Profile แล้ว เปิด [สถาปัตยกรรม](architecture.md), [แนวทางภาพ](design-direction.md), [ประวัติงาน](progress.md) และ [งานถัดไป](next-actions.md) ก่อนเลือกหัวข้อ งานทดลองใน feat/monochrome-theme แยกจากฐานนี้ การบันทึกว่า Commit แล้วไม่ยืนยันว่าเว็บไซต์เผยแพร่แล้ว

## จากข้อมูลถึงหน้าที่เห็น

1. [Angular Router](../src/app/app.routes.ts) โหลด [HomePage](../src/app/pages/home-page/home-page.component.ts) ที่เส้นทางหลัก เส้นทางไม่รู้จักกลับหน้าแรก การเปลี่ยนบทในหน้าไม่ต้องสร้าง route ใหม่ทุกบท
2. [PortfolioDataService](../src/app/services/portfolio-data.service.ts) เก็บข้อมูลและ metadata ของภาพเป็น signals เนื้อหาส่วนนั้นมาจากโค้ดและไฟล์ static ไม่มีขั้นตอนย้ายฐานข้อมูลหรือ API สำหรับเปลี่ยนโปสเตอร์
3. [BookNavService](../src/app/services/book-nav.service.ts) สร้างรายการบทจากข้อมูล เช่น Quests ปรากฏเมื่อมีรายการ ตรวจลำดับบท ปุ่มถัดไปและการกลับหน้าก่อนหน้าทั้งสถานะข้อมูลว่างและมีรายการ
4. [About](../src/app/components/about/about.component.html) แสดงภาพ Profile ตรวจ srcset ขนาดและ alt เมื่อเปลี่ยนไฟล์ [เหตุผลในการออกแบบ](superpowers/plans/2026-10-26-profile-artwork.md) อธิบายขอบเขตงานภาพแยกจากแผนพัฒนาเว็บ

## แก้ปัญหาและตรวจรับ

- หน้า Preview ถูกปฏิเสธ ให้ตรวจ allowedHosts ใน [Angular config](../angular.json) เทียบ localhost และ 127.0.0.1 แล้วเริ่ม dev server ใหม่ หลีกเลี่ยงการอนุญาตทุก host
- ภาพแสดงในเครื่องแต่หายบนเว็บ ให้ตรวจตัวพิมพ์และ base href ของ [Pages workflow](../.github/workflows/deploy-pages.yml) เทียบไฟล์ใน dist/portfolio/browser กับ public/images
- ใช้ Node 24 ตาม .nvmrc แล้วทำตาม [Commands](commands.md) รัน `npm ci`, `npm run test:ci` และ `npm run build -- --base-href /ApoRaviz_Portfolio/` ตรวจจอแคบ คีย์บอร์ดและรูปภาพบนหน้าจริงแยกจากผล build
- การ Push main เรียก workflow เผยแพร่ Pages รวมถึงงานเอกสาร ตรวจผล Actions และ URL จริงก่อนยืนยันการเผยแพร่ หากข้อมูลล่าสุดขัดกับแผน ให้แก้ progress และ next-actions ตามหลักฐาน ดู [แผนระยะยาว](implementation-plan.md)

ผลตรวจ 28 ธันวาคม 2026 ทดสอบไฟล์ที่บันทึกบน main ผ่าน 9 รายการ และ build ด้วย base href ของ Pages ได้ 1 เส้นทาง prerender ชุดทดสอบแจ้งข้อจำกัด Canvas getContext จึงยังต้องตรวจภาพบนเบราว์เซอร์จริง
