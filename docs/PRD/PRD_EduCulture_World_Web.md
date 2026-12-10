# PRD — Thiết Kế Lại Toàn Diện Giao Diện & Trải Nghiệm EduCulture World (Web & Mobile Responsive)

| Thuộc tính | Chi tiết |
|---|---|
| **Tài liệu** | Product Requirements Document (PRD) — UI/UX Overhaul & Multi-Device Responsive |
| **Sản phẩm** | **EduCulture World** (Nâng cấp từ DSWM Studio) |
| **Đối tượng mục tiêu** | Trẻ em từ 2–7 tuổi (Early Explorers) và Phụ huynh / Nhà giáo dục (Family & School) |
| **Công cụ triển khai** | Next.js 15 (App Router), Tailwind CSS v4, TypeScript, Plus Jakarta Sans |
| **Trạng thái** | Production Ready — Đã triển khai và tối ưu toàn diện trên Mobile, Tablet, Desktop |
| **Ngày cập nhật** | 01/11/2026 |

---

## 1. Tổng quan & Bối cảnh Chuyển đổi (Executive Summary)

### 1.1 Bối cảnh
Trước đây, nền tảng mang tên **DSWM Studio (Daily Speaking With Me)** được thiết kế ban đầu với các persona dành cho người lớn (IELTS Examiner, Job Interviewer, Business Executive). Tuy nhiên, định hướng chiến lược cốt lõi mới đã được chuyển đổi hoàn toàn sang **EduCulture World** — nền tảng giáo dục sớm tương tác văn hóa, ngôn ngữ và kỹ năng toàn cầu dành cho trẻ em từ 2–7 tuổi (tương tự Papumba / Lingokids), kết hợp khu vực giám sát an toàn dành cho phụ huynh (**Parent & Family Safe Zone**).

### 1.2 Mục tiêu chuyển đổi (Key Objectives)
1. **Thiết kế thân thiện với trẻ em (Child-Centric Delight)**: Ứng dụng ngôn ngữ thiết kế **Tactile Playful Minimalism** với gam màu tươi sáng (Sky Blue `#1886FB`, Sunshine Yellow `#FFB300`, Warm Coral `#FF7043`, Mint `#4CAF50`), nút bấm dạng đồ chơi 3D mềm mại, card dạng đám mây bồng bềnh, bo góc tròn hữu cơ (`rounded-3xl`, `rounded-full`).
2. **Bảo tồn toàn vẹn logic kỹ thuật (Preserve System Architecture)**: Tận dụng 100% backend hiện hữu (Conversations API, Courses/Lessons API, Gamification Streaks & Achievements, Subscriptions/Stripe Sandbox, Voice Audio Recorder & STT/TTS).
3. **Đa thiết bị hoàn hảo (True Responsive Across All Devices)**:
   - **Mobile (360px – 480px)**: Bottom Navigation cố định 5 tab, giao diện 1 cột vuốt chạm thoải mái, touch target tối thiểu 48px – 56px cho ngón tay trẻ nhỏ.
   - **Tablet (768px – 1024px)**: Grid 2 cột tự cân bằng, thẻ học trực quan, menu điều hướng linh hoạt.
   - **Desktop (1024px – 1440px+)**: Top Navigation cố định kèm profile avatar và thông báo, layout 2-3 cột phong phú, hình ảnh minh hoạ sắc nét chuẩn Retina.
4. **An toàn & Minh bạch cho Phụ huynh (Parent Peace of Mind)**: 100% không quảng cáo (Ad-free), có chế độ offline cho các chuyến du lịch/chuyến bay, quản lý thời gian sử dụng màn hình (Smart Screen-Time Limits), và theo dõi tiến độ qua **Learning Passport**.

---

## 2. Bảng So sánh & Investigate Chi tiết (Audit & Gap Analysis)

Dưới đây là kết quả điều tra và so sánh giữa module hiện tại (DSWM cũ) và giao diện EduCulture World mới:

