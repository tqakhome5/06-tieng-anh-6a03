/**
 * assets/data/adv/u07-adv.js — 3 Chiêu Nâng cao NSHM Q2 (9–10đ) · Unit 7: Television
 */
window.TA6_CHAPTER_ADV = window.TA6_CHAPTER_ADV || {};

window.TA6_CHAPTER_ADV.u07 = [
  /* =========================================================================
   * CHIÊU 1: BẪY DẤU CÂU (, but vs ; however,) & CẶP WH- DỄ LẪN
   * ========================================================================= */
  {
    id: 'u07-adv-1',
    badge: 'Chiêu 1 · Bẫy dấu câu & Cặp Wh- dễ nhầm',
    title: 'Soi kính lúp phân biệt , but vs ; however, & 3 cặp Wh- hay mất điểm oan',
    signal: 'Câu nối 2 mệnh đề trái ngược có sẵn dấu phẩy hoặc chấm phẩy quanh chỗ trống (<strong>, ____ S + V</strong> vs <strong>; ____, S + V</strong>), hoặc bài điền từ để hỏi với câu trả lời có giờ cụ thể, sở hữu cách <strong>\'s</strong>, hoặc danh từ đếm được/không đếm được.',
    method: '<strong>① Quy tắc 2 dấu câu khóa chặt but vs however:</strong><br/>' +
      '• <strong>, but S + V</strong>: <em>but</em> là liên từ kết hợp, chỉ có <strong>1 dấu phẩy phía trước</strong> và <strong>KHÔNG có dấu phẩy ngay sau but</strong>.<br/>' +
      '• <strong>; however, S + V</strong> (hoặc <strong>. However, S + V</strong>): <em>however</em> là trạng từ nối, BẮT BUỘC bị <strong>kẹp dấu câu hai phía</strong>.<br/>' +
      '<strong>② 3 Cặp Wh- hay đánh lừa nhất NSHM Unit 7:</strong><br/>' +
      '• <strong>When</strong> (thời gian chung: <em>In the morning / On Monday</em>) ≠ <strong>What time</strong> (mốc giờ cụ thể: <em>At 7:30 PM</em>).<br/>' +
      '• <strong>Who</strong> (hỏi người đứng trực tiếp trước động từ: <em>Who watches football with you?</em>) ≠ <strong>Whose + N</strong> (hỏi sở hữu, có danh từ đi sau: <em>Whose TV is this? — My brother\'s</em>).<br/>' +
      '• <strong>How many + N(s)</strong> (đếm được số nhiều: <em>hours, days</em>) ≠ <strong>How much + N(U)</strong> (không đếm được: <em>time, sugar, money</em>).',
    trap: 'Thấy nghĩa “nhưng / tuy nhiên” trong câu <em>I want to watch TV, ____ I have to finish my homework</em> liền chọn <em>however</em> — sai ngay vì phía sau chỗ trống không có dấu phẩy! Hoặc thấy câu trả lời <em>My brother\'s</em> (có người) liền chọn <em>Who</em> thay vì <strong>Whose</strong>.',
    example: {
      problem: 'Xử lý 3 câu bẫy đề NSHM Q2 Unit 7: (1) I like watching cartoons, ____ my sister prefers game shows. (but / however) · (2) ____ TV is this? — It\'s my brother\'s. (Who / Whose) · (3) ____ does the weather forecast start? — At 7:30 PM. (When / What time)',
      hint: 'Đếm dấu phẩy ở câu (1); kiểm tra danh từ TV ngay sau chỗ trống ở câu (2); soi mốc giờ 7:30 PM ở câu (3).',
      steps: [
        '<strong>Bước 1 (Câu 1):</strong> Chỉ có 1 dấu phẩy trước chỗ trống, không có phẩy sau → chọn <strong>but</strong> (loại <em>however</em>).',
        '<strong>Bước 2 (Câu 2):</strong> Sau chỗ trống có danh từ <em>TV</em> và câu trả lời mang sở hữu cách <em>my brother\'s</em> → chọn <strong>Whose</strong>.',
        '<strong>Bước 3 (Câu 3):</strong> Câu trả lời là giờ chính xác <em>At 7:30 PM</em> → chọn <strong>What time</strong>.'
      ]
    },
    practice: {
      q: 'Chọn cặp đáp án ĐÚNG nhất: “The documentary was quite long; ______, it taught us a lot. By the way, ______ remote control is this on the sofa?”',
      opts: ['A. but / who', 'B. however / whose', 'C. but / whose', 'D. however / who'],
      ans: 1,
      exp: 'Chỗ trống 1 kẹp giữa dấu chấm phẩy <strong>;</strong> và dấu phẩy <strong>,</strong> → bắt buộc dùng <strong>however</strong>; chỗ trống 2 đứng trước danh từ <em>remote control</em> để hỏi chủ sở hữu → dùng <strong>whose</strong>.'
    }
  },

  /* =========================================================================
   * CHIÊU 2: WORD FORMATION BẪY CHÍNH TẢ KINH ĐIỂN UNIT 7
   * ========================================================================= */
  {
    id: 'u07-adv-2',
    badge: 'Chiêu 2 · Word Formation bẫy chính tả NSHM',
    title: '5 Họ từ vàng Unit 7 chuyên gài bẫy mất chữ cái & nhầm nghĩa hậu tố',
    signal: 'Bài chia dạng đúng của từ trong ngoặc (Word Formation) hoặc điền loại từ vào đoạn văn chứa các gốc quen thuộc: <strong>REPEAT</strong>, <strong>EDUCATE</strong>, <strong>ATTRACT</strong>, <strong>DEPEND</strong>, <strong>INTELLIGENT</strong>.',
    method: 'Thuộc 5 quy tắc chính tả “chống rơi điểm” từ bảng Word Formation NSHM Q2 (tr. 4–6):<br/>' +
      '1. <strong>repeat (v)</strong> → <strong>repetition</strong> (n: sự lặp lại) · <strong>repetitive</strong> (adj: lặp đi lặp lại) — <strong>BỎ chữ a</strong> (tuyệt đối KHÔNG viết <em>repeatition / repeatitive</em>!), còn <em>repeated / repeatedly</em> vẫn giữ <em>ea</em>.<br/>' +
      '2. <strong>educate (v)</strong> → <strong>educational</strong> (adj: mang tính giáo dục) · <strong>education</strong> (n) · <strong>educator</strong> (n: nhà giáo dục) · <strong>educationally</strong> (adv).<br/>' +
      '3. <strong>attract (v)</strong> → <strong>attraction</strong> (n) · <strong>attractive</strong> (adj: hấp dẫn) · <strong>unattractive</strong> (adj: kém hấp dẫn) · <strong>attractiveness</strong> (n).<br/>' +
      '4. <strong>depend (v)</strong> → <strong>dependent</strong> (adj: phụ thuộc) · <strong>independent</strong> (adj: độc lập — chú ý 2 chữ <em>e</em> ở <em>-dent</em>!) · <strong>dependable</strong> (adj: đáng tin cậy).<br/>' +
      '5. <strong>intelligent (adj)</strong> → <strong>intelligence</strong> (n: trí thông minh) · <strong>intelligently</strong> (adv) ≠ <strong>intelligible</strong> (adj: dễ hiểu, rõ ràng — nghĩa khác hẳn <em>intelligent</em>!).',
    trap: 'Viết nhầm <em>repeatition</em> (thừa chữ a), <em>independant</em> (nhầm chữ a thay vì e ở tính từ <strong>independent</strong>), hoặc tưởng <em>intelligible</em> là “thông minh” trong khi nó có nghĩa là “dễ hiểu”!',
    example: {
      problem: 'Chia đúng dạng từ trong ngoặc: (1) Watching the same TV ad ten times becomes very ______. (REPEAT) · (2) VTV7 broadcasts many ______ programmes for students. (EDUCATE) · (3) Dolphins are famous for their high ______. (INTELLIGENT)',
      hint: 'Xác định loại từ cần điền ở từng câu: (1) sau becomes very là tính từ; (2) trước danh từ programmes là tính từ; (3) sau tính từ high là danh từ.',
      steps: [
        '<strong>Bước 1 (Câu 1):</strong> Tính từ mang nghĩa “lặp đi lặp lại nhàm chán” của <em>repeat</em> (nhớ bỏ chữ a!) → <strong>repetitive</strong>.',
        '<strong>Bước 2 (Câu 2):</strong> Tính từ đứng trước <em>programmes</em> mang nghĩa “mang tính giáo dục” → <strong>educational</strong>.',
        '<strong>Bước 3 (Câu 3):</strong> Danh từ đứng sau <em>their high</em> mang nghĩa “trí thông minh” → <strong>intelligence</strong>.'
      ]
    },
    practice: {
      q: 'Chọn câu viết ĐÚNG chính tả & đúng loại từ ở cả 2 chỗ trống: “Children can become more ______ through ______ TV shows, without boring ______.”',
      opts: [
        'A. independant / education / repeatition',
        'B. independent / educational / repetition',
        'C. dependent / educator / repetitive',
        'D. independent / educationally / repeatition'
      ],
      ans: 1,
      exp: '<strong>independent</strong> (tính từ: độc lập, đuôi <em>-ent</em>), <strong>educational</strong> (tính từ trước <em>TV shows</em>), và <strong>repetition</strong> (danh từ sau <em>boring</em> — bỏ chữ <em>a</em>!).'
    }
  },

  /* =========================================================================
   * CHIÊU 3: CẤU TRÚC NÂNG CAO B1 TRONG ĐỀ NSHM UNIT 7
   * ========================================================================= */
  {
    id: 'u07-adv-3',
    badge: 'Chiêu 3 · Cấu trúc vượt cấp B1 (Practice Test Q40–Q50)',
    title: 'Làm chủ 4 cấu trúc ăn trọn điểm Key Word Transformation NSHM Unit 7',
    signal: 'Đề dựng câu hoặc viết lại câu 3–5 từ xuất hiện <strong>used / drive</strong>, từ khóa <strong>MAY</strong> đi với câu gốc quá khứ (<em>forgot</em>), động từ <strong>prefer</strong>, hoặc từ khóa <strong>PICKED</strong> (<em>felt better</em>).',
    method: '<strong>① be used to + V-ing / N</strong> (quen với việc gì ở hiện tại) ≠ <strong>used to + V-inf</strong> (đã từng làm gì ở quá khứ):<br/>' +
      '<em>I\'m not <strong>used to driving</strong> in the rain, so I am nervous.</em> (Không quen lái xe dưới mưa — Practice Test Q40).<br/>' +
      '<strong>② may have + V3/ed (Phỏng đoán việc ĐÃ xảy ra trong quá khứ):</strong><br/>' +
      'Khi câu gốc có <em>It is possible that S + V2/ed (quá khứ)</em> → bắt buộc viết <strong>S + may have + V3/ed</strong> (Practice Test Q49: <em>They <strong>may have forgotten</strong> about the meeting</em> — CẤM viết <em>may forget</em>!).<br/>' +
      '<strong>③ prefer V-ing to V-ing</strong> (thích làm gì hơn làm gì — giới từ <strong>to</strong>, cấm dùng <em>than</em>): <em>Many children prefer watching TV <strong>to</strong> playing outside.</em><br/>' +
      '<strong>④ Cụm động từ đắt giá pick oneself up</strong> (= lấy lại tinh thần, cảm thấy khá hơn — Practice Test Q48): <em>After a short break, she <strong>picked herself up</strong>.</em>',
    trap: 'Nhìn thấy <em>used to</em> lập tức cộng V nguyên thể dù phía trước có động từ <em>be (am/is/are)</em>; hoặc thấy <em>It is possible that they forgot</em> lại viết <em>They may forget</em> (mất sạch ý quá khứ)!',
    example: {
      problem: 'Viết lại câu 3–5 từ dùng từ gợi ý (Practice Test NSHM Q2): (1) It is possible that they forgot about the meeting. (<strong>MAY</strong>) · (2) After a short break, she felt better. (<strong>PICKED</strong>) · (3) Dựng câu: I / not / used / drive / rain / so / I / nervous.',
      hint: 'Câu (1) nhìn động từ quá khứ forgot để dùng may have + V3; câu (2) dùng đại từ phản thân herself; câu (3) kiểm tra cấu trúc be used to + V-ing.',
      steps: [
        '<strong>Bước 1 (Câu 1 — MAY):</strong> Câu gốc ở quá khứ (<em>forgot</em>) → phỏng đoán quá khứ <em>may have + V3</em> → <em>They <strong>may have forgotten</strong> about the meeting.</em> (3 từ)',
        '<strong>Bước 2 (Câu 2 — PICKED):</strong> Chủ ngữ <em>She</em>, thì quá khứ <em>felt</em> → <em>She <strong>picked herself up</strong> after a short break.</em> (3 từ)',
        '<strong>Bước 3 (Câu 3):</strong> Ý “không quen lái xe dưới mưa nên lo lắng” → <strong>I\'m not used to driving in the rain, so I am nervous.</strong>'
      ]
    },
    practice: {
      q: 'Viết lại câu giữ nguyên nghĩa (3–5 từ) với từ khóa <strong>MAY</strong>: “It is possible that Phong missed his favourite cartoon last night.” → Phong ______ his favourite cartoon last night.',
      opts: [
        'A. may miss',
        'B. may have missed',
        'C. is used to missing',
        'D. may be missing'
      ],
      ans: 1,
      exp: 'Hành động đã xảy ra tối qua (<em>missed ... last night</em>) nên phỏng đoán có thể đã xảy ra bắt buộc dùng <strong>may have + V3/ed → may have missed</strong> (3 từ).'
    }
  }
];
