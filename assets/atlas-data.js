/**
 * assets/atlas-data.js — Cấu Hình Cây Tri Thức 3 Nhánh Sống & Chỉ Mục Bài Học Tiếng Anh 6 (Lớp 6A03)
 * Chuẩn sgk-to-web v4.3 + Kiến trúc "1 Nguồn Dữ Liệu — 2 Cửa Vào":
 * - Core: Đấu trường Tổng ôn 4 Reviews (tieng-anh-tong-quan-on-thi.html)
 * - Tập 1 (Units 1–6) · Royal Indigo (--sub-tap1) — 4 lá bất biến/Unit (#ly-thuyet, #lab, #tu-luan, #quiz)
 * - Tập 2 (Units 7–12) · Emerald Teal (--sub-tap2) — 4 lá bất biến/Unit (#ly-thuyet, #lab, #tu-luan, #quiz)
 * - Nâng cao NSHM (Q1 & Q2) · Warm Amber (--sub-nangcao) — 2 cuốn Q1 (Units 1–6) & Q2 (Units 7–12) trỏ thẳng #nang-cao
 * - Quick Lesson Picker v4.3 giữ đúng 12 Units / 36 bài Ôn 5p (lọc: Tất cả · 📘 Tập 1 · 📗 Tập 2)
 * - Tìm kiếm Ctrl+K lập chỉ mục thêm 12 chuyên đề NSHM (cat: 'nang-cao') lọc bằng chip 🚀 Nâng cao NSHM
 */