| Module / Màn hình | Trạng thái DSWM cũ | Thiết kế EduCulture World mới | Giải pháp kỹ thuật đã áp dụng |
|---|---|---|---|
| **Hệ thống Design System & Màu sắc** | Slate/Dark theme xám đen (`#0B0F19`, `#101828`), style B2B/SaaS nghiêm túc, font Inter/Arial | Nền bầu trời tươi sáng (`sky-canvas` gradient `#F0F8FF` → `#E3F2FD`), màu Sky Blue `#1886FB`, Sun `#FFB300`, Coral `#FF7043`, font Plus Jakarta Sans | Cấu hình `@theme` Tailwind v4 trong `globals.css`, bổ sung tokens `btn-primary`, `btn-sun`, `btn-coral`, `card-cloud`, `progress-track` |
| **Hệ thống Icon** | Emoji văn bản rải rác (`🎙️`, `🚀`, `💎`, `🔥`), không đồng bộ kích thước | Bộ inline SVG Icon chuyên dụng (stroke 2px, 24x24) với 30+ biểu tượng (globe, explore, stories, passport, mic, trophy, flame, shield...) | Component `Icon.tsx` tự dựng không phụ thuộc icon font bên ngoài, tải nhanh tức thì và hỗ trợ offline |
| **Điều hướng (Navigation)** | Top nav dạng desktop đơn điệu, trên mobile bị thu hẹp hoặc thiếu thanh điều hướng chuẩn | Hệ thống điều hướng thích ứng kép: **Desktop Top Nav** (Header nổi với Logo, 5 mục IA, Age Badge 2-7, Notification Bell, User Initial) + **Mobile Bottom Nav** cố định 5 tab tiện dụng | Tạo `SiteHeader.tsx`, `BottomNav.tsx`, và bọc trong layout `AppShell.tsx` |
| **Trang chủ Marketing (`/`)** | Hero tăm tối hướng tới phỏng vấn IELTS & công sở | Hero rực rỡ với hình ảnh bé khám phá thế giới trên mây, thẻ badge "Loved by 10M+ families", 500+ hoạt động 4 trụ cột, câu chuyện nổi bật Hội An, Parent Zone | Viết lại hoàn toàn `page.tsx`, tối ưu Next.js Image với layout responsive, tạo đồ hoạ `hero-explorer.jpg`, `story-lanterns.jpg`, hoạt động Nile/Origami/Nordic |
| **Màn hình Khám phá (`/dashboard`)** | "Dashboard" phong cách SaaS khô khan, bảng quota & streak xám xịt | Màn hình **Explore** chào đón cá nhân hoá ("Hi Explorer Leo!"), Today's Cultural Quest, Filter chips, Story of the Day, 4 Learning Pathways, Passport widget, Parent Safe Zone card | Viết lại `dashboard/page.tsx`, giữ nguyên tích hợp `getUserStreak`, `getUserAchievements`, `getQuotaStatus`, `getUserRecommendations` |
| **Hoạt động Nói & AI Buddies (`/conversations`)** | Persona người lớn (Teacher, Job Interviewer, IELTS Examiner, Business Partner) | **AI Buddies** đáng yêu: Teacher Tilly (`learn`), Bao the Panda (`chat`), Captain Curious (`play`), Mira the Storyteller (`stories`), Max the Market Seller (`play`) | Viết lại `conversations/page.tsx`, ánh xạ hiển thị thân thiện trong khi giữ nguyên mã `aiRole` gửi tới API để tương thích 100% backend |
| **Phòng Hội thoại Studio (`/conversations/[id]`)** | Giao diện chat code tối, nút thu âm xám, modal confirm mặc định trình duyệt | Studio đối thoại sáng sủa, avatar sinh động, bong bóng hội thoại bo tròn hữu cơ (`rounded-[1.75rem]`), nút mic to nổi bật (`btn-coral mic-pulse`), hỗ trợ TTS Web Speech API | Viết lại `conversations/[id]/page.tsx`, tích hợp hook `useAudioRecorder`, loại bỏ `confirm()` native thay bằng custom dialog |
| **Kho Truyện & Khóa học (`/courses`)** | Danh mục khóa học tiếng Anh người lớn (A1-C1) | **Illustrated Cultural Stories & Courses**: phân cấp Little Explorer (Beginner), Junior Explorer (Intermediate), Super Explorer (Advanced) | Cập nhật `courses/page.tsx`, `courses/[id]/page.tsx`, làm sạch màu dark theme thành pastel tươi sáng |
| **Sổ Hộ chiếu (`/passport`)** | Chưa có màn hình riêng, chỉ hiển thị danh sách achievement nhỏ | Màn hình **Passport Stamps**: sưu tập tem khám phá, đếm streak ngày, thanh tiến độ mở khóa tem | Tạo mới `src/app/passport/page.tsx` sử dụng dữ liệu từ `getUserStreak` và `getUserAchievements` |
| **Khu vực Phụ huynh & Gói cước (`/pricing`)** | Bảng giá SaaS B2B "Pro / Enterprise" | **Parents Zone & Plans**: Gói Free Explorer, Premium Monthly ($9.99/mo), Premium Yearly ($79.99/yr, Save 33%), bảng so sánh quyền lợi minh bạch | Viết lại `pricing/page.tsx`, `pricing/success/page.tsx`, `pricing/cancel/page.tsx`, giữ nguyên tích hợp Stripe Sandbox |
| **Đăng nhập & Đăng ký (`/(auth)/*`)** | Card form vuông vức, nền gradient tím đen | Giao diện Split-screen trên Desktop (nửa ảnh bạn nhỏ du ngoạn, nửa form bo góc 3D), trên Mobile là card floating mượt mà | Thiết kế lại `(auth)/layout.tsx` và đồng bộ input `input-kid`, nút `btn-primary` trên toàn bộ 5 màn hình auth |

