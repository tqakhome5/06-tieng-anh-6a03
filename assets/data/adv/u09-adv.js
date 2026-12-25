/**
 * assets/data/adv/u09-adv.js — 3 Chiêu Nâng cao NSHM Q2 (9–10đ) · Unit 9: Cities of the World
 */
window.TA6_CHAPTER_ADV = window.TA6_CHAPTER_ADV || {};

window.TA6_CHAPTER_ADV.u09 = [
  /* =========================================================================
   * CHIÊU 1: BIẾN ĐỔI SỞ HỮU 4 CHIỀU & SỞ HỮU KÉP (DOUBLE POSSESSIVE)
   * ========================================================================= */
  {
    id: 'u09-adv-1',
    badge: 'Chiêu 1 · Biến đổi Sở hữu 4 chiều (NSHM Q2)',
    title: 'Xoay nhuyễn 4 dạng Sở hữu & Né bẫy belong to + Tân ngữ / its vs it\'s',
    signal: 'Bài viết lại câu có từ gợi ý in hoa là <strong>MINE / YOURS / HIS / HERS / OURS / THEIRS</strong>, <strong>TO</strong> (<em>belong to</em>), hoặc <strong>OWNS</strong> (<em>own</em>).',
    method: 'Bốn cấu trúc sau <strong>tương đương 100% về nghĩa</strong> — chỉ cần đổi đúng loại đại từ:<br/>' +
      '1. <strong>Tính từ SH + N:</strong> <em>This is <strong>her camera</strong>.</em><br/>' +
      '2. <strong>Đại từ SH đứng 1 mình:</strong> <em>This camera is <strong>hers</strong>.</em> (Đảo danh từ lên làm chủ ngữ!)<br/>' +
      '3. <strong>Động từ belong to / own:</strong> <em>This camera <strong>belongs to her</strong>.</em> (= <em>She <strong>owns</strong> this camera.</em>)<br/>' +
      '4. <strong>Sở hữu kép (Double Possessive):</strong> <em>a/the + N + of + Đại từ SH</em> → <em>She took <strong>a camera of hers</strong> to Dubai.</em> · <em><strong>The hotel of hers</strong> in Tokyo is very expensive.</em> (dùng khi bắt buộc giữ lại danh từ trong câu mới).',
    trap: 'Cực dễ mất điểm ở 2 chỗ: (1) Viết <em>belongs to hers / belong to mine</em> — SAI vì sau giới từ <strong>to</strong> BẮT BUỘC là <strong>Đại từ tân ngữ (me / you / him / her / us / them)</strong>; (2) Viết <em>Hers city</em> (để Đại từ SH đứng trước danh từ) hoặc nhầm <strong>its</strong> với <strong>it\'s</strong>!',
    example: {
      problem: 'Viết lại 3 câu giữ nguyên nghĩa (Đề NSHM Q2 Unit 9): (1) This is her maths notebook. (<strong>TO</strong>) · (2) This beautiful two-storey house is his. (<strong>OWNS</strong>) · (3) She took her camera to Dubai. (<strong>HERS</strong>)',
      hint: 'Câu (1) nhớ belong to + tân ngữ; câu (2) đổi chủ ngữ sang He; câu (3) dùng sở hữu kép a + N + of + hers.',
      steps: [
        '<strong>Bước 1 (Câu 1 — TO):</strong> Chủ ngữ <em>This maths notebook</em> (số ít) → chia <strong>belongs to</strong> + tân ngữ <strong>her</strong> → <strong>This maths notebook belongs to her.</strong>',
        '<strong>Bước 2 (Câu 2 — OWNS):</strong> <em>is his</em> = anh ấy sở hữu → đổi <em>He</em> làm chủ ngữ + <strong>owns</strong> → <strong>He owns this beautiful two-storey house.</strong>',
        '<strong>Bước 3 (Câu 3 — HERS):</strong> Muốn giữ danh từ <em>camera</em> mà vẫn dùng <em>hers</em> → áp dụng Sở hữu kép → <strong>She took a camera of hers to Dubai.</strong>'
      ]
    },
    practice: {
      q: 'Chọn câu viết lại ĐÚNG ngữ pháp từ câu gốc: “Does this guidebook of Paris belong to her?”',
      opts: [
        'A. Is this guidebook of Paris her?',
        'B. Does this guidebook of Paris belong to hers?',
        'C. Is this guidebook of Paris hers?',
        'D. Is hers guidebook of Paris this?'
      ],
      ans: 2,
      exp: 'Đổi <em>belong to her</em> sang động từ <em>be</em> + Đại từ sở hữu đứng cuối câu → <strong>Is this guidebook of Paris hers?</strong> (Câu B sai vì sau <em>belong to</em> không dùng <em>hers</em>).'
    }
  },

  /* =========================================================================
   * CHIÊU 2: WORD FORMATION, TIỀN TỐ TRÁI NGHĨA & TÍNH TỪ -ING / -ED
   * ========================================================================= */
  {
    id: 'u09-adv-2',
    badge: 'Chiêu 2 · Word Formation & Tiền tố trái nghĩa',
    title: 'Phân biệt famous/infamous, perfect/imperfect, helpful/helpless & -ing vs -ed',
    signal: 'Bài chia dạng từ trong ngoặc (Word Formation) hoặc Cloze Test xoay quanh 6 gốc từ tủ NSHM Unit 9: <strong>famous, help, friend, excite, weather, perfect</strong>.',
    method: '<strong>① 4 Cặp trái nghĩa hay đánh lừa nhất:</strong><br/>' +
      '• <strong>famous</strong> (nổi tiếng tốt) ↔ <strong>infamous</strong> /ˈɪnfəməs/ (khét tiếng xấu — CẤM viết <em>unfamous</em>!). Danh từ: <em>fame</em>.<br/>' +
      '• <strong>perfect</strong> (hoàn hảo) ↔ <strong>imperfect</strong> (tiền tố <strong>im-</strong> trước chữ <em>p</em>!). Danh từ: <em>perfection / perfectionist</em>.<br/>' +
      '• <strong>helpful</strong> (hữu ích, hay giúp đỡ) ↔ <strong>helpless</strong> (bất lực) · Danh từ: <em>helpfulness / helper</em>.<br/>' +
      '• <strong>friendly</strong> (thân thiện — chú ý là TÍNH TỪ!) ↔ <strong>unfriendly</strong> · Động từ: <strong>befriend</strong> (làm bạn với) · Danh từ: <em>friendship / friendliness</em>.<br/>' +
      '<strong>② Quy tắc -ing vs -ed:</strong> Miêu tả <strong>tính chất của thành phố / chuyến đi / trải nghiệm</strong> dùng <strong>-ing</strong> (<em>an exciting city, It\'s interesting to learn...</em>); miêu tả <strong>cảm xúc của người</strong> dùng <strong>-ed</strong> (<em>I feel excited / interested</em>).',
    trap: 'Đề cho <em>“It was the most (excite) ______ trip of my life”</em> hoặc <em>“It\'s very (interest) ______ to learn about their lives”</em> rất nhiều bạn chọn nhầm <em>excited / interested</em> vì thấy có <em>my life / their lives</em>!',
    example: {
      problem: 'Chia đúng dạng từ (Đề NSHM Q2 Unit 9): (1) It was the most ______ (excite) trip of my life! (2) Even an ______ (perfect) journey can teach us great lessons. (3) Visitors love the ______ (friendly) of local people in Ha Noi.',
      hint: 'Câu (1) bổ nghĩa cho trip (vật/trải nghiệm); câu (2) cần trái nghĩa bắt đầu bằng p → im-; câu (3) đứng sau “the ... of” cần danh từ!',
      steps: [
        '<strong>Bước 1 (Câu 1):</strong> Bổ nghĩa cho danh từ chỉ trải nghiệm <em>trip</em> → dùng tính từ đuôi <strong>-ing</strong> → <strong>exciting</strong>.',
        '<strong>Bước 2 (Câu 2):</strong> Trái nghĩa của <em>perfect</em> (bắt đầu bằng âm <em>p</em>) thêm tiền tố <strong>im-</strong> → <strong>imperfect</strong> (khớp mạo từ <em>an</em> đứng trước!).',
        '<strong>Bước 3 (Câu 3):</strong> Sau mạo từ <em>the</em> và trước <em>of</em> cần danh từ chỉ “sự thân thiện” → <strong>friendliness</strong>.'
      ]
    },
    practice: {
      q: 'Chọn đáp án đúng hoàn thành câu: “Venice is an ______ city, and tourists always admire the ______ of the local guides.”',
      opts: [
        'A. excited / helpful',
        'B. exciting / helpfulness',
        'C. exciting / helpless',
        'D. excited / helpfully'
      ],
      ans: 1,
      exp: 'Tả tính chất thành phố dùng <strong>exciting</strong>; sau <em>the</em> và trước <em>of</em> cần danh từ chỉ tính hay giúp đỡ → <strong>helpfulness</strong>.'
    }
  },

  /* =========================================================================
   * CHIÊU 3: BIẾN ĐỔI CÂU MỞ RỘNG, IDIOM & ĐỌC HIỂU NOTICE / REFERENCE
   * ========================================================================= */
  {
    id: 'u09-adv-3',
    badge: 'Chiêu 3 · Biến đổi câu B1 & Kỹ năng Notice NSHM',
    title: 'Trọn bộ công thức not as...as, How far, because of, the USA & Biển báo',
    signal: 'Bài Rewrite có từ gợi ý <strong>THEIRS / YOURS / SO / FAR / ITS</strong>, bài Sentence Building có <strong>USA / used to</strong>, bài đọc gặp thành ngữ <strong>cost an arm and a leg</strong> hoặc biển báo mua sắm.',
    method: '<strong>① 3 Công thức biến đổi câu ăn điểm 10:</strong><br/>' +
      '• <strong>So sánh hơn ↔ So sánh không bằng:</strong> <em>Their city is more modern than our city</em> ↔ <em>Our city is <strong>not as/so modern as theirs</strong>.</em><br/>' +
      '• <strong>Hỏi khoảng cách:</strong> <em>What is the distance between A and B?</em> ↔ <em><strong>How far is it from A to B?</strong></em><br/>' +
      '• <strong>Nguyên nhân:</strong> <em>The city is famous <strong>because of its beautiful beaches</strong></em> ↔ <em><strong>Its beautiful beaches make the city famous</strong>.</em> (Nhớ: <em>because + S + V</em> ≠ <em>because of + cụm danh từ</em>).<br/>' +
      '<strong>② Bẫy ngữ pháp &amp; Idiom mở rộng:</strong> <strong>used to + V-inf</strong> (đã từng) ≠ <em>be used to + V-ing</em> (quen với); bắt buộc có <strong>the</strong> trước <em>USA</em> (<strong>in the USA</strong>); <strong>cut down on</strong> = cắt giảm; <strong>cost an arm and a leg</strong> = <em>cost a lot of money</em> (đắt cắt cổ).<br/>' +
      '<strong>③ Giải mã Biển báo (Notice):</strong> <em>SALE 50% OFF</em> = discounted by 50 percent · <em>CASH ONLY</em> = pay with cash only · <em>NO RETURNS</em> = cannot return items after purchase · <em>QUEUE HERE</em> = stand in line here.',
    trap: 'Dịch thẳng <em>What is the distance...?</em> sang <em>How far between A and B?</em> (sai — phải có <strong>is it from A to B</strong>!); hoặc quên mạo từ <strong>the</strong> trong <strong>in the USA</strong>!',
    example: {
      problem: 'Viết lại 3 câu chuẩn đề NSHM Q2 Unit 9: (1) Their city is more modern than our city. (<strong>THEIRS</strong>) · (2) What is the distance between the art gallery and the bus stop? (<strong>FAR</strong>) · (3) The city is famous because of its beautiful beaches. (<strong>ITS</strong>)',
      hint: 'Câu (1) đổi sang not as...as + đại từ sở hữu; câu (2) dùng khung How far is it from... to...; câu (3) đưa cụm danh từ sau because of lên làm chủ ngữ + make.',
      steps: [
        '<strong>Bước 1 (Câu 1 — THEIRS):</strong> Đảo <em>Our city</em> lên đầu + <em>not as modern as</em> + thay <em>their city</em> bằng <strong>theirs</strong> → <strong>Our city is not as modern as theirs.</strong>',
        '<strong>Bước 2 (Câu 2 — FAR):</strong> Thay <em>What is the distance between A and B?</em> bằng <em>How far is it from A to B?</em> → <strong>How far is it from the art gallery to the bus stop?</strong>',
        '<strong>Bước 3 (Câu 3 — ITS):</strong> Đưa <em>Its beautiful beaches</em> làm chủ ngữ số nhiều → <strong>Its beautiful beaches make the city famous.</strong>'
      ]
    },
    practice: {
      q: 'Chọn câu viết ĐÚNG nhất: (1) “What is the distance between your hotel and the square?” và (2) Thành ngữ “cost an arm and a leg” có nghĩa là gì?',
      opts: [
        'A. How far between your hotel and the square? / cost very little',
        'B. How far is it from your hotel to the square? / cost a lot of money',
        'C. How far does it from your hotel to the square? / buy one get one free',
        'D. How far is your hotel between the square? / pay with cash only'
      ],
      ans: 1,
      exp: 'Mẫu hỏi khoảng cách chuẩn là <strong>How far is it from A to B?</strong>, và thành ngữ <strong>cost an arm and a leg</strong> nghĩa là <em>đắt cắt cổ (= cost a lot of money)</em>.'
    }
  }
];