window.SUBJECT_ATLAS_CONFIG = {
  subjectTitle: 'Tiếng Anh 6',
  subjectShort: 'Tiếng Anh 6',
  subjectClass: 'Lớp 6A03',
  currentSlug: 'tieng-anh-6',
  storagePrefix: 'tieng-anh-6',
  homeLabel: '🏠 Bản đồ tổng Tiếng Anh 6',
  sectionLabel: 'Cây Tri Thức Tiếng Anh 6',
  searchPlaceholder: 'Tìm Unit, ngữ pháp, NSHM, IPA...',
  searchModalPlaceholder: 'Gõ tên Unit, thì ngữ pháp, chuyên đề NSHM, cặp âm IPA không dấu...',
  searchFootHint: '12 Units SGK Global Success + Nâng cao NSHM Q1 & Q2',
  searchFilters: [
    { key: 'all', label: 'Tất cả' },
    { key: 'tap-1', label: '📘 Tập 1' },
    { key: 'tap-2', label: '📗 Tập 2' },
    { key: 'nang-cao', label: '🚀 Nâng cao NSHM' },
    { key: 'interactive', label: '🔬 Lab & Quiz' }
  ],
  branchShortTitles: {
    'tong-on': '🏆 Tổng ôn',
    'tap-1': '📘 Tập 1',
    'tap-2': '📗 Tập 2',
    'nang-cao': '🚀 Nâng cao NSHM'
  },
  flattenPagerFiles: [],

  atlas: [
    /* ===== NHÁNH B: TRỌNG TÂM & ĐẤU TRƯỜNG TỔNG ÔN (section: 'core') ===== */
    {
      key: 'tong-on',
      section: 'core',
      title: 'Tổng ôn & Luyện thi',
      icon: '🏆',
      accent: 'var(--sub-onthi)',
      items: [
        {
          key: 'dau-truong',
          title: 'Đấu trường Tổng ôn 10đ',
          href: 'tieng-anh-tong-quan-on-thi.html',
          keywords: 'on thi phan xa 60s thi thu review 1 2 3 4 flashcard viet lai cau',
          children: [
            { title: '🏅 Cấp bậc & Phản xạ 60s', href: 'tieng-anh-tong-quan-on-thi.html#chien-luoc', trackKey: 'arena-reflex' },
            { title: '🙈 Bảng Thì Che ô & 4 Reviews', href: 'tieng-anh-tong-quan-on-thi.html#flashcard', trackKey: 'arena-table' },
            { title: '🃏 Flashcard Viết lại câu', href: 'tieng-anh-tong-quan-on-thi.html#tu-luan', trackKey: 'arena-essay' },
            { title: '🏆 Phòng Thi Thử 20 câu', href: 'tieng-anh-tong-quan-on-thi.html#thi-thu', kind: 'quiz', progType: 'exam-ta6', trackKey: 'arena-exam' }
          ]
        }
      ]
    },

    /* ===== NHÁNH A1: TẬP 1 (UNITS 1–6) — 4 LÁ BẤT BIẾN / UNIT ===== */
    {
      key: 'tap-1',
      section: 'subjects',
      title: 'Tập 1 (Units 1–6)',
      icon: '📘',
      accent: 'var(--sub-tap1)',
      items: [
        {
          key: 'u01',
          lessonId: 'u01',
          title: 'Unit 1 · My New School',
          href: 'unit-01-my-new-school.html',
          keywords: 'unit 1 my new school present simple adverbs of frequency hien tai don trang tu tan suat',
          children: [
            { title: '⚡ Ôn 5p từng phần', href: 'unit-01-my-new-school.html#ly-thuyet', trackKey: 'u01-lt' },
            { title: '② Lab Hiện tại đơn SVG', href: 'unit-01-my-new-school.html#lab', kind: 'lab', trackKey: 'u01-lab' },
            { title: '③ Bẫy & Tự luận 9–10đ', href: 'unit-01-my-new-school.html#tu-luan', trackKey: 'u01-tl' },
            { title: '④ Thử thách 5 sao', href: 'unit-01-my-new-school.html#quiz', kind: 'quiz', lessonId: 'u01', trackKey: 'u01-quiz' }
          ]
        },
        {
          key: 'u02',
          lessonId: 'u02',
          title: 'Unit 2 · My House',
          href: 'unit-02-my-house.html',
          keywords: 'unit 2 my house possessive case prepositions of place so huu cach gioi tu vi tri houses',
          children: [
            { title: '⚡ Ôn 5p từng phần', href: 'unit-02-my-house.html#ly-thuyet', trackKey: 'u02-lt' },
            { title: '② Lab Phòng khách & Giới từ', href: 'unit-02-my-house.html#lab', kind: 'lab', trackKey: 'u02-lab' },
            { title: '③ Bẫy & Tự luận 9–10đ', href: 'unit-02-my-house.html#tu-luan', trackKey: 'u02-tl' },
            { title: '④ Thử thách 5 sao', href: 'unit-02-my-house.html#quiz', kind: 'quiz', lessonId: 'u02', trackKey: 'u02-quiz' }
          ]
        },
        {
          key: 'u03',
          lessonId: 'u03',
          title: 'Unit 3 · My Friends',
          href: 'unit-03-my-friends.html',
          keywords: 'unit 3 my friends present continuous hien tai tiep dien stative verbs look like be like',
          children: [
            { title: '⚡ Ôn 5p từng phần', href: 'unit-03-my-friends.html#ly-thuyet', trackKey: 'u03-lt' },
            { title: '② Lab Đối chiếu 2 Thì', href: 'unit-03-my-friends.html#lab', kind: 'lab', trackKey: 'u03-lab' },
            { title: '③ Bẫy & Tự luận 9–10đ', href: 'unit-03-my-friends.html#tu-luan', trackKey: 'u03-tl' },
            { title: '④ Thử thách 5 sao', href: 'unit-03-my-friends.html#quiz', kind: 'quiz', lessonId: 'u03', trackKey: 'u03-quiz' }
          ]
        },
        {
          key: 'u04',
          lessonId: 'u04',
          title: 'Unit 4 · My Neighbourhood',
          href: 'unit-04-my-neighbourhood.html',
          keywords: 'unit 4 my neighbourhood comparative adjectives so sanh hon chi duong directions',
          children: [
            { title: '⚡ Ôn 5p từng phần', href: 'unit-04-my-neighbourhood.html#ly-thuyet', trackKey: 'u04-lt' },
            { title: '② Lab Bản đồ & So sánh hơn', href: 'unit-04-my-neighbourhood.html#lab', kind: 'lab', trackKey: 'u04-lab' },
            { title: '③ Bẫy & Tự luận 9–10đ', href: 'unit-04-my-neighbourhood.html#tu-luan', trackKey: 'u04-tl' },
            { title: '④ Thử thách 5 sao', href: 'unit-04-my-neighbourhood.html#quiz', kind: 'quiz', lessonId: 'u04', trackKey: 'u04-quiz' }
          ]
        },
        {
          key: 'u05',
          lessonId: 'u05',
          title: 'Unit 5 · Natural Wonders',
          href: 'unit-05-natural-wonders-of-viet-nam.html',
          keywords: 'unit 5 natural wonders of viet nam countable uncountable must mustnt danh tu dem duoc',
          children: [
            { title: '⚡ Ôn 5p từng phần', href: 'unit-05-natural-wonders-of-viet-nam.html#ly-thuyet', trackKey: 'u05-lt' },
            { title: '② Lab Danh từ C/U & Must', href: 'unit-05-natural-wonders-of-viet-nam.html#lab', kind: 'lab', trackKey: 'u05-lab' },
            { title: '③ Bẫy & Tự luận 9–10đ', href: 'unit-05-natural-wonders-of-viet-nam.html#tu-luan', trackKey: 'u05-tl' },
            { title: '④ Thử thách 5 sao', href: 'unit-05-natural-wonders-of-viet-nam.html#quiz', kind: 'quiz', lessonId: 'u05', trackKey: 'u05-quiz' }
          ]
        },
        {
          key: 'u06',
          lessonId: 'u06',
          title: 'Unit 6 · Our Tet Holiday',
          href: 'unit-06-our-tet-holiday.html',
          keywords: 'unit 6 our tet holiday should shouldnt some any idioms tet loi khuyen',
          children: [
            { title: '⚡ Ôn 5p từng phần', href: 'unit-06-our-tet-holiday.html#ly-thuyet', trackKey: 'u06-lt' },
            { title: '② Lab Lời khuyên & Some/Any', href: 'unit-06-our-tet-holiday.html#lab', kind: 'lab', trackKey: 'u06-lab' },
            { title: '③ Bẫy & Tự luận 9–10đ', href: 'unit-06-our-tet-holiday.html#tu-luan', trackKey: 'u06-tl' },
            { title: '④ Thử thách 5 sao', href: 'unit-06-our-tet-holiday.html#quiz', kind: 'quiz', lessonId: 'u06', trackKey: 'u06-quiz' }
          ]
        }
      ]
    },

    /* ===== NHÁNH A2: TẬP 2 (UNITS 7–12) — 4 LÁ BẤT BIẾN / UNIT ===== */
    {
      key: 'tap-2',
      section: 'subjects',
      title: 'Tập 2 (Units 7–12)',
      icon: '📗',
      accent: 'var(--sub-tap2)',
      items: [
        {
          key: 'u07',
          lessonId: 'u07',
          title: 'Unit 7 · Television',
          href: 'unit-07-television.html',
          keywords: 'unit 7 television wh questions conjunctions and but so however tu de hoi lien tu',
          children: [
            { title: '⚡ Ôn 5p từng phần', href: 'unit-07-television.html#ly-thuyet', trackKey: 'u07-lt' },
            { title: '② Lab Điều khiển TV & Liên từ', href: 'unit-07-television.html#lab', kind: 'lab', trackKey: 'u07-lab' },
            { title: '③ Bẫy & Tự luận 9–10đ', href: 'unit-07-television.html#tu-luan', trackKey: 'u07-tl' },
            { title: '④ Thử thách 5 sao', href: 'unit-07-television.html#quiz', kind: 'quiz', lessonId: 'u07', trackKey: 'u07-quiz' }
          ]
        },
        {
          key: 'u08',
          lessonId: 'u08',
          title: 'Unit 8 · Sports and Games',
          href: 'unit-08-sports-and-games.html',
          keywords: 'unit 8 sports and games past simple imperatives qua khu don menh lenh ed',
          children: [
            { title: '⚡ Ôn 5p từng phần', href: 'unit-08-sports-and-games.html#ly-thuyet', trackKey: 'u08-lt' },
            { title: '② Lab Quá khứ đơn & Đuôi -ed', href: 'unit-08-sports-and-games.html#lab', kind: 'lab', trackKey: 'u08-lab' },
            { title: '③ Bẫy & Tự luận 9–10đ', href: 'unit-08-sports-and-games.html#tu-luan', trackKey: 'u08-tl' },
            { title: '④ Thử thách 5 sao', href: 'unit-08-sports-and-games.html#quiz', kind: 'quiz', lessonId: 'u08', trackKey: 'u08-quiz' }
          ]
        },
        {
          key: 'u09',
          lessonId: 'u09',
          title: 'Unit 9 · Cities of the World',
          href: 'unit-09-cities-of-the-world.html',
          keywords: 'unit 9 cities of the world possessive pronouns adjectives dai tu so huu exclamations what',
          children: [
            { title: '⚡ Ôn 5p từng phần', href: 'unit-09-cities-of-the-world.html#ly-thuyet', trackKey: 'u09-lt' },
            { title: '② Lab Biến hình Sở hữu 4 chiều', href: 'unit-09-cities-of-the-world.html#lab', kind: 'lab', trackKey: 'u09-lab' },
            { title: '③ Bẫy & Tự luận 9–10đ', href: 'unit-09-cities-of-the-world.html#tu-luan', trackKey: 'u09-tl' },
            { title: '④ Thử thách 5 sao', href: 'unit-09-cities-of-the-world.html#quiz', kind: 'quiz', lessonId: 'u09', trackKey: 'u09-quiz' }
          ]
        },
        {
          key: 'u10',
          lessonId: 'u10',
          title: 'Unit 10 · Future Houses',
          href: 'unit-10-our-houses-in-the-future.html',
          keywords: 'unit 10 our houses in the future will might tuong lai don trong am 2 am tiet',
          children: [
            { title: '⚡ Ôn 5p từng phần', href: 'unit-10-our-houses-in-the-future.html#ly-thuyet', trackKey: 'u10-lt' },
            { title: '② Lab Nhà thông minh Will/Might', href: 'unit-10-our-houses-in-the-future.html#lab', kind: 'lab', trackKey: 'u10-lab' },
            { title: '③ Bẫy & Tự luận 9–10đ', href: 'unit-10-our-houses-in-the-future.html#tu-luan', trackKey: 'u10-tl' },
            { title: '④ Thử thách 5 sao', href: 'unit-10-our-houses-in-the-future.html#quiz', kind: 'quiz', lessonId: 'u10', trackKey: 'u10-quiz' }
          ]
        },
        {
          key: 'u11',
          lessonId: 'u11',
          title: 'Unit 11 · Our Greener World',
          href: 'unit-11-our-greener-world.html',
          keywords: 'unit 11 our greener world articles a an the first conditional if unless 3rs mao tu dieu kien',
          children: [
            { title: '⚡ Ôn 5p từng phần', href: 'unit-11-our-greener-world.html#ly-thuyet', trackKey: 'u11-lt' },
            { title: '② Lab Sống xanh If/Unless', href: 'unit-11-our-greener-world.html#lab', kind: 'lab', trackKey: 'u11-lab' },
            { title: '③ Bẫy & Tự luận 9–10đ', href: 'unit-11-our-greener-world.html#tu-luan', trackKey: 'u11-tl' },
            { title: '④ Thử thách 5 sao', href: 'unit-11-our-greener-world.html#quiz', kind: 'quiz', lessonId: 'u11', trackKey: 'u11-quiz' }
          ]
        },
        {
          key: 'u12',
          lessonId: 'u12',
          title: 'Unit 12 · Robots',
          href: 'unit-12-robots.html',
          keywords: 'unit 12 robots superlative adjectives will be able to so sanh nhat the best',
          children: [
            { title: '⚡ Ôn 5p từng phần', href: 'unit-12-robots.html#ly-thuyet', trackKey: 'u12-lt' },
            { title: '② Lab Đấu trường 3 Robot', href: 'unit-12-robots.html#lab', kind: 'lab', trackKey: 'u12-lab' },
            { title: '③ Bẫy & Tự luận 9–10đ', href: 'unit-12-robots.html#tu-luan', trackKey: 'u12-tl' },
            { title: '④ Thử thách 5 sao', href: 'unit-12-robots.html#quiz', kind: 'quiz', lessonId: 'u12', trackKey: 'u12-quiz' }
          ]
        }
      ]
    },

    /* ===== NHÁNH A3: NÂNG CAO NSHM (QUYỂN 1 & QUYỂN 2) — CỬA VÀO TRỰC TIẾP 1 NGUỒN DỮ LIỆU ===== */
    {
      key: 'nang-cao',
      section: 'subjects',
      title: 'Nâng cao NSHM (Q1 & Q2)',
      icon: '🚀',
      accent: 'var(--sub-nangcao)',
      items: [
        {
          key: 'nshm-q1',
          title: '📙 NSHM Quyển 1 (Units 1–6)',
          href: 'unit-01-my-new-school.html#nang-cao',
          keywords: 'nshm quyen 1 q1 tap 1 nang cao 9 10 diem word form viet lai cau idioms ngoi sao hoang mai',
          children: [
            { title: 'U1 · Word Form, Tri giác & 6 Công thức', href: 'unit-01-my-new-school.html#nang-cao', trackKey: 'u01-nc' },
            { title: 'U2 · Sở hữu bẫy, houses & There is/are', href: 'unit-02-my-house.html#nang-cao', trackKey: 'u02-nc' },
            { title: 'U3 · Stative, OSASCOMP & Âm câm', href: 'unit-03-my-friends.html#nang-cao', trackKey: 'u03-nc' },
            { title: 'U4 · So sánh kép, Ngược nghĩa & Trọng âm', href: 'unit-04-my-neighbourhood.html#nang-cao', trackKey: 'u04-nc' },
            { title: 'U5 · Danh từ C/U, Must vs Have to & 6 Rewrite', href: 'unit-05-natural-wonders-of-viet-nam.html#nang-cao', trackKey: 'u05-nc' },
            { title: 'U6 · at Tet, 6 Thành ngữ vàng & HK1 NSHM', href: 'unit-06-our-tet-holiday.html#nang-cao', trackKey: 'u06-nc' }
          ]
        },
        {
          key: 'nshm-q2',
          title: '📕 NSHM Quyển 2 (Units 7–12)',
          href: 'unit-07-television.html#nang-cao',
          keywords: 'nshm quyen 2 q2 tap 2 nang cao 9 10 diem key word transformation passive if unless ngoi sao hoang mai',
          children: [
            { title: 'U7 · but vs ; however,, Họ từ & KWT', href: 'unit-07-television.html#nang-cao', trackKey: 'u07-nc' },
            { title: 'U8 · Past Simple ↔ HTHT, equipment & prefer', href: 'unit-08-sports-and-games.html#nang-cao', trackKey: 'u08-nc' },
            { title: 'U9 · belong to, famous/infamous & not as...as', href: 'unit-09-cities-of-the-world.html#nang-cao', trackKey: 'u09-nc' },
            { title: 'U10 · might have V3, Bị động will & 5 KWT', href: 'unit-10-our-houses-in-the-future.html#nang-cao', trackKey: 'u10-nc' },
            { title: 'U11 · If ↔ Unless, Ø vs The & Phrasal Verbs', href: 'unit-11-our-greener-world.html#nang-cao', trackKey: 'u11-nc' },
            { title: 'U12 · Superlatives, The more... & will be able to', href: 'unit-12-robots.html#nang-cao', trackKey: 'u12-nc' }
          ]
        }
      ]
    }
  ],

  /* Chỉ mục sâu: 36 mục Ôn 5p (Quick Lesson Picker v4.3 lọc Tất cả · 📘 Tập 1 · 📗 Tập 2) + 12 chuyên đề NSHM (Ctrl+K lọc 🚀 Nâng cao NSHM) */
  lessonsIndex: [
    { chId: 'u01', cat: 'tap-1', title: 'Bài 1 · Vocabulary & Pronunciation (/ɑː/ – /ʌ/)', path: '📘 Tập 1 › Unit 1 · My New School', href: 'unit-01-my-new-school.html?bai=1#ly-thuyet', kw: 'school things play do have study ipa warm compass canteen' },
    { chId: 'u01', cat: 'tap-1', title: 'Bài 2 · Grammar: Present Simple & Adverbs of Frequency', path: '📘 Tập 1 › Unit 1 · My New School', href: 'unit-01-my-new-school.html?bai=2#ly-thuyet', kw: 'hien tai don trang tu tan suat always usually often sometimes rarely never' },
    { chId: 'u01', cat: 'tap-1', title: 'Bài 3 · Communication & Skills: Schools', path: '📘 Tập 1 › Unit 1 · My New School', href: 'unit-01-my-new-school.html?bai=3#ly-thuyet', kw: 'introducing someone sunrise an son dream writing school' },

    { chId: 'u02', cat: 'tap-1', title: 'Bài 1 · Vocabulary & Pronunciation (Đuôi /s/ – /z/)', path: '📘 Tập 1 › Unit 2 · My House', href: 'unit-02-my-house.html?bai=1#ly-thuyet', kw: 'types of house rooms furniture houses cook cooker' },
    { chId: 'u02', cat: 'tap-1', title: 'Bài 2 · Grammar: Possessive Case & Prepositions of Place', path: '📘 Tập 1 › Unit 2 · My House', href: 'unit-02-my-house.html?bai=2#ly-thuyet', kw: 'so huu cach childrens parents of in on under behind next to in front of between' },
    { chId: 'u02', cat: 'tap-1', title: 'Bài 3 · Communication & Skills: Crazy House & Email', path: '📘 Tập 1 › Unit 2 · My House', href: 'unit-02-my-house.html?bai=3#ly-thuyet', kw: 'giving suggestions how about lets crazy house email' },

    { chId: 'u03', cat: 'tap-1', title: 'Bài 1 · Vocabulary & Pronunciation (/b/ – /p/ & Âm câm)', path: '📘 Tập 1 › Unit 3 · My Friends', href: 'unit-03-my-friends.html?bai=1#ly-thuyet', kw: 'appearance personality body parts cupboard climbing' },
    { chId: 'u03', cat: 'tap-1', title: 'Bài 2 · Grammar: Present Continuous & Stative Verbs', path: '📘 Tập 1 › Unit 3 · My Friends', href: 'unit-03-my-friends.html?bai=2#ly-thuyet', kw: 'hien tai tiep dien am is are v-ing lying stative verbs' },
    { chId: 'u03', cat: 'tap-1', title: 'Bài 3 · Communication & Skills: Look like vs Be like', path: '📘 Tập 1 › Unit 3 · My Friends', href: 'unit-03-my-friends.html?bai=3#ly-thuyet', kw: 'what does look like what is like summer camp diary osascomp' },

    { chId: 'u04', cat: 'tap-1', title: 'Bài 1 · Vocabulary & Pronunciation (/ɪ/ – /iː/)', path: '📘 Tập 1 › Unit 4 · My Neighbourhood', href: 'unit-04-my-neighbourhood.html?bai=1#ly-thuyet', kw: 'places neighbourhood cathedral square suburb coffee pleasure crowd' },
    { chId: 'u04', cat: 'tap-1', title: 'Bài 2 · Grammar: Comparative Adjectives', path: '📘 Tập 1 › Unit 4 · My Neighbourhood', href: 'unit-04-my-neighbourhood.html?bai=2#ly-thuyet', kw: 'so sanh hon er more than better worse less farther' },
    { chId: 'u04', cat: 'tap-1', title: 'Bài 3 · Communication & Skills: Directions & Blog', path: '📘 Tập 1 › Unit 4 · My Neighbourhood', href: 'unit-04-my-neighbourhood.html?bai=3#ly-thuyet', kw: 'giving directions go straight turning traffic lights hoi an khang blog' },

    { chId: 'u05', cat: 'tap-1', title: 'Bài 1 · Vocabulary & Pronunciation (/t/ – /d/)', path: '📘 Tập 1 › Unit 5 · Natural Wonders', href: 'unit-05-natural-wonders-of-viet-nam.html?bai=1#ly-thuyet', kw: 'waterfall desert cave island backpack suncream compass nature listen' },
    { chId: 'u05', cat: 'tap-1', title: 'Bài 2 · Grammar: Countable/Uncountable & Must/Mustn\'t', path: '📘 Tập 1 › Unit 5 · Natural Wonders', href: 'unit-05-natural-wonders-of-viet-nam.html?bai=2#ly-thuyet', kw: 'danh tu dem duoc khong dem duoc many much a few a little must mustnt have to' },
    { chId: 'u05', cat: 'tap-1', title: 'Bài 3 · Communication & Skills: Wonders of Viet Nam', path: '📘 Tập 1 › Unit 5 · Natural Wonders', href: 'unit-05-natural-wonders-of-viet-nam.html?bai=3#ly-thuyet', kw: 'appointments ha long bay mui ne himalayas phu quoc' },

    { chId: 'u06', cat: 'tap-1', title: 'Bài 1 · Vocabulary & Pronunciation (/s/ – /ʃ/)', path: '📘 Tập 1 › Unit 6 · Our Tet Holiday', href: 'unit-06-our-tet-holiday.html?bai=1#ly-thuyet', kw: 'tet holiday decorate lucky money firework relative sugar special chorus' },
    { chId: 'u06', cat: 'tap-1', title: 'Bài 2 · Grammar: Should/Shouldn\'t & Some/Any', path: '📘 Tập 1 › Unit 6 · Our Tet Holiday', href: 'unit-06-our-tet-holiday.html?bai=2#ly-thuyet', kw: 'should shouldnt loi khuyen some any would you like at tet on new years eve' },
    { chId: 'u06', cat: 'tap-1', title: 'Bài 3 · Communication & Skills: New Year Practices & Email', path: '📘 Tập 1 › Unit 6 · Our Tet Holiday', href: 'unit-06-our-tet-holiday.html?bai=3#ly-thuyet', kw: 'new year wishes practices japan spain usa email tet' },

    { chId: 'u07', cat: 'tap-2', title: 'Bài 1 · Vocabulary & Pronunciation (/θ/ – /ð/)', path: '📗 Tập 2 › Unit 7 · Television', href: 'unit-07-television.html?bai=1#ly-thuyet', kw: 'tv programme comedy documentary animated film machine record television' },
    { chId: 'u07', cat: 'tap-2', title: 'Bài 2 · Grammar: Wh-questions & Conjunctions (and, but, so)', path: '📗 Tập 2 › Unit 7 · Television', href: 'unit-07-television.html?bai=2#ly-thuyet', kw: 'wh question words what time how often whose but however so because' },
    { chId: 'u07', cat: 'tap-2', title: 'Bài 3 · Communication & Skills: TV Guide & Habits', path: '📗 Tập 2 › Unit 7 · Television', href: 'unit-07-television.html?bai=3#ly-thuyet', kw: 'tv guide viewing habits favourite programme' },

    { chId: 'u08', cat: 'tap-2', title: 'Bài 1 · Vocabulary & Pronunciation (/e/ – /æ/ & -ed)', path: '📗 Tập 2 › Unit 8 · Sports and Games', href: 'unit-08-sports-and-games.html?bai=1#ly-thuyet', kw: 'sports games play do go equipment racket goggles marathon ed' },
    { chId: 'u08', cat: 'tap-2', title: 'Bài 2 · Grammar: Past Simple & Imperatives', path: '📗 Tập 2 › Unit 8 · Sports and Games', href: 'unit-08-sports-and-games.html?bai=2#ly-thuyet', kw: 'qua khu don was were did v2 v-ed cau menh lenh dont' },
    { chId: 'u08', cat: 'tap-2', title: 'Bài 3 · Communication & Skills: Pelé & Congratulations', path: '📗 Tập 2 › Unit 8 · Sports and Games', href: 'unit-08-sports-and-games.html?bai=3#ly-thuyet', kw: 'congratulations pele football favourite sport' },

    { chId: 'u09', cat: 'tap-2', title: 'Bài 1 · Vocabulary & Pronunciation (/əʊ/ – /aʊ/)', path: '📗 Tập 2 › Unit 9 · Cities of the World', href: 'unit-09-cities-of-the-world.html?bai=1#ly-thuyet', kw: 'cities landmarks palace floating market break great steak canal bazaar' },
    { chId: 'u09', cat: 'tap-2', title: 'Bài 2 · Grammar: Possessive Pronouns & Exclamations', path: '📗 Tập 2 › Unit 9 · Cities of the World', href: 'unit-09-cities-of-the-world.html?bai=2#ly-thuyet', kw: 'mine yours hers ours theirs its what a an exclamations' },
    { chId: 'u09', cat: 'tap-2', title: 'Bài 3 · Communication & Skills: Stockholm Postcard', path: '📗 Tập 2 › Unit 9 · Cities of the World', href: 'unit-09-cities-of-the-world.html?bai=3#ly-thuyet', kw: 'postcard stockholm bangkok holiday reference' },

    { chId: 'u10', cat: 'tap-2', title: 'Bài 1 · Vocabulary & Two-Syllable Word Stress', path: '📗 Tập 2 › Unit 10 · Future Houses', href: 'unit-10-our-houses-in-the-future.html?bai=1#ly-thuyet', kw: 'hi-tech solar energy appliance dishwasher wireless stress alive museum machine' },
    { chId: 'u10', cat: 'tap-2', title: 'Bài 2 · Grammar: Future Simple (will) & Might', path: '📗 Tập 2 › Unit 10 · Future Houses', href: 'unit-10-our-houses-in-the-future.html?bai=2#ly-thuyet', kw: 'tuong lai don will wont might might have yesterday' },
    { chId: 'u10', cat: 'tap-2', title: 'Bài 3 · Communication & Skills: Expressing Surprise & Dream House', path: '📗 Tập 2 › Unit 10 · Future Houses', href: 'unit-10-our-houses-in-the-future.html?bai=3#ly-thuyet', kw: 'expressing surprise island dream house writing' },

    { chId: 'u11', cat: 'tap-2', title: 'Bài 1 · Vocabulary 3Rs & Sentence Rhythm', path: '📗 Tập 2 › Unit 11 · Our Greener World', href: 'unit-11-our-greener-world.html?bai=1#ly-thuyet', kw: 'reduce reuse recycle reusable recycling bin rubbish rhythm' },
    { chId: 'u11', cat: 'tap-2', title: 'Bài 2 · Grammar: Articles (a/an/the/Ø) & First Conditional', path: '📗 Tập 2 › Unit 11 · Our Greener World', href: 'unit-11-our-greener-world.html?bai=2#ly-thuyet', kw: 'mao tu a an the zero article cau dieu kien loai 1 if unless' },
    { chId: 'u11', cat: 'tap-2', title: 'Bài 3 · Communication & Skills: Giving Warnings & Green Club', path: '📗 Tập 2 › Unit 11 · Our Greener World', href: 'unit-11-our-greener-world.html?bai=3#ly-thuyet', kw: 'giving warnings 3rs club firstly secondly writing' },

    { chId: 'u12', cat: 'tap-2', title: 'Bài 1 · Vocabulary Robots & Falling Tone', path: '📗 Tập 2 › Unit 12 · Robots', href: 'unit-12-robots.html?bai=1#ly-thuyet', kw: 'robot dishes washing iron repair guard comb loves falling tone' },
    { chId: 'u12', cat: 'tap-2', title: 'Bài 2 · Grammar: Superlatives & Will Be Able To', path: '📗 Tập 2 › Unit 12 · Robots', href: 'unit-12-robots.html?bai=2#ly-thuyet', kw: 'so sanh nhat the est the most the best worst least could can will be able to' },
    { chId: 'u12', cat: 'tap-2', title: 'Bài 3 · Communication & Skills: Robot Show & Agreeing', path: '📗 Tập 2 › Unit 12 · Robots', href: 'unit-12-robots.html?bai=3#ly-thuyet', kw: 'agreeing disagreeing international robot show dream robot' },

    /* 12 Chuyên đề Nâng cao NSHM (cat: 'nang-cao' -> lập chỉ mục Ctrl+K, Quick Lesson Picker giữ đúng 36 bài Ôn 5p) */
    { cat: 'nang-cao', kindLabel: '🚀 Nâng cao NSHM', trackKey: 'u01-nc', title: 'NSHM Q1 · Unit 1: Word Form -ed/-ing, Động từ tri giác & 6 Công thức Rewrite', path: '🚀 Nâng cao NSHM › 📙 Quyển 1 (Units 1–6)', href: 'unit-01-my-new-school.html#nang-cao', kw: 'nshm q1 unit 1 word form ed ing lich trinh tri giac idioms viet lai cau 9 10 diem' },
    { cat: 'nang-cao', kindLabel: '🚀 Nâng cao NSHM', trackKey: 'u02-nc', title: 'NSHM Q1 · Unit 2: Sở hữu bất quy tắc, houses /ɪz/ & There is/are · borrow/lend', path: '🚀 Nâng cao NSHM › 📙 Quyển 1 (Units 1–6)', href: 'unit-02-my-house.html#nang-cao', kw: 'nshm q1 unit 2 childrens houses cook cooker one storey borrow lend keen on despite' },
    { cat: 'nang-cao', kindLabel: '🚀 Nâng cao NSHM', trackKey: 'u03-nc', title: 'NSHM Q1 · Unit 3: Stative Verbs, OSASCOMP, Âm câm & sensitive/sensible', path: '🚀 Nâng cao NSHM › 📙 Quyển 1 (Units 1–6)', href: 'unit-03-my-friends.html#nang-cao', kw: 'nshm q1 unit 3 stative verbs osascomp am cam sensitive sensible key word transformation' },
    { cat: 'nang-cao', kindLabel: '🚀 Nâng cao NSHM', trackKey: 'u04-nc', title: 'NSHM Q1 · Unit 4: So sánh kép, Ngược nghĩa Quá khứ & Trọng âm 3 âm tiết', path: '🚀 Nâng cao NSHM › 📙 Quyển 1 (Units 1–6)', href: 'unit-04-my-neighbourhood.html#nang-cao', kw: 'nshm q1 unit 4 so sanh kep much a lot would you mind off the beaten track trong am' },
    { cat: 'nang-cao', kindLabel: '🚀 Nâng cao NSHM', trackKey: 'u05-nc', title: 'NSHM Q1 · Unit 5: 6 Danh từ hai mặt C/U, Must vs Have to & 6 Công thức Rewrite', path: '🚀 Nâng cao NSHM › 📙 Quyển 1 (Units 1–6)', href: 'unit-05-natural-wonders-of-viet-nam.html#nang-cao', kw: 'nshm q1 unit 5 danh tu hai mat khong dem duoc must have to mustnt viet lai cau' },
    { cat: 'nang-cao', kindLabel: '🚀 Nâng cao NSHM', trackKey: 'u06-nc', title: 'NSHM Q1 · Unit 6: at Tet vs on New Year\'s Eve, 6 Idioms vàng & 4 Cấu trúc HK1', path: '🚀 Nâng cao NSHM › 📙 Quyển 1 (Units 1–6)', href: 'unit-06-our-tet-holiday.html#nang-cao', kw: 'nshm q1 unit 6 at tet new years eve 6 thanh ngu idioms key word transformation hk1' },

    { cat: 'nang-cao', kindLabel: '🚀 Nâng cao NSHM', trackKey: 'u07-nc', title: 'NSHM Q2 · Unit 7: , but vs ; however,, 5 Họ từ bẫy & 4 Cấu trúc KWT', path: '🚀 Nâng cao NSHM › 📕 Quyển 2 (Units 7–12)', href: 'unit-07-television.html#nang-cao', kw: 'nshm q2 unit 7 but however wh question word form ho tu key word transformation' },
    { cat: 'nang-cao', kindLabel: '🚀 Nâng cao NSHM', trackKey: 'u08-nc', title: 'NSHM Q2 · Unit 8: Past Simple ↔ Hiện tại hoàn thành, equipment & prefer/find it', path: '🚀 Nâng cao NSHM › 📕 Quyển 2 (Units 7–12)', href: 'unit-08-sports-and-games.html#nang-cao', kw: 'nshm q2 unit 8 past simple hien tai hoan thanh ago equipment compete sportsmanship prefer remind' },
    { cat: 'nang-cao', kindLabel: '🚀 Nâng cao NSHM', trackKey: 'u09-nc', title: 'NSHM Q2 · Unit 9: belong to, famous/infamous, not as...as & How far/because of', path: '🚀 Nâng cao NSHM › 📕 Quyển 2 (Units 7–12)', href: 'unit-09-cities-of-the-world.html#nang-cao', kw: 'nshm q2 unit 9 belong to its famous infamous helpful helpless not as as how far because of' },
    { cat: 'nang-cao', kindLabel: '🚀 Nâng cao NSHM', trackKey: 'u10-nc', title: 'NSHM Q2 · Unit 10: might have V3, 5 Họ từ bẫy & Bị động will/should be V3', path: '🚀 Nâng cao NSHM › 📕 Quyển 2 (Units 7–12)', href: 'unit-10-our-houses-in-the-future.html#nang-cao', kw: 'nshm q2 unit 10 might have v3 passive bi dong will should be electric environment kwt' },
    { cat: 'nang-cao', kindLabel: '🚀 Nâng cao NSHM', trackKey: 'u11-nc', title: 'NSHM Q2 · Unit 11: If ↔ Unless, recycling/recyclable, Ø vs The & Phrasal Verbs', path: '🚀 Nâng cao NSHM › 📕 Quyển 2 (Units 7–12)', href: 'unit-11-our-greener-world.html#nang-cao', kw: 'nshm q2 unit 11 if unless recycling recyclable recycled pollute zero article idioms phrasal verbs' },
    { cat: 'nang-cao', kindLabel: '🚀 Nâng cao NSHM', trackKey: 'u12-nc', title: 'NSHM Q2 · Unit 12: will be able to, Superlatives, No + N & The more... the more...', path: '🚀 Nâng cao NSHM › 📕 Quyển 2 (Units 7–12)', href: 'unit-12-robots.html#nang-cao', kw: 'nshm q2 unit 12 will be able to superlatives no n not as much as so sanh kep the more those' }
  ],

  crossLinks: {
    'unit-01-my-new-school.html': { label: '🔗 Đối chiếu Hiện tại đơn vs. Hiện tại tiếp diễn (Unit 3)', href: 'unit-03-my-friends.html#lab' },
    'unit-04-my-neighbourhood.html': { label: '🔗 Nối sang So sánh nhất (Unit 12)', href: 'unit-12-robots.html#lab' },
    'unit-06-our-tet-holiday.html': { label: '🔗 Sang Tập 2 · Unit 7 Television', href: 'unit-07-television.html#ly-thuyet' },
    'unit-12-robots.html': { label: '🏆 Về đích · Đấu trường Tổng ôn 10đ', href: 'tieng-anh-tong-quan-on-thi.html#chien-luoc' }
  },
  autoCollapsePages: [],
  legacyHashMap: {
    'tieng-anh-tong-quan-on-thi.html': { '': '#chien-luoc' },
    'unit-01-my-new-school.html': { '': '#ly-thuyet' },
    'unit-02-my-house.html': { '': '#ly-thuyet' },
    'unit-03-my-friends.html': { '': '#ly-thuyet' },
    'unit-04-my-neighbourhood.html': { '': '#ly-thuyet' },
    'unit-05-natural-wonders-of-viet-nam.html': { '': '#ly-thuyet' },
    'unit-06-our-tet-holiday.html': { '': '#ly-thuyet' },
    'unit-07-television.html': { '': '#ly-thuyet' },
    'unit-08-sports-and-games.html': { '': '#ly-thuyet' },
    'unit-09-cities-of-the-world.html': { '': '#ly-thuyet' },
    'unit-10-our-houses-in-the-future.html': { '': '#ly-thuyet' },
    'unit-11-our-greener-world.html': { '': '#ly-thuyet' },
    'unit-12-robots.html': { '': '#ly-thuyet' }
  }
};