---

## 3. Kiến trúc Thông tin & Luồng Người dùng (Information Architecture)

Hệ thống được cấu trúc xoay quanh 5 trụ cột chính:

```
[EduCulture World Platform]
├── 1. Explore (Khám phá - /dashboard)
│   ├── Welcome & Điểm thưởng tích luỹ (Points Badge)
│   ├── Today's Cultural Quest (Thử thách văn hóa hàng ngày & Streak)
│   ├── Filter Tags (For You, World Cultures, Learning Games, Songs)
│   ├── Story of the Day (Truyện tranh tương tác đọc & nghe)
│   ├── Learning Pathways (World Tour, Language Garden, Rhythm & Music, Math & Logic)
│   ├── Trending Activities (Hoạt động luyện nói & sáng tạo gợi ý)
│   └── Passport & Parent Safe Zone Quick Widget
│
├── 2. Stories (Kho truyện tranh văn hóa - /courses)
│   ├── Lọc theo cấp độ (Little Explorer, Junior, Super Explorer)
│   ├── Thẻ câu chuyện minh hoạ có nhãn quốc gia & thời lượng
│   └── Trình đọc truyện & bài học tương tác (/courses/[id]/lessons/[lessonId])
│
├── 3. Activities (Luyện nói với AI Buddies - /conversations)
│   ├── Hero Audio Visualizer & Quick Mic Check
│   ├── Danh sách 5 AI Buddies + Card tạo chuyến phiêu lưu tùy chỉnh
│   ├── Bộ lọc danh mục (Learn, Chat, Role play, Stories)
│   ├── Lịch sử các phiên luyện nói (Recent Adventures) kèm tìm kiếm & xóa
│   └── Phòng tương tác nói & nghe thời gian thực (/conversations/[id])
│
├── 4. Passport (Sổ tích tem & Thành tựu - /passport)
│   ├── Tổng số tem đã sưu tập (Stamps collected)
│   ├── Chỉ số Streak ngày liên tiếp & Kỷ lục cá nhân
│   └── Bộ sưu tập huy hiệu & tiến độ hoàn thành
│
├── 5. Parents (Khu vực Phụ huynh & Gói dịch vụ - /pricing)
│   ├── Tùy chọn chu kỳ thanh toán (Monthly / Annual tiết kiệm 33%)
│   ├── 3 gói dịch vụ: Free Explorer, Premium Monthly, Premium Yearly Pass
│   ├── Bảng đối chiếu tính năng chi tiết
│   ├── Cam kết an toàn (No Ads, Child-Safe, Offline Mode)
│   └── Luồng thanh toán Sandbox mô phỏng (/pricing/success & /cancel)
│
└── 6. Account & Auth (Tài khoản gia đình - /(auth))
    ├── Đăng nhập (/login) & Đăng ký tài khoản Explorer (/register)
    ├── Quên mật khẩu (/forgot-password) & Đặt lại mật khẩu (/reset-password)
    └── Xác thực Email (/verify-email)
```

---

## 4. Đặc tả Ngôn ngữ Thiết kế (Design System Specifications)

### 4.1 Bảng màu (Color Palette)
- **Primary Brand (`#1886FB`)**: Xanh da trời biểu trưng cho sự tự do, tươi sáng và khám phá.
  - Shade đậm (`#1565C0`): Dùng cho viền 3D bottom bevel rim của nút bấm.
  - Tint nhạt (`#E3F2FD`): Dùng cho nền thẻ, chip lựa chọn và bong bóng chat người học.
- **Secondary Sunshine (`#FFB300`)**: Vàng mặt trời ấm áp, dùng cho huy hiệu điểm thưởng, sao thành tích, nút CTA nổi bật.
  - Shade đậm (`#FFA000`): Viền đáy nút vàng.
  - Tint mềm (`#FFE082`): Nền badge và thẻ điểm thưởng.
