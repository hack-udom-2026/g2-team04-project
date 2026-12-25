# FITPULSE THAILAND — เว็บไซต์ฟิตเนสออนไลน์

เว็บไซต์ Static Website ภาษาไทยสำหรับแพลตฟอร์มฟิตเนสออนไลน์ "FITPULSE THAILAND" โปรเจกต์ของทีม G2 (Hackathon Camp) สร้างด้วย HTML, CSS และ JavaScript ล้วน ไม่ใช้เฟรมเวิร์ก ไม่มี build step และพร้อมนำไป deploy บน GitHub Pages ได้ทันที

เว็บออนไลน์ (Cloudflare): https://hack-g2-team04-project.hack-udom-2026.workers.dev

## ฟีเจอร์หลัก

- Sticky Navbar พร้อมเมนู Hamburger บนมือถือ
- Hero Section พร้อมปุ่ม CTA 2 ปุ่มและแถบสถิติความน่าเชื่อถือ
- การ์ดโปรแกรมฝึก 3 หมวด (เวทเทรนนิ่ง / คาร์ดิโอ / โยคะ) พร้อมป้ายระดับความยากและระยะเวลา
- เครื่องมือคำนวณสุขภาพ: คำนวณค่า BMI และ TDEE พร้อมแปลผลตามเกณฑ์คนเอเชีย แถบแจ้งเตือนเปลี่ยนสีตามเกณฑ์ และคำแนะนำโปรแกรมฝึกที่เหมาะสม
- ตารางแพ็กเกจราคา 3 แพ็กเกจ (Starter ฟรี / Pro 490 บาท / VIP 1,290 บาท)
- รีวิวจากผู้ใช้งานจริง 3 ท่าน พร้อมคะแนนดาว
- Modal แจ้งเตือนจำลองเมื่อกดสมัครแพ็กเกจ ทดลองเล่นฟรี หรือขอตารางออกกำลังกายฟรี
- ธีมสีดำสนิท (#0D0D0D) ตัดเขียวนีออน (#CCFF00) ฟอนต์ Kanit จาก Google Fonts
- Responsive 100% รองรับคอมพิวเตอร์ แท็บเล็ต และมือถือ พร้อมเอฟเฟกต์ Hover นุ่มนวลบนปุ่มและการ์ดทุกใบ
- Smooth Scroll เมื่อคลิกเมนูนำทาง

## โครงสร้างโปรเจกต์

| ไฟล์ | หน้าที่ |
|---|---|
| `webpage/index.html` | โครงสร้างหน้าเว็บทั้งหมด (เมนู, Hero, โปรแกรม, เครื่องคำนวณ, แพ็กเกจ, รีวิว, Footer, Modal) |
| `webpage/style.css` | ธีมสี ฟอนต์ เอฟเฟกต์ และ Responsive Design |
| `webpage/script.js` | คำนวณ BMI/TDEE แปลผล เมนูมือถือ Smooth Scroll และ Modal |
| `api/index.js` | ส่วน API (Express 5 บน Cloudflare Workers) สำหรับขั้นถัดไปของค่าย |
| `wrangler.jsonc` | ตั้งค่า Cloudflare Workers และโฟลเดอร์ไฟล์เว็บ |

## วิธีเปิดใช้งานเบื้องต้น

### แบบที่ 1: เปิดไฟล์ตรง ๆ

ดับเบิลคลิกไฟล์ `webpage/index.html` หรือลากไฟล์ไปวางในเบราว์เซอร์ เนื่องจากเป็นเว็บ static ล้วนจึงเปิดได้ทันที

### แบบที่ 2: รันผ่าน wrangler (แบบเต็มระบบ)

```bash
npm install
npm run dev
```

แล้วเปิดเบราว์เซอร์ที่ http://localhost:8787

## ขั้นตอนการ Deploy บน GitHub Pages

### วิธีที่ 1: สร้าง repository ใหม่เฉพาะเว็บ (ง่ายที่สุด)

1. สร้าง repository ใหม่บน GitHub
2. อัปโหลดไฟล์ 3 ไฟล์จากโฟลเดอร์ `webpage/` (index.html, style.css, script.js) ไปไว้ที่โฟลเดอร์ราก (root) ของ repository
3. เข้าเมนู **Settings** → **Pages**
4. ในส่วน Build and deployment เลือก Source: **Deploy from a branch**
5. เลือก Branch: **main** และ Folder: **/(root)** แล้วกด **Save**
6. รอประมาณ 1-2 นาที เว็บจะพร้อมใช้ที่ `https://ชื่อผู้ใช้.github.io/ชื่อrepository/`

### วิธีที่ 2: ใช้ repository นี้ (ไฟล์เว็บอยู่ในโฟลเดอร์ webpage/)

1. สร้างไฟล์ `.github/workflows/deploy.yml` ใน repository นี้:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
permissions:
  pages: write
  id-token: write
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: webpage
      - id: deployment
        uses: actions/deploy-pages@v4
```

2. เข้าเมนู **Settings** → **Pages** → เลือก Source: **GitHub Actions**
3. Push โค้ดขึ้น branch main ระบบจะ deploy ให้อัตโนมัติ

> หมายเหตุ: ในค่ายนี้การ deploy จริงของโปรเจกต์ทำผ่าน Cloudflare Workers โดยครูผู้คุมค่าย ส่วน GitHub Pages เป็นทางเลือกเพิ่มเติมเพราะเว็บเป็น static ล้วน

## สูตรที่ใช้คำนวณ

- **BMI** = น้ำหนัก (กก.) ÷ (ส่วนสูง (ม.) × ส่วนสูง (ม.))
- **BMR** (สูตร Mifflin-St Jeor)
  - ชาย = (10 × น้ำหนัก) + (6.25 × ส่วนสูง) − (5 × อายุ) + 5
  - หญิง = (10 × น้ำหนัก) + (6.25 × ส่วนสูง) − (5 × อายุ) − 161
- **TDEE** = BMR × ค่ากิจกรรม (ไม่ออกกำลังกาย = 1.2, 1-3 วัน/สัปดาห์ = 1.375, 3-5 วัน/สัปดาห์ = 1.55)

### เกณฑ์ BMI สำหรับคนเอเชีย/คนไทย

| ค่า BMI | การแปลผล | สีแถบแจ้งเตือน |
|---|---|---|
| ต่ำกว่า 18.5 | ผอมเกินไป | ส้ม |
| 18.5 – 22.9 | สมส่วน | เขียว |
| 23.0 – 24.9 | น้ำหนักเกิน | เหลือง |
| 25.0 ขึ้นไป | อ้วน | แดง |

## หมายเหตุเพิ่มเติม

- เว็บใช้ฟอนต์ Kanit จาก Google Fonts (ต้องต่ออินเทอร์เน็ตในครั้งแรกเพื่อโหลดฟอนต์) หากไม่ต้องการพึ่ง CDN สามารถลบแท็ก `<link>` ของ Google Fonts ใน `index.html` ได้ เว็บจะใช้ฟอนต์สำรองของระบบแทนโดยอัตโนมัติ
- ราคาแพ็กเกจ รีวิว และข้อมูลติดต่อในเว็บเป็นข้อมูลตัวอย่าง แก้ไขได้ที่ `webpage/index.html`
