# PRD — Thiết Kế Lại Giao Diện DSWM Studio / EduCulture World

> **LƯU Ý QUAN TRỌNG (CẬP NHẬT 01/11/2026)**:
> Tài liệu này đã được nâng cấp và chuyển tiếp toàn diện sang **EduCulture World** (Nền tảng giáo dục sớm tương tác văn hóa, ngôn ngữ & kỹ năng cho trẻ em 2–7 tuổi kèm Parent Safe Zone) theo thiết kế mới nhất.
> Xem tài liệu PRD hoàn chỉnh và chi tiết tại: [PRD_EduCulture_World_Web.md](file:///home/alex/ai-speaking/docs/PRD/PRD_EduCulture_World_Web.md).

| | |
|---|---|
| **Tài liệu** | Product Requirements Document (PRD) — UI Redesign |
| **Sản phẩm** | EduCulture World (Phát triển từ DSWM Studio) |
| **Phiên bản** | Phase 6 Complete • Multi-Device Responsive (Mobile, Tablet, Desktop) |
| **Công cụ triển khai** | Next.js 15, Tailwind CSS v4, Plus Jakarta Sans, TypeScript |
| **Ngày cập nhật** | 01/11/2026 |

---

## 1. Bối cảnh & Vấn đề cần giải quyết

### 1.1 Hiện trạng
DSWM Studio là ứng dụng luyện nói tiếng Anh bằng AI (real-time speaking + text), sử dụng multi-LLM và RAG để cung cấp 5 "AI Partner" (persona hội thoại):

1. **English Teacher** — Daily Life & Learning Goals (Beginner → Advanced)
2. **Job Interviewer** — Software Engineer Behavioral Interview (STAR method)
3. **Speaking Partner** — Weekend Plans & Hobbies (casual chat)
4. **IELTS Examiner** — IELTS Speaking Part 2 & 3 (Band 7.0+)
5. **Business Executive** — Q3 Product Roadmap, đàm phán, ngoại giao doanh nghiệp

Các tính năng khác: streak counter (🔥5), gem/điểm thưởng (💎120), quota AI miễn phí (10/ngày), tạo hội thoại tùy chỉnh (+Custom Conversation), lịch sử hội thoại (History), điều hướng dưới (Practice / Topics / History / Profile).

### 1.2 Vấn đề cốt lõi (Design–Content Mismatch)
Sau khi phân tích `DESIGN.md` và `code.html` hiện tại, ngôn ngữ thiết kế đang là **"Playful Conversational EdTech"** — lấy cảm hứng từ các app học tiếng Anh cho **trẻ em** (kiểu Papumba):

- Mascot bo tròn, mặt cười (`sentiment_very_satisfied`), hiệu ứng ping/pulse liên tục
- Màu sắc rực rỡ: xanh sky vibrant, vàng nắng, cam san hô
- Nút bấm dạng "kẹo" (pill) với hiệu ứng 3D toy-like (bottom rim 4px, lún khi bấm)
- Card bo góc rất lớn (24–32px), bóng đổ "cloud-like" mềm mại, nền xanh nhạt toàn bộ
- Micro-copy vui nhộn ("waving_hand", "🚀", "✨ Opening Persona Creator Studio...")

Trong khi đó, **đối tượng người dùng thực tế** là người lớn đi làm / học nghiêm túc:
- Người luyện thi **IELTS Band 7.0+**
- Người **phỏng vấn xin việc** ngành kỹ thuật
- **Giám đốc/quản lý doanh nghiệp** luyện đàm phán, thuyết trình cấp C-Suite

➡️ Một giao diện quá "trẻ con, game hoá" làm giảm **độ tin cậy (credibility)** của sản phẩm đối với nhóm người dùng chuyên nghiệp, tạo cảm giác không phù hợp khi luyện tập nội dung nghiêm túc như phỏng vấn hội đồng quản trị hay thi IELTS.

### 1.3 Quyết định định hướng (đã chốt với Product Owner)
> **Định hướng được chọn: "Chuyên nghiệp, đáng tin cậy" — giảm tối đa yếu tố playful/trẻ em, thiết kế hướng đến người lớn đi làm.**

Toàn bộ phần 5 (Định hướng thiết kế mới) của PRD này được xây dựng theo định hướng này.

---

## 2. Mục tiêu (Goals)

| # | Mục tiêu | Mô tả |
|---|---|---|
| G1 | **Nâng cao độ tin cậy (Trust & Credibility)** | Giao diện phải trông như một công cụ luyện tập nghiêm túc (đẳng cấp như Grammarly, LinkedIn Learning, Duolingo for Business) chứ không phải app học tiếng Anh cho trẻ em |
| G2 | **Giữ nguyên toàn bộ chức năng & luồng dữ liệu** | Không thay đổi logic nghiệp vụ, API, cấu trúc dữ liệu — chỉ redesign lớp giao diện (UI layer) |
| G3 | **Duy trì động lực sử dụng (motivation) một cách tinh tế** | Streak, điểm thưởng, quota vẫn tồn tại nhưng được thể hiện theo phong cách "achievement chuyên nghiệp" (kiểu LinkedIn/Strava) thay vì "game trẻ em" |
| G4 | **Chuẩn hoá Design System** để agent AI trong Antigravity có thể generate code nhất quán, dễ maintain, dễ mở rộng thêm màn hình mới |
| G5 | **Responsive & production-ready**: Mobile-first nhưng scale tốt lên tablet/desktop |

### Ngoài phạm vi (Out of scope)
- Không thay đổi kiến trúc backend, API, mô hình AI/LLM, RAG pipeline
- Không thêm/bớt tính năng nghiệp vụ mới (persona, quota logic...) — trừ khi phát sinh từ yêu cầu UI (ví dụ: empty state, loading state)
- Không redesign các màn hình chưa được cung cấp (Topics, History đầy đủ, Profile, màn hình chat/hội thoại thực tế) — PRD này tập trung vào **màn hình Home/Practice** hiện có trong `code.html`, nhưng Design System (Phần 5) áp dụng cho toàn bộ app

---

## 3. Đối tượng người dùng (Target Users)

| Persona | Nhu cầu | Kỳ vọng về giao diện |
|---|---|---|
| **Người luyện thi IELTS** (20–30 tuổi, chuẩn bị du học/apply việc) | Luyện nói có phản hồi band điểm chính xác | Giao diện học thuật, rõ ràng, giống công cụ thi thật |
| **Người đi làm luyện phỏng vấn** (23–35 tuổi) | Luyện phản xạ tiếng Anh khi phỏng vấn kỹ thuật | Giao diện gọn gàng, tập trung, không phân tâm bởi hiệu ứng vui nhộn |
| **Quản lý/Giám đốc luyện tiếng Anh thương mại** (30–45 tuổi) | Luyện đàm phán, thuyết trình, giao tiếp cấp cao | Giao diện "premium", tối giản, đẳng cấp — tương tự các SaaS B2B |

➡️ Điểm chung: người dùng trưởng thành, có mục tiêu công việc/học thuật rõ ràng, đánh giá cao sự **tối giản, rõ ràng, đáng tin cậy** hơn là "vui nhộn".

---

## 4. Phân tích hiện trạng chi tiết (Audit từ code.html & screen.png)

### 4.1 Cấu trúc màn hình hiện tại (giữ nguyên bố cục tổng thể)
1. **Header cố định (fixed top)**: Logo DSWM, streak (🔥5), điểm (💎120), avatar
2. **Hero Banner**: Badge "Phase 5 Engine", tiêu đề "DSWM Studio", mô tả ngắn, mascot icon, CTA "+ Custom Conversation"
3. **Studio Capabilities**: 3 thẻ chỉ số nhanh (Quota AI / RAG Engine / Voice & Text) + badge "100% Online"
4. **Choose Your AI Partner**: Danh sách 5 card persona (icon, tên, badge chủ đề, mô tả, badge độ khó, nút Start)
5. **Your Conversation History**: Danh sách card lịch sử hội thoại (tiêu đề, tag persona, trạng thái Active/Ended, trích đoạn hội thoại AI, số tin nhắn, nút Delete/Open)
6. **Bottom Navigation cố định**: Practice / Topics / History / Profile
7. **Toast notification** (delight toast) khi bấm Start/Custom/Refresh

### 4.2 Các điểm cụ thể cần thay đổi (Design Debt)

| Vị trí trong code hiện tại | Vấn đề | Định hướng sửa |
|---|---|---|
| Hero banner: `sentiment_very_satisfied` mascot + `animate-ping` coral dot | Quá "trẻ em", giống app mascot vui nhộn | Thay bằng biểu tượng trừu tượng/hình học tối giản (sound wave, gradient orb) hoặc bỏ hẳn mascot |
| CTA "+ Custom Conversation": nút vàng bo tròn pill với bottom-rim 3D toy button | Hiệu ứng "kẹo/đồ chơi" | Nút bo góc vừa phải (8–12px), flat/soft-shadow, màu primary chuyên nghiệp |
| Badge "★ Recommended", "Fluency & Fun" (emoji-style, màu vàng chóe) | Ngôn ngữ quá casual cho persona "IELTS Examiner", "Business Executive" | Badge trung tính, phân cấp bằng typography/màu sắc thay vì icon ngôi sao to |
| Toàn bộ nền `surface-ice`, `surface-sky-soft` xanh nhạt tràn viewport | Cảm giác "trời xanh mây trắng" trẻ con | Nền trung tính (trắng/xám rất nhạt), dùng màu nhấn có chọn lọc |
| Streak pill nền vàng nắng + flame icon animate | Gamification kiểu Duolingo cho trẻ em | Chuyển thành "Study streak" dạng số liệu tinh gọn kiểu LinkedIn (không cần icon lửa hoạt hình) |
| Progress/quota hiển thị dạng thẻ tròn to, icon nhiều màu riêng biệt (vàng/xanh/đỏ cho từng thẻ) | Rối mắt, thiếu hệ thống màu nhất quán | Thống nhất 1 tông màu icon theo cấp độ thông tin, dùng outline icon nhất quán |
| Toast "Opening Persona Creator Studio... ✨", "Starting session... 🚀" | Micro-copy quá phấn khích, dùng emoji | Micro-copy chuyên nghiệp, ngắn gọn, bỏ emoji |
| Card persona: viền bo cực lớn (2rem), shadow màu xanh đậm, hover nhấc lên | Cảm giác "thẻ bài trò chơi" | Bo góc vừa phải, shadow trung tính rất nhẹ, hover tinh tế (border/elevation nhỏ) |
| Nút "Start" có shadow 3D dạng nút bấm vật lý (`shadow-[0_4px_0_...]`) | Hiệu ứng "toy button" | Nút flat hiện đại, có thể thêm micro-interaction nhẹ (opacity/scale nhỏ) khi hover/active |
| Font: Plus Jakarta Sans weight 700–800 ở khắp nơi, letter-spacing rộng cho label viết hoa | Tạo cảm giác "poster vui nhộn" | Giữ Plus Jakarta Sans (hoặc đổi sang Inter/IBM Plex Sans để nghiêm túc hơn) nhưng giảm weight ExtraBold tràn lan, dùng hệ phân cấp typography rõ ràng hơn |

---

## 5. Định hướng thiết kế mới (New Design Direction)

### 5.1 Tên Design System mới
**"Confident Practice"** — Phong cách tối giản hiện đại (Modern Minimal Professional), lấy cảm hứng từ các sản phẩm SaaS/EdTech B2B đáng tin cậy (Grammarly, Notion, Linear, LinkedIn Learning) thay vì app trẻ em.

**Nguyên tắc chủ đạo:**
- **Clarity over cuteness**: Rõ ràng và dễ quét thông tin hơn là "dễ thương"
- **Calm confidence**: Màu sắc trầm, có kiểm soát; nhấn màu có chủ đích, không tràn lan
- **Purposeful motion**: Hiệu ứng chuyển động tinh tế (subtle), không hoạt hình liên tục (bỏ animate-ping, animate-pulse trang trí)
- **Structured hierarchy**: Dùng khoảng trắng, đường viền mảnh, phân cấp typography thay vì màu sắc sặc sỡ để tạo điểm nhấn

### 5.2 Bảng màu đề xuất (Color Palette)

| Token | Vai trò | Gợi ý mã màu |
|---|---|---|
| `background` | Nền chính | `#FAFAFB` (trắng xám rất nhạt) |
| `surface` | Nền card/panel | `#FFFFFF` |
| `surface-muted` | Nền phụ (section nhấn nhẹ) | `#F2F4F7` |
| `border` | Viền mảnh cho card/input | `#E4E7EC` |
| `on-surface` (text chính) | Văn bản chính | `#101828` (đen xám đậm) |
| `on-surface-variant` | Văn bản phụ | `#475467` |
| `primary` | Màu thương hiệu — CTA chính, active state | `#1450C4` (xanh navy đậm, tin cậy) |
| `primary-hover` | Hover state | `#0F3A99` |
| `on-primary` | Text trên nền primary | `#FFFFFF` |
| `accent` (dùng tiết chế) | Nhấn cho streak/achievement | `#B54708` (hổ phách trầm) hoặc giữ 1 màu nhấn duy nhất |
| `success` | Trạng thái Active/hoàn thành | `#12894A` (xanh lá trầm, không chói) |
| `warning` | Cảnh báo nhẹ | `#B54708` |
| `danger` | Xoá, lỗi | `#B42318` |
| `info-bg` | Nền bubble hội thoại AI | `#F2F4F7` |

> Nguyên tắc: **1 màu primary chủ đạo (navy blue) + neutral xám** chiếm ~90% giao diện; các màu accent/success/warning chỉ dùng cho trạng thái, không dùng để tô nền lớn.

### 5.3 Typography

| Cấp | Font weight | Kích thước gợi ý | Dùng cho |
|---|---|---|---|
| Display | Semibold (600) | 28–32px | Tiêu đề màn hình chính |
| Headline | Semibold (600) | 20–22px | Tiêu đề section |
| Title | Medium (500) | 16–17px | Tên persona, tiêu đề card |
| Body | Regular/Medium (400–500) | 14–15px | Mô tả, nội dung |
| Label/Caption | Medium (500) | 12–13px | Badge, meta info — **bỏ chữ hoa toàn bộ + letter-spacing rộng** trừ khi thật sự cần |

- Font đề xuất: giữ **Plus Jakarta Sans** (đã có sẵn) nhưng giảm dùng weight 800; hoặc chuyển sang **Inter** để tối ưu cảm giác "công cụ làm việc nghiêm túc". Antigravity agent có thể A/B test cả hai.
- Bỏ toàn bộ label viết hoa kiểu la-bàn (`uppercase tracking-wider`) ở badge chủ đề — chỉ giữ ở nhãn thật sự cần nhấn mạnh (ví dụ trạng thái "ACTIVE").

### 5.4 Hình khối, bo góc, đổ bóng

| Thuộc tính | Hiện tại | Đề xuất mới |
|---|---|---|
| Bo góc card | 2–2.2rem (32–35px) | 12–16px |
| Bo góc nút | Pill (9999px) | 8–10px (rounded, không pill) — trừ chip/tag nhỏ vẫn có thể pill |
| Đổ bóng | Nhiều lớp, màu xanh (colored shadow), 3D bevel | 1 lớp bóng rất nhẹ, trung tính: `0 1px 2px rgba(16,24,40,0.05)`, dùng border mảnh thay vì bóng đậm |
| Hiệu ứng nút bấm | Lún 3D kiểu đồ chơi (bottom rim 4px) | Đổi màu nền nhẹ + scale 0.98 khi active |
| Mascot / hoạt hình trang trí | Mascot cười, ping animation, blur cloud | Loại bỏ; nếu cần yếu tố hình ảnh, dùng icon minh hoạ dạng line-art tối giản hoặc bỏ hẳn |

### 5.5 Components — hướng dẫn cụ thể cho từng thành phần trong `code.html`

**Header**
- Giữ logo + tên app, nhưng đổi nền từ blur-trong-suốt sang nền trắng có border-bottom mảnh
- Streak & điểm thưởng: gộp thành 1 khu vực "Progress" nhỏ gọn, dùng số + icon outline đơn sắc (không nền màu nổi bật)

**Hero Section**
- **Background Asset**: Sử dụng file hình ảnh nền chuẩn hóa tại `apps/web/public/assets/background.webp` (đường dẫn web: `/assets/background.webp`) kết hợp lớp phủ gradient navy chuyên nghiệp (`linear-gradient(135deg, rgba(10, 22, 64, 0.84) 0%, rgba(15, 37, 128, 0.76) 50%, rgba(20, 80, 196, 0.68) 100%)`). Lớp phủ đảm bảo độ tương phản cao, làm nổi bật typography và nút bấm, đồng thời giữ được phong cảnh nhận diện thương hiệu.
- Bỏ mascot mặt cười và hiệu ứng hoạt hình trẻ con; sử dụng hình khối bo góc chuẩn SaaS (`rounded-2xl` đến `rounded-3xl`).
- Tiêu đề "DSWM Studio", tagline "Confident Speaking Practice for Professionals & Exam Takers" và mô tả súc tích.
- 2 CTA rõ ràng: "+ Custom Conversation" (nút trắng nổi bật) và "Quick Mic Test / Setup" (nút translucent viền kính mờ).
- Panel bên phải: "Active Studio Audio" hiển thị trạng thái âm thanh trực tiếp (Stereo 48kHz, waveform động đơn sắc tinh tế, Realtime STT Listener).
- Badge "Phase 5 Engine • Multi-LLM & RAG" và "100% Online & Realtime" dạng capsule tinh gọn, không nhấp nháy rối mắt.

**Studio Capabilities (3 stat cards)**
- Gộp thành 1 hàng ngang gọn, dùng icon outline 1 màu (primary hoặc neutral), bỏ nền tròn màu mè cho từng icon
- Badge "100% Online" giữ nguyên nhưng dùng màu success trầm

**AI Partner Cards**
- Icon persona: dùng outline icon đơn sắc trên nền `surface-muted`, bỏ nền màu riêng cho mỗi persona (hiện tại mỗi persona 1 màu nền khác nhau gây rối)
- Badge chủ đề (Recommended, Career & Business, Fluency & Fun...): chuẩn hoá thành 1 kiểu badge duy nhất (nền `surface-muted`, chữ `on-surface-variant`), riêng "Recommended" có thể dùng badge outline primary để nổi bật vừa phải — bỏ ngôi sao ★ to
- Nút "Start": rounded-md, primary solid, bỏ shadow 3D, giữ icon mũi tên nhỏ
- Cân nhắc thêm rating/level indicator dạng text rõ ràng thay vì chấm tròn màu

**Conversation History**
- Giữ cấu trúc, đơn giản hoá màu sắc: trạng thái "Active" dùng chấm nhỏ + text success trầm (bỏ animate-pulse), "Ended" dùng badge xám
- Bubble trích đoạn hội thoại: nền `surface-muted`, bỏ nền xanh "trời"

**Bottom Navigation**
- Giữ cấu trúc 4 tab, đổi từ nền pill nổi bật cho tab active sang: icon + label đổi màu primary, có thể thêm gạch chân mảnh hoặc nền rất nhạt, bỏ shadow màu

**Toast/Notification**
- Giữ chức năng nhưng đổi micro-copy: bỏ emoji, ngôn ngữ trung tính chuyên nghiệp
  - "Starting session with {Partner}!" (bỏ 🚀)
  - "New conversation started" (bỏ ✨)

### 5.6 Nguyên tắc Motion/Animation
- Bỏ: `animate-ping`, `animate-pulse` trang trí liên tục, hiệu ứng "lún nút" 3D, `hover:-translate-y-0.5` mạnh
- Giữ: transition màu/opacity ngắn (150–200ms) cho hover/active, animate-spin cho icon loading (refresh) là hợp lý vì mang tính chức năng

---

## 6. Yêu cầu chức năng UI (giữ nguyên, chỉ mô tả lại để đối chiếu khi redesign)

| ID | Yêu cầu | Ghi chú |
|---|---|---|
| F1 | Hiển thị thông tin tài khoản: streak, điểm thưởng, avatar ở header | Giữ nguyên dữ liệu, đổi UI |
| F2 | CTA tạo hội thoại tuỳ chỉnh mở luồng "Persona Creator" | Giữ hành vi, đổi copy + UI nút |
| F3 | Hiển thị 3 chỉ số năng lực hệ thống (Quota, RAG, Voice) | Giữ nguyên nội dung |
| F4 | Danh sách 5 AI Partner, mỗi partner có nút Start khởi tạo phiên hội thoại | Giữ nguyên logic, đổi UI card |
| F5 | Danh sách lịch sử hội thoại với trạng thái Active/Ended, có nút Xoá và Mở lại | Giữ nguyên logic |
| F6 | Nút Refresh làm mới lịch sử hội thoại (có loading state xoay icon) | Giữ nguyên |
| F7 | Toast notification phản hồi hành động người dùng | Giữ nguyên, đổi copy |
| F8 | Bottom navigation 4 mục: Practice / Topics / History / Profile | Giữ nguyên |

---

## 7. Yêu cầu phi chức năng (Non-functional Requirements)

- **Responsive**: Mobile-first (tối đa 480–560px content width), scale hợp lý lên tablet/desktop (căn giữa, không kéo giãn card quá rộng)
- **Accessibility**: Độ tương phản văn bản/nền đạt tối thiểu WCAG AA (đặc biệt quan trọng khi bỏ nền xanh nhạt sang nền trắng); vùng chạm tối thiểu 44×44px
- **Hiệu năng**: Không dùng hiệu ứng blur/animation nặng gây giật trên thiết bị thấp cấp; giữ tổng thời lượng animation ngắn
- **Nhất quán**: Toàn bộ token màu/typography/spacing/radius phải khai báo tập trung (Tailwind config / CSS variables) để Antigravity agent tái sử dụng khi sinh thêm màn hình mới
- **Khả năng mở rộng**: Component (Card, Badge, Button, Bottom Nav) cần được chuẩn hoá để dùng lại cho các màn hình Topics/History/Profile/Chat sau này

---

## 8. Ghi chú triển khai cho Antigravity (Technical Notes)

- Codebase gốc dùng **Tailwind CDN + config inline** trong `code.html`. Khi redesign, cập nhật trực tiếp bảng `theme.extend.colors`, `borderRadius`, `fontSize` trong khối `<script id="tailwind-config">` theo bảng màu/typography ở Mục 5.
- Giữ nguyên cấu trúc HTML/section (`header`, `main`, các `<section>`, `nav`) và các `id`/class hook đang được dùng bởi JS (`btn-custom-conv`, `partner-start-btn`, `btn-refresh`, `delight-toast`, `toast-message`) để không phá vỡ hành vi tương tác hiện có.
- Đề xuất tách token thiết kế ra file `DESIGN.md` mới (tương tự file gốc) để đồng bộ giữa design và code, làm nguồn tham chiếu duy nhất (single source of truth) cho AI agent khi sinh code các màn hình tiếp theo.
- Ưu tiên thay đổi theo từng **section độc lập** (Header → Hero → Capabilities → Partner Cards → History → Bottom Nav) để dễ review từng phần khi dùng agent sinh code tự động.

---

## 9. Success Metrics (đề xuất)

| Metric | Mục tiêu |
|---|---|
| Cảm nhận độ tin cậy (qua khảo sát người dùng thử nghiệm A/B) | Tăng điểm "trông chuyên nghiệp/đáng tin cậy" so với bản hiện tại |
| Tỷ lệ hoàn tất luồng "Start hội thoại" | Không giảm so với baseline sau redesign (đảm bảo UX không bị ảnh hưởng tiêu cực) |
| Thời gian tải & điểm Lighthouse (Performance/Accessibility) | Bằng hoặc tốt hơn bản hiện tại sau khi bỏ hiệu ứng nặng |

---

## 10. Rủi ro & Vấn đề mở (Open Questions)

- Cần xác nhận: có giữ lại **streak/điểm thưởng (gamification)** ở mức độ nào để không mất động lực luyện tập hàng ngày, dù đã giảm yếu tố "trẻ em"? (Đề xuất: giữ dữ liệu nhưng trình bày dạng "thống kê tiến độ" kiểu chuyên nghiệp thay vì "phần thưởng trò chơi")
- Cần bộ icon/illustration mới (nếu bỏ mascot) — xác nhận có dùng illustration tối giản hay chỉ dùng icon hệ thống (Material Symbols hiện tại có thể tiếp tục dùng ở dạng outline, bỏ `FILL 1`)
- Xác nhận font chữ cuối cùng: giữ Plus Jakarta Sans hay đổi sang Inter/IBM Plex Sans
- Các màn hình chưa có source (Topics, History đầy đủ, Profile, màn hình Chat) cần được cung cấp thiết kế/code hiện tại để áp Design System mới đồng bộ

---

## 11. Phụ lục — Tài liệu tham chiếu (bản Mobile App ban đầu)

- `code.html` (v1) — Mã nguồn giao diện mobile app ban đầu (Tailwind CDN, vanilla JS)
- `screen.png` (v1) — Ảnh chụp màn hình mobile app ban đầu
- `DESIGN.md` — Design system hiện tại ("Playful Conversational EdTech") — sẽ được thay thế bằng "Confident Practice" theo Mục 5 của PRD này

---

## 12. Bổ sung — Phiên bản Website (Desktop) & Các thành phần mới

> **Nguồn tham chiếu bổ sung**: bộ `code.html` (v2, cấu trúc `<header>` + `<nav>` + `<main>` + `<footer>` đầy đủ, responsive `max-w-7xl`) và `screen.png` (v2, layout desktop rộng). Đây là **phiên bản Website** đầy đủ của cùng một sản phẩm DSWM Studio, mở rộng nhiều hơn bản mobile app ở Mục 1–11. PRD từ Mục 12 trở đi bổ sung — không thay thế — nội dung ở trên. Toàn bộ định hướng thiết kế **"Confident Practice"** (Mục 5) tiếp tục là kim chỉ nam áp dụng cho các thành phần mới dưới đây.

### 12.1 Điểm khác biệt cấu trúc so với bản Mobile App

| Thành phần | Bản Mobile App (v1) | Bản Website (v2) |
|---|---|---|
| Điều hướng | Bottom nav 4 tab (Practice/Topics/History/Profile) | **Top nav bar cố định** 5 mục: Practice, AI Partners, Topics & Curriculum, History, Pricing / For Schools + khu vực streak/gems/ngôn ngữ/thông báo/avatar bên phải |
| Hero | Banner đơn giản + mascot + 1 CTA | Hero 2 cột: (trái) tiêu đề + 2 CTA (Custom Conversation, Quick Mic Test); (phải) **panel "Active Studio Audio"** mô phỏng waveform trực tiếp + STT live preview |
| Capabilities | 3 thẻ chỉ số đơn giản | 3 thẻ chi tiết hơn: **circular progress ring** (quota), **tag list + chunk counter** (RAG engine), **key-value setting list** (Voice & Text Studio) |
| AI Partner | 5 card, không filter | **6 card** (5 persona + 1 card đặc biệt "Custom AI Buddy") + **thanh filter pill** (All / Exam Prep / Career & Business / Fluency & Daily Life) |
| History | Danh sách đơn giản | Có **thanh tìm kiếm, nút Refresh, nút Export Report**; mỗi item có thêm chỉ số định lượng (Band Est., STAR Score, High Fluency badge) |
| Modal | Không có | **Modal "Audio Calibration"** khi bấm Quick Mic Test / Configure Audio |
| Footer | Không có (mobile app) | Footer đầy đủ: logo, tagline, liên kết điều hướng, copyright |

➡️ Kết luận: đây thực chất là **một website marketing kiêm ứng dụng luyện tập** (landing/dashboard hybrid), không chỉ là app di động. PRD cần mở rộng phạm vi Design System sang các thành phần desktop-specific: nav bar, modal, filter pill, search input, data table dạng card.

### 12.2 Audit chi tiết các thành phần MỚI (chưa có ở Mục 4)

| Thành phần | Hiện trạng (Playful EdTech) | Vấn đề | Định hướng "Confident Practice" |
|---|---|---|---|
| **Top Nav Bar** | Nền trắng mờ blur, menu dạng pill nổi (`bg-surface-ice rounded-full`), mục active có nền xanh + shadow màu | Thanh điều hướng dạng "viên kẹo" không giống chuẩn SaaS/enterprise nav | Nav bar phẳng, item active dùng underline mảnh hoặc chữ đậm + 1 gạch dưới màu primary, bỏ nền pill to; giữ logo gọn |
| **Streak/Gems trên nav** (`🔥 5 Days`, `⭐ 240 Gems`) | Nền màu vàng/xanh nổi bật, bo tròn, icon lửa/sao game hoá | Trông như thanh trạng thái của game, không phù hợp ngữ cảnh luyện thi IELTS/phỏng vấn | Gộp gọn thành 1 khu "Progress" nhỏ dạng text + icon outline đơn sắc, ẩn bớt nếu không phải trọng tâm; có thể chuyển thành "Study streak: 5 days" dạng badge trung tính |
| **Hero — "Active Studio Audio" panel** (waveform `animate-pulse`/`animate-bounce` nhiều màu, STT preview) | Hiệu ứng nhấp nháy nhiều màu (sun-light, coral, sky) trông như visualizer nhạc trẻ em | Rối mắt, không truyền tải cảm giác "công cụ chuyên nghiệp" đo lường giọng nói | Waveform 1 tông màu (primary hoặc neutral), animation nhẹ nhàng hơn (opacity thay vì nhảy cao thấp lộn xộn); khối STT preview dùng nền tối giản `surface-muted`, bỏ nền xanh trong suốt "kính mờ" kiểu kính viễn tưởng trẻ em |
| **Circular progress ring (Daily AI Quota)** | Ring màu sky-vibrant nổi bật trên nền card trắng, số ở giữa in đậm lớn | Không quá "trẻ con" nhưng màu quá chói so với tông trung tính đề xuất | Đổi màu ring sang `primary` (navy) trên track `surface-muted`, giữ nguyên cấu trúc — đây là 1 pattern tốt, chỉ cần đổi màu |
| **RAG Knowledge Engine — tag pills** (`Cambridge Grammar`, `IELTS Speaking Rubrics`, `STAR Behavioral Qs`) | Pill nền xanh nhạt, chấm tròn màu sắc riêng từng tag | Chấm màu ngẫu nhiên (xanh dương/xanh lá/cam) không mang ý nghĩa hệ thống | Dùng 1 màu chấm duy nhất (hoặc bỏ chấm), pill nền `surface-muted`, chữ `on-surface-variant` |
| **Filter Pills (AI Partner)** (`All / Exam Prep / Career & Business / Fluency & Daily Life`) | Nền viên thuốc `surface-ice`, active = nền primary đầy, bo tròn hoàn toàn | Không sai về pattern, nhưng cần đồng bộ màu/bo góc với hệ thống mới | Giữ pattern filter pill (đây là UI pattern chuẩn, không "trẻ con"), chỉ cập nhật màu theo bảng Mục 5.2 và giảm bo góc nếu muốn đồng bộ với nút bo góc 8–10px thay vì full-pill (tuỳ chọn, có thể giữ pill cho riêng filter vì đây là pattern phổ biến ở cả sản phẩm B2B) |
| **Card 6 "Custom AI Buddy"** (nền `surface-sky-soft/40`, icon `+` tròn lớn) | Card đặc biệt trông "mềm mại" đồng bộ với style cũ | Cần đồng bộ hoá với 5 card kia sau khi đổi style | Dùng style card dashed-border hoặc nền `surface-muted` với icon `+` trong khung vuông bo góc nhỏ, nhất quán về kích thước với 5 card persona |
| **History — thanh Search / Refresh / Export Report** | Input bo tròn `rounded-full`, nút icon tròn, nút Export dạng pill trắng | Không "trẻ con" rõ rệt nhưng nên đồng bộ bo góc theo hệ thống mới (8–10px) | Input/nút bo góc 8px thay vì full pill, viền `border` mảnh thay vì shadow màu |
| **History item — chỉ số định lượng** (`Band 7.5 Est.`, `STAR Score: 92/100`, `High Fluency`) | Chữ in đậm màu sắc theo persona (mint-success, sky-vibrant, secondary) | Đây là **thông tin quan trọng nhất** với người dùng chuyên nghiệp (kết quả luyện tập) nhưng đang bị xử lý như nhãn trang trí phụ | Nên **nâng cấp trực quan** thành chỉ số nổi bật hơn (ví dụ: badge số điểm rõ ràng, có thể thêm mini trend/progress bar), dùng màu semantic nhất quán (success = đạt mục tiêu, warning = cần cải thiện) thay vì màu theo persona |
| **Modal "Audio Calibration"** (mic sensitivity, latency test) | Modal trắng, bo góc lớn, badge "Optimal • -14dB" màu xanh lá tươi | Nhìn chung ổn, chỉ cần đồng bộ bo góc/màu theo hệ thống mới | Giữ nguyên cấu trúc modal, áp bo góc 12–16px, màu status theo bảng semantic Mục 5.2 |
| **Footer** | Nền `surface-container-low`, tagline "Joyful Daily Speaking for Early Learners" | **Tagline hiện đang mâu thuẫn trực tiếp** với định hướng "người lớn/chuyên nghiệp" đã chốt | **Bắt buộc đổi copy**: ví dụ "Practice English with confidence — for professionals and exam takers" hoặc tương tự, bỏ hẳn cụm "for Early Learners" |

### 12.3 Vấn đề Content/Copy cần rà soát lại (không chỉ UI)

Khi audit bản Website, phát hiện thêm các đoạn copy/microcopy **mâu thuẫn trực tiếp** với định hướng người dùng chuyên nghiệp đã chốt ở lượt trao đổi trước — đây không chỉ là vấn đề màu sắc mà là **nội dung văn bản cần viết lại**:

| Vị trí | Copy hiện tại | Vấn đề | Đề xuất |
|---|---|---|---|
| Footer tagline | "Joyful Daily Speaking for Early Learners" | Nói thẳng sản phẩm dành cho "early learners" (trẻ em mới học) — sai hoàn toàn đối tượng | "Confident Speaking Practice for Professionals & Exam Takers" (hoặc theo brand voice cuối cùng) |
| Footer link | "Parent Report" | Ngụ ý có phụ huynh theo dõi tiến độ — phù hợp trẻ em, không phù hợp người lớn | Đổi thành "Progress Report" hoặc "Performance Report" |
| Nút CTA | "+ Custom Conversation" (icon xoay 90° khi hover, hiệu ứng vui nhộn) | Ổn về nội dung, chỉ cần bỏ hiệu ứng xoay icon "playful" | Icon tĩnh hoặc hiệu ứng fade nhẹ |
| Alert JS (`alert('DSWM Voice Engine initialized! Audio session stream is ready.')`) | Dùng `alert()` mặc định trình duyệt — không chuyên nghiệp | Trải nghiệm kỹ thuật kém, không đồng bộ UI | Thay bằng toast/snackbar nội bộ đã thiết kế theo hệ thống mới (xem Mục 5.5 Toast) |
| Card "Speaking Partner" — nhãn `sentiment_very_satisfied` "Low Stress" | Icon mặt cười to | Hợp với trẻ em hơn người lớn | Đổi icon sang icon trung tính hơn (ví dụ `spa` hoặc `sentiment_calm` nếu có), hoặc bỏ icon chỉ giữ text |

### 12.4 Yêu cầu chức năng bổ sung (phát hiện từ bản Website)

| ID | Yêu cầu | Ghi chú |
|---|---|---|
| F9 | Top nav bar với 5 mục điều hướng chính, hỗ trợ trạng thái active theo route (`data-path`) | Giữ nguyên hành vi, đổi UI theo Mục 12.2 |
| F10 | Hero hiển thị trạng thái audio realtime (waveform + STT preview) mô phỏng động | Giữ nguyên logic hiển thị, đổi màu/animation |
| F11 | Modal "Audio Calibration" mở từ 2 điểm vào: nút "Quick Mic Test" (hero) và "Configure Audio" (card Voice & Text Studio) | Giữ nguyên hành vi mở/đóng modal (`btnMicTest`, `btnVoiceSetting`, `btnCloseModal`) |
| F12 | Filter Partner theo 4 danh mục (All/Exam Prep/Career & Business/Fluency & Daily Life), lọc card theo `data-category` | Giữ nguyên logic lọc |
| F13 | Tìm kiếm lịch sử hội thoại (`#historySearch`), Refresh danh sách, Export báo cáo | Giữ nguyên hành vi; **Export Report** hiện tại chưa rõ định dạng xuất — cần làm rõ (PDF/CSV) ở giai đoạn triển khai |
| F14 | Xoá hội thoại có xác nhận (`confirm()` mặc định trình duyệt) | Đề xuất thay bằng dialog xác nhận thiết kế riêng thay vì `confirm()` mặc định, đồng bộ trải nghiệm |

### 12.5 Cập nhật thang đo thành công & rủi ro cho bản Website

- Bổ sung metric: **tỷ lệ dùng thanh tìm kiếm/lọc lịch sử** — đo lường xem cấu trúc thông tin mới có giúp người dùng tìm lại phiên luyện tập dễ hơn không
- Rủi ro mới: việc thay `alert()`/`confirm()` mặc định bằng toast/dialog tuỳ chỉnh làm tăng phạm vi code cần Antigravity sinh thêm (không chỉ đổi CSS) — cần xác nhận có nằm trong phạm vi đợt redesign này hay để lại giai đoạn sau
- Câu hỏi mở bổ sung: **"Export Report"** xuất nội dung gì (điểm số, transcript, cả hai?) và định dạng nào? — cần Product Owner làm rõ trước khi Antigravity implement UI chi tiết cho luồng này

---

## 13. Phụ lục — Tài liệu tham chiếu (đầy đủ, cả 2 phiên bản)

- `code.html` (v1 — mobile app) & `code.html` (v2 — website desktop, có `<header>`/`<nav>`/`<footer>` đầy đủ)
- `screen.png` (v1 — mobile) & `screen.png` (v2 — desktop)
- `DESIGN.md` — Design system gốc "Playful Conversational EdTech" (dùng chung cho cả 2 phiên bản, sẽ được thay bằng "Confident Practice")
