# GEMINI.md — Quy Tắc Fast-Path Dự Án Tiếng Anh 6 (Lớp 6A03)

Dự án xây dựng học liệu tương tác môn **Tiếng Anh 6 (Global Success (Kết nối tri thức) + Nâng cao NSHM)** cho **Lớp 6A03**. Mọi agent làm việc trên workspace này **BẮT BUỘC** tuân thủ 6 quy tắc tối ưu tốc độ & tiết kiệm token sau:

---

## Quy tắc 1: CẤM Quét Thư Mục Mù & CẤM Đọc File PDF Gốc
- **CẤM** chạy `Get-ChildItem -Recurse` (hoặc tương đương) vào thư mục ảnh `pages/`.
- **CẤM** mở hoặc đọc trực tiếp file PDF gốc SGK (sau khi đã tách ảnh sang `pages/`).

## Quy tắc 2: Định Tuyến Đầu Vào (SGK & NSHM) Trong 1 Bước Qua `INDEX.md`
- Mọi tra cứu nội dung SGK & Nâng cao NSHM phải đi từ [INDEX.md](INDEX.md) → mở thẳng file `.md` tương ứng trong `00-mo-dau/`, `sgk-tap-1/`, `sgk-tap-2/`, `nshm-q1/`, `nshm-q2/`, hoặc `phu-luc/`.
- Chỉ mở ảnh trang gốc (`pages/page-XXX.jpg`) khi **thật sự cần** quan sát chi tiết hình vẽ/thí nghiệm/sơ đồ để mô phỏng lại bằng SVG.

## Quy tắc 3: Định Tuyến Đầu Ra Qua Sổ Cái Trong `INDEX.md`
- Trước khi sửa hoặc mở rộng sản phẩm HTML/JS, luôn tra bảng **DANH MỤC SẢN PHẨM ĐẦU RA & CODE MAP** ngay đầu [INDEX.md](INDEX.md) để đi thẳng tới file và đúng vùng dòng cần sửa.

## Quy tắc 4: CẤM Đọc Tuần Tự File HTML Lớn (>500 Dòng)
- Với các file `.html` dài hơn 500 dòng, **CẤM** đọc từ đầu đến cuối.
- Bắt buộc tra **Code Map** trong `INDEX.md` hoặc dùng `Select-String` tìm số dòng chính xác rồi gọi `read_file(StartLine, EndLine)`.

## Quy tắc 5: Chuẩn Hoá Sản Phẩm Với Global Skill `sgk-to-web` v4.3, `Adaptive Dual-Axis` & 9 Luật Thép
- Bắt buộc áp dụng Global Skill `sgk-to-web` v4.3 (Hiến chương **9 Luật Thép Nghiệm Thu**, Động cơ Cây Tri Thức Atlas v4.3 Data-Driven + Quick Lesson Picker 36 mục lọc Tập 1 / Tập 2, Động cơ Chương `chapter-engine.js` v4.3 hỗ trợ `[data-en-tts]` phát âm `en-US` & `window.TA6_CHAPTER_ADV` gộp song song Nâng cao NSHM 9–10đ).
- Bắt buộc nhúng `<link rel="stylesheet" href="assets/theme-warm-lab.css" />`, `<script src="assets/common.js"></script>`, `<script src="assets/atlas-data.js"></script>`, `<script src="assets/atlas-nav.js"></script>` cùng `<meta name="subject-theme-key" content="tieng_anh_6_theme" />` và `<meta name="subject-progress-key" content="tienganh6_progress_v1" />` cho mọi trang HTML mới.
- **CẤM** viết lặp lại logic Dark Mode, TTS (`#ttsBar`), `copyShareLink`, `SubjectProgress` hay Sidebar Cây Tri Thức trong từng file HTML.
- **CẤM** nhúng ảnh Base64 (`data:image/...`), **CẤM** `transition-all`; ưu tiên vẽ **SVG tương tác gọn nhẹ**.
- Chỉ coi là "Hoàn thành" sau khi chạy kiểm định tự động `audit_pedagogy.ps1` đạt 100% (`EXIT=0`) và kiểm thử trực quan trình duyệt Desktop/Mobile (Light & Dark Mode).
- Sau khi tạo hoặc cập nhật sản phẩm mới, **LUÔN** cập nhật đồng bộ bảng sản phẩm trong `INDEX.md`, cấu hình Cây & `lessonsIndex` trong `assets/atlas-data.js` và gắn liên kết trên `index.html`.

## Quy tắc 6: Quy Trình GitHub Pages & GitHub Issues (Bắt Buộc)
- **Kho GitHub (Public):** `tqakhome5/06-tieng-anh-6a03` (https://github.com/tqakhome5/06-tieng-anh-6a03)
- **Link Web GitHub Pages:** `https://tqakhome5.github.io/06-tieng-anh-6a03/`
- **BẢO VỆ BẢN QUYỀN & QUYỀN RIÊNG TƯ:** Không bao giờ bỏ qua `.gitignore` hay đẩy file `.pdf`, thư mục `pages/`, các thư mục `.md` trích xuất SGK & NSHM (`00-mo-dau/`, `sgk-tap-1/`, `sgk-tap-2/`, `nshm-q1/`, `nshm-q2/`, `phu-luc/`), kho đề cương trường & vở viết tay cá nhân (`*-on-tap-de-cuong/`) hay `.agent-state/` lên kho Public.
- Khi nhận nhiệm vụ mới (tạo bài giảng, tổng quan ôn thi, đề cương, sửa lỗi), thực hiện trọn gói 4 bước:
  1. **Tạo Issue:** `gh issue create --repo tqakhome5/06-tieng-anh-6a03 --title "<Tiêu đề>" --body "<Mô tả>"`
  2. **Thực hiện công việc**, đồng thời cập nhật `index.html` và `INDEX.md`.
  3. **Kiểm tra bản quyền (`git status --short`), Commit & đẩy lên GitHub:** `git add .` → `git commit -m "<Mô tả> (closes #<số>)"` → `git push`.
  4. **Bình luận link web đầu ra** (`https://tqakhome5.github.io/06-tieng-anh-6a03/<file>.html`) vào Issue bằng `gh issue comment` và gửi link đó cho người dùng.
