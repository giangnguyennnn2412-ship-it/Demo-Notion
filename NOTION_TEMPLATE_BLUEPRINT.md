# 🌿 AURA LIFE OS — Notion Template Architecture & Blueprint (Etsy Bestseller Standard)

> **Dành cho:** Nhà sáng tạo nội dung, sinh viên, người làm việc tự do (Gen Z / That Girl & That Guy Era) muốn quản lý toàn diện cuộc sống, tài chính, học tập và thói quen trong một không gian thẩm mỹ duy nhất.

---

## 🎨 1. Bảng Phối Màu & Phong Cách Thiết Kế (Aesthetic Design System)

Template này được thiết kế theo 5 phong cách thẩm mỹ bán chạy hàng đầu trên Etsy:

| Theme | Màu chủ đạo | Tông màu nền | Vibe cảm xúc |
| :--- | :--- | :--- | :--- |
| **🍵 Matcha Zen** | Xanh sage `#5B8A67`, be ấm | `#F6F8F5` | Tĩnh lặng, tập trung, chữa lành |
| **☕ Warm Mocha** | Nâu caramel `#9C6644`, kem latte | `#FAF6F0` | Ấm áp, quán cà phê mùa thu, cổ điển |
| **💜 Lavender Cloud** | Tím pastel `#835FB8`, mây hoàng hôn | `#F8F6FC` | Mộng mơ, thư giãn, sáng tạo |
| **🌑 Midnight Cyber** | Xanh chàm `#7986CB`, xám titan | `#12131A` | Tối giản, hiện đại, deep focus |
| **☁️ Minimal Sand** | Xám ấm `#4A4A48`, trắng cát | `#FCFBF9` | Tinh tế, sang trọng, sạch sẽ |

---

## 🏗️ 2. Cấu Trúc Cơ Sở Dữ Liệu (Interconnected Database Schemas)

Hệ thống sử dụng các database liên kết (Relational Databases) để dữ liệu tự động đồng bộ khắp các trang:

```
┌─────────────────────────────────────────────────────────────┐
│                    AURA LIFE OS DASHBOARD                   │
└──────┬──────────────┬──────────────┬──────────────┬─────────┘
       │              │              │              │
       ▼              ▼              ▼              ▼
┌──────────────┐┌──────────────┐┌──────────────┐┌──────────────┐
│ HABIT TRACKER││ MASTER TASKS ││ 50/30/20 FIN ││ ACADEMICS &  │
│  & ROUTINES  ││  & PROJECTS  ││  & WEALTH    ││  MEDIA HUB   │
└──────────────┘└──────┬───────┘└──────────────┘└──────────────┘
                       │
                       ▼
                ┌──────────────┐
                │  GOALS / OKR │
                │  (Rollup %)  │
                └──────────────┘
```

### 📋 Database 1: `Habit Tracker & Streaks`
- **Name** (`Title`): Tên thói quen (vd: Uống 2L nước, Đọc 15 trang sách, Thiền 10p)
- **Time of Day** (`Select`): Morning 🌅 / Afternoon ☀️ / Evening 🌙
- **Monday - Sunday** (`Checkbox`): Các ngày trong tuần
- **Streak Count** (`Number`): Số ngày liên tiếp
- **Progress** (`Formula`): Thanh tiến độ phần trăm tuần

### 🎯 Database 2: `Master Tasks & Action Hub`
- **Task Name** (`Title`): Tên công việc
- **Priority** (`Select`): `⚡ P1 (Urgent & Important)` / `🔥 P2 (Deep Work)` / `🌱 P3 (Quick Win)`
- **Category** (`Select`): `💼 Work` / `📚 Study` / `🌿 Personal` / `💰 Finance`
- **Due Date** (`Date`): Ngày hoàn thành + Giờ nhắc nhở
- **Status** (`Status`): To Do / In Progress / Completed
- **Project Link** (`Relation`): Liên kết đến Database `Projects`