- **Warm Coral (`#FF7043`)**: Cam san hô năng động, dùng cho nút Micro thu âm chính (`mic-pulse`), thông báo quan trọng và nhãn sự kiện.
- **Mint Success (`#4CAF50`)**: Xanh lá cây tươi tắn, biểu thị câu trả lời đúng, trạng thái Active, chứng nhận an toàn (100% Ad-Free).
- **Ink & Neutral (`#243242`)**: Xanh than đậm dịu mắt thay cho màu đen gắt `#000000`, tăng độ tương phản đạt chuẩn WCAG AA trên nền sáng.
- **Open-Sky Canvas (`#F0F8FF`)**: Nền trời kết hợp dải gradient mềm mại tạo chiều sâu không gian không gây mỏi mắt.

### 4.2 Typography (Plus Jakarta Sans)
- **Display (`text-display`)**: 32px – 56px (clamp), font-weight 800, letter-spacing -0.02em.
- **Headline (`text-headline`)**: 24px – 36px (clamp), font-weight 800, letter-spacing -0.01em.
- **Title**: 18px – 20px, font-weight 700 / 800.
- **Body**: 15px – 16px, font-weight 500 / 600, line-height 1.5.
- **Label / Badge**: 11px – 13px, font-weight 700 / 800, bo góc tròn viên thuốc (`rounded-full`).

### 4.3 Hình khối, Độ cong & Hiệu ứng Chạm (Shapes & Tactility)
- **Toy-Like Button Press**: Nút bấm chính có gờ nổi 3D ở đáy (`4px`), khi click/touch sẽ dịch chuyển xuống `3px` và hạ gờ đáy (`transform: translateY(3px)`), tạo cảm giác ấn phím vật lý vui nhộn.
- **Cloud-Like Cards**: Bo góc lớn từ `1.5rem` (24px) đến `2rem` (32px), đổ bóng nhẹ màu lam nhạt (`rgba(24, 134, 251, 0.08)`), viền mảnh `1.5px` màu `#DCEBFA`.
- **Speech Bubbles**: Bo cong `1.75rem` (28px), góc nhọn mềm ở phía người nói (trái cho AI Buddy, phải cho bé), khoảng đệm rộng rãi dễ đọc.
- **Animated Pulses**: Nút micro có 2 vòng sóng tròn lan tỏa (`mic-pulse`), khích lệ bé tự tin cất tiếng nói.

---

## 5. Quy chuẩn Đa thiết bị & Khả năng Đáp ứng (Multi-Device Specifications)

### 5.1 Mobile Phone (Màn hình 360px – 480px, vd: iPhone 13/14/15, Samsung Galaxy)
- **Top Bar**: Tối giản Logo + Nút Thông báo + Avatar cá nhân, chiều cao 56px – 64px.
- **Bottom Navigation**: 5 tab với icon lớn, nhãn rõ ràng, tự động tính toán khoảng an toàn đáy (`env(safe-area-inset-bottom)`).
- **Content Padding**: Căn đều 16px, nội dung cuộn mượt mà 1 cột (single column). Các danh mục ngang (Filter chips) hỗ trợ vuốt chạm (`scroll-x`).
- **Touch Target**: Tất cả nút bấm, icon điều hướng có kích thước vùng bấm tối thiểu **48×48px** đến **56×56px**.
- **Modals & Dialogs**: Tự động chuyển thành dạng **Bottom Sheet** trượt từ dưới lên, bo góc đỉnh `2rem`, dễ thao tác bằng một tay.

### 5.2 Tablet (Màn hình 768px – 1024px, vd: iPad Mini, iPad Air, Galaxy Tab)
- Tự động mở rộng lưới sang 2 cột cho các thẻ hoạt động, danh sách khóa học và danh sách AI buddies.
- Bố cục Hero cân bằng giữa văn bản giới thiệu và khung hình ảnh khám phá.
- Thanh Bottom Navigation vẫn xuất hiện để tối ưu trải nghiệm cầm hai tay của bé, hoặc chuyển tiếp mượt sang Top Nav.

### 5.3 Desktop / Laptop (Màn hình 1024px – 1440px+)
- **Top Navigation đầy đủ**: Hiển thị thanh menu chính 5 mục, nút chuyển đổi ngôn ngữ/lứa tuổi "Ages 2–7", chuông thông báo có popover và avatar tài khoản.
- **Bottom Navigation**: Tự động ẩn hoàn toàn trên breakpoint `lg` (`lg:hidden`).
- **Split Layouts**:
  - Trang Khám phá (`/dashboard`): 2 cột tỉ lệ `1fr : 350px` với thanh phụ Passport & Parent Safe Zone dính cố định khi cuộn (`sticky top-24`).
  - Trang Đăng nhập (`/(auth)`): Cột trái là tranh minh họa thế giới bao la sắc nét, cột phải là form tương tác.
  - Phòng tương tác (`/conversations/[id]`): Sidebar lịch sử trò chuyện hiển thị song song với khung chat hội thoại.

---

## 6. Yêu cầu Chức năng Chi tiết (Functional Requirements)

### F1. Khám phá & Lộ trình Cá nhân hóa (Explore & Recommendations)
- Hệ thống tự động đọc thông tin tiến độ gần nhất của trẻ (`getUserRecommendations`) để hiển thị bài tập phù hợp với kỹ năng cần cải thiện (phát âm, độ trôi chảy).
- Hiển thị nhiệm vụ trong ngày (Daily Quest) cùng thanh tiến độ và số phiên còn lại.

### F2. Tương tác Hội thoại Giọng nói & AI Buddies (Conversational AI)
- Cung cấp danh sách 5 AI Buddies với phong cách nói chuyện riêng biệt (thân thiện, vui vẻ, kể chuyện, đóng vai).
- Hỗ trợ nhập liệu kép: **Nói bằng Micro** (sử dụng Web Audio API qua `useAudioRecorder`) hoặc **Gõ văn bản**.
- Tích hợp Text-To-Speech (TTS) đọc to phản hồi của AI Buddy với giọng đọc tự nhiên chuẩn tiếng Anh (`en-US`).
- Modal "Tạo chuyến phiêu lưu tùy chỉnh" cho phép phụ huynh/bé tự chọn chủ đề yêu thích (Động vật, Khủng long, Đi chợ...).
- Dialog xác nhận tùy chỉnh khi xóa hội thoại, loại bỏ các hộp thoại `confirm()` mặc định của trình duyệt.

### F3. Kho Truyện tranh & Bài học Đa văn hóa (Stories & Lessons)
- Phân loại truyện theo cấp độ tuổi và kỹ năng.
- Trình xem bài học hỗ trợ xem video, flashcard từ vựng lật mở 3D, câu đố trắc nghiệm (Quiz) và luyện phát âm có chấm điểm 5 tiêu chí.

### F4. Sổ Hộ chiếu & Động lực Học tập (Passport & Gamification)
- Tích lũy chuỗi ngày rèn luyện liên tục (Daily Streak) và hiển thị huy hiệu ngày rực rỡ.
- Mở khóa các con tem văn hóa (Stamps) khi hoàn thành mốc hội thoại hoặc bài học.

### F5. Quản lý Đăng ký & Khu vực Phụ huynh (Parent Zone & Billing)
- Cho phép xem trạng thái quota hiện tại và nâng cấp gói cước.
- Hỗ trợ luồng thanh toán Sandbox mô phỏng hoàn tất tức thì trong môi trường kiểm thử.

---

## 7. Yêu cầu Phi Chức năng (Non-Functional Requirements)

1. **Hiệu năng & Thời gian tải**:
   - Toàn bộ hình ảnh nghệ thuật được tối ưu kích thước, sử dụng component `next/image` với responsive `sizes` và tải ưu tiên (`priority`) cho hero sections.
   - Không dùng thư viện animation nặng; toàn bộ hiệu ứng floating, pulse, và wave được tối ưu bằng CSS keyframes phần cứng (GPU-accelerated).
2. **Khả năng Tiếp cận (Accessibility - a11y)**:
   - Đạt chuẩn WCAG 2.1 AA về độ tương phản văn bản/nền.
   - Các nút bấm icon đều có `aria-label` chi tiết.
   - Hỗ trợ điều hướng bàn phím đầy đủ (`:focus-visible` với viền vàng nổi bật) và tôn trọng thiết lập giảm chuyển động của hệ điều hành (`prefers-reduced-motion`).
3. **Bảo mật & Quyền riêng tư Trẻ em (COPPA / GDPR-K Compliance Ready)**:
   - Không thu thập dữ liệu nhạy cảm của trẻ em.
   - Không tích hợp mạng quảng cáo bên thứ ba (100% Ad-Free).
   - Âm thanh thu âm chỉ phục vụ phiên hội thoại và được mã hóa an toàn.

---

## 8. Kết luận & Kế hoạch Tiếp theo (Next Steps)

Toàn bộ mã nguồn phía giao diện người dùng (`apps/web`) đã được nâng cấp đồng bộ, kiểm thử hiển thị thành công trên cả 3 kích thước Mobile (390px), Tablet (820px), và Desktop (1440px). Hệ thống sẵn sàng cho việc mở rộng thêm các bộ truyện tranh văn hóa mới và tích hợp sâu hơn các mô hình AI giọng nói thế hệ tiếp theo.