### 💰 Database 3: `50/30/20 Finance Ledger`
- **Transaction** (`Title`): Tên khoản thu / chi
- **Type** (`Select`): `Income 💵` / `Expense 💸` / `Savings 💎`
- **50/30/20 Bucket** (`Select`): `Needs (50%)` / `Wants (30%)` / `Savings (20%)`
- **Amount** (`Number` - Currency VND/USD): Số tiền giao dịch
- **Date** (`Date`): Ngày giao dịch
- **Account / Wallet** (`Select`): Tiền mặt / Vietcombank / Momo / Apple Pay / Quỹ đầu tư

### 🎓 Database 4: `Courses & Academic Planner`
- **Course Name** (`Title`): Tên môn học
- **Credits** (`Number`): Số tín chỉ
- **Target Grade** (`Select`): A+ / A / B+ / B
- **Lecturer & Room** (`Text`): Giảng viên & Phòng học
- **Syllabus / Cornell Notes** (`Page Content`): Ghi chép bài giảng

### 📚 Database 5: `Book & Media Sanctuary`
- **Title** (`Title`): Tên sách / Khóa học / Phim
- **Author** (`Text`): Tác giả / Đạo diễn
- **Cover** (`Files & Media`): Bìa sách thẩm mỹ
- **Status** (`Select`): Want to Read / Reading / Finished
- **Rating** (`Select`): ⭐⭐⭐⭐⭐
- **Key Takeaways & Quotes** (`Page Content`): Trích dẫn hay

---

## 📐 3. Bộ Công Thức Notion 2.0 (Formula 2.0 Snippets)

### 1. Thanh Tiến Độ Thói Quen (Habit Visual Bar)
```javascript
let(
  pct, round(prop("Completed Count") / prop("Total Habits") * 100),
  let(
    filled, repeat("🟩", floor(pct / 10)),
    empty, repeat("⬜", 10 - floor(pct / 10)),
    filled + empty + " " + format(pct) + "%"
  )
)
```

### 2. Cảnh Báo Hạn Chót Deadline Thông Minh (Due Date Urgency)
```javascript
let(
  diff, dateBetween(prop("Due Date"), now(), "days"),
  if(
    empty(prop("Due Date")), "⚪ Chưa đặt hạn",
    if(diff < 0, "🚨 Quá hạn " + format(abs(diff)) + " ngày",
    if(diff == 0, "🔥 HẠN CHÓT HÔM NAY!",
    if(diff <= 3, "⚠️ Còn " + format(diff) + " ngày (Gấp)",
    "🌿 Còn " + format(diff) + " ngày"
  ))))
)
```

### 3. Tiến Độ Đọc Sách (% Reading Progress)
```javascript
let(
  pct, round(prop("Current Page") / prop("Total Pages") * 100),
  if(
    pct >= 100, "✨ Đã đọc xong",
    repeat("🟢", floor(pct / 10)) + repeat("⚪", 10 - floor(pct / 10)) + " " + format(pct) + "%"
  )
)
```

---

## 🔌 4. Widget Thẩm Mỹ Miễn Phí Đề Xuất Nhúng Vào Notion

1. **Đồng hồ số Aesthetic Minimal (Aura Clock)**:
   - Dùng Widget từ `indify.co` hoặc `widgetbox.app` với mã màu `#5B8A67` (Matcha) hoặc `#9C6644` (Mocha).
2. **Dự báo thời tiết Pastel**:
   - Nhúng link iframe từ `indify.co/widgets/weather`
3. **Spotify Lofi / Chillhop Playlist Embed**:
   - Copy link playlist Spotify (ví dụ: "Lofi Beats", "Cozy Coffee Shop") -> Dán vào Notion -> Chọn **Create Embed**.
4. **Bộ đếm Pomodoro Widget**:
   - Nhúng từ `pomofocus.io` hoặc `flocus.com`
