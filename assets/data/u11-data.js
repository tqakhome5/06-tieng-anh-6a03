/**
 * assets/data/u11-data.js — Dữ liệu 3 mục Ôn nhanh 5 phút (5 Mảnh chuẩn v4.3)
 * Unit 11: Our Greener World (SGK Global Success Tập 2, trang 48–57 + NSHM Q2)
 */
window.TA6_UNIT_LESSONS = window.TA6_UNIT_LESSONS || {};

window.TA6_UNIT_LESSONS.u11 = [
  /* =========================================================================
   * BÀI 1: VOCABULARY (3Rs) & PRONUNCIATION (RHYTHM IN SENTENCES)
   * ========================================================================= */
  {
    num: 'Bài 1',
    name: 'Vocabulary & Pronunciation: Sống xanh 3Rs & Nhịp điệu câu',
    pages: 'tr. 48–51',
    core: 'Nắm trọn bộ 3Rs (<strong>reduce, reuse, recycle</strong>), đồ vật có thể giảm–dùng lại–tái chế, cách nhấn từ mang nghĩa chính tạo <strong>nhịp điệu câu</strong> và tránh bẫy phát âm/trọng âm NSHM (<em>plastic /æ/, con\'tainer, \'survey</em>).',
    example: '<button type="button" data-en-tts="If you cycle, it will help the Earth." class="en-tts-chip">🔊 If you cycle, it\'ll help the Earth.</button>',
    hook: 'Bộ 3Rs không hề giống nhau: <strong>Reduce</strong> là cắt giảm ngay từ đầu (dùng ít đi), <strong>Reuse</strong> là dùng lại đồ cũ làm việc mới, còn <strong>Recycle</strong> là đưa vào nhà máy tạo ra sản phẩm mới! Đọc câu tiếng Anh cũng có “nhịp trống”: nhấn to từ mang nghĩa chính, lướt nhẹ từ nối!',
    whenUsed: 'Gặp bài nối nghĩa 3Rs, phân loại vật liệu (<em>plastic bag, bottle, glass, paper, noise, water</em>), đánh nhịp trọng âm câu, bài tìm từ khác âm <strong>a / e</strong> và trọng âm 2–3 âm tiết.',
    visualSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 194" role="img" aria-label="Sơ đồ 3Rs Reduce Reuse Recycle và nhịp điệu câu Unit 11" class="w-full h-auto">' +
      '<rect x="6" y="6" width="348" height="182" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
      '<rect x="16" y="16" width="104" height="106" rx="11" fill="var(--surface-soft)" stroke="var(--page-accent)" stroke-width="1.8"/>' +
      '<text x="68" y="38" text-anchor="middle" font-size="14.5" font-weight="800" fill="var(--page-accent)">REDUCE</text>' +
      '<text x="68" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Dùng ít đi</text>' +
      '<text x="68" y="76" text-anchor="middle" font-size="11.5" fill="var(--muted)">plastic bags</text>' +
      '<text x="68" y="93" text-anchor="middle" font-size="11.5" fill="var(--muted)">water · noise</text>' +
      '<text x="68" y="110" text-anchor="middle" font-size="11.5" fill="var(--muted)">rubbish</text>' +
      '<rect x="128" y="16" width="104" height="106" rx="11" fill="var(--surface-soft)" stroke="var(--ok)" stroke-width="1.8"/>' +
      '<text x="180" y="38" text-anchor="middle" font-size="14.5" font-weight="800" fill="var(--ok)">REUSE</text>' +
      '<text x="180" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Dùng lại ngay</text>' +
      '<text x="180" y="76" text-anchor="middle" font-size="11.5" fill="var(--muted)">plastic bottles</text>' +
      '<text x="180" y="93" text-anchor="middle" font-size="11.5" fill="var(--muted)">glass · clothes</text>' +
      '<text x="180" y="110" text-anchor="middle" font-size="11.5" fill="var(--muted)">paper · bags</text>' +
      '<rect x="240" y="16" width="104" height="106" rx="11" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="1.8"/>' +
      '<text x="292" y="38" text-anchor="middle" font-size="14.5" font-weight="800" fill="var(--active-beacon)">RECYCLE</text>' +
      '<text x="292" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Tái chế thành mới</text>' +
      '<text x="292" y="76" text-anchor="middle" font-size="11.5" fill="var(--muted)">paper · glass</text>' +
      '<text x="292" y="93" text-anchor="middle" font-size="11.5" fill="var(--muted)">plastic bottles</text>' +
      '<text x="292" y="110" text-anchor="middle" font-size="11.5" fill="var(--muted)">cans · rubbish</text>' +
      '<rect x="16" y="132" width="328" height="46" rx="10" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.2"/>' +
      '<text x="180" y="151" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">NHỊP ĐIỆU CÂU (RHYTHM): Nhấn TỪ NỘI DUNG · Lướt từ chức năng</text>' +
      '<text x="180" y="170" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">If you CY-cle, it\'ll HELP the EARTH.  (da da DUM da, da DUM da DUM)</text>' +
      '</svg>',
    points: [
      {
        label: 'Từ vựng cốt lõi 3Rs & Sống xanh (IPA & Nghe chuẩn)',
        body: '<button type="button" data-en-tts="reduce" class="en-tts-chip">🔊 reduce</button> /rɪˈdjuːs/ (cắt giảm) · ' +
          '<button type="button" data-en-tts="reuse" class="en-tts-chip">🔊 reuse</button> /ˌriːˈjuːz/ (tái sử dụng) · ' +
          '<button type="button" data-en-tts="recycle" class="en-tts-chip">🔊 recycle</button> /ˌriːˈsaɪkl/ (tái chế) · ' +
          '<button type="button" data-en-tts="reusable shopping bag" class="en-tts-chip">🔊 reusable bag</button> /ˌriːˈjuːzəbl/ (túi dùng lại) · ' +
          '<button type="button" data-en-tts="recycling bin" class="en-tts-chip">🔊 recycling bin</button> (thùng tái chế) · ' +
          '<button type="button" data-en-tts="rubbish" class="en-tts-chip">🔊 rubbish</button> /ˈrʌbɪʃ/ (rác thải) · ' +
          '<button type="button" data-en-tts="charity" class="en-tts-chip">🔊 charity</button> /ˈtʃærəti/ (từ thiện) · ' +
          '<button type="button" data-en-tts="exchange" class="en-tts-chip">🔊 exchange</button> /ɪksˈtʃeɪndʒ/ (trao đổi) · ' +
          '<button type="button" data-en-tts="wrap" class="en-tts-chip">🔊 wrap</button> /ræp/ (gói, bọc) · ' +
          '<button type="button" data-en-tts="container" class="en-tts-chip">🔊 container</button> /kənˈteɪnər/ (đồ đựng).'
      },
      {
        label: 'Phân loại 8 vật liệu vào 3 nhóm 3Rs (SGK tr. 50)',
        body: '• <strong>Reduce (use less of something):</strong> <em>rubbish, plastic bag, noise, water, electricity, gas</em>.<br/>' +
          '• <strong>Reuse (use something again):</strong> <em>plastic bottle, glass, paper, clothes, plastic bag, envelope</em>.<br/>' +
          '• <strong>Recycle (create new products from used materials):</strong> <em>rubbish, plastic bottle, glass, plastic bag, paper, cans</em>.<br/>' +
          '• <strong>Cụm hành động vàng:</strong> <em>go green</em> (sống xanh), <em>pick up rubbish</em> (nhặt rác), <em>plant trees</em> (trồng cây), <em>wrap food in banana leaves</em> (gói đồ ăn bằng lá chuối).'
      },
      {
        label: 'Nhịp điệu câu — Rhythm in sentences (SGK tr. 51)',
        body: '<strong>Nguyên lý:</strong> Trong một câu, âm tiết <strong>được nhấn</strong> (từ mang nghĩa chính: Danh từ, Động từ chính, Tính từ, Trạng từ, Từ để hỏi) kết hợp với âm tiết <strong>không nhấn</strong> (mạo từ, giới từ, trợ động từ) tạo nên nhịp điệu tự nhiên.<br/>' +
          '• <button type="button" data-en-tts="Water is good for your body." class="en-tts-chip">🔊 WAter is GOOD for your BOdy.</button><br/>' +
          '• <button type="button" data-en-tts="The students are planting trees in the garden." class="en-tts-chip">🔊 The STUdents are PLANting TREES in the GARden.</button><br/>' +
          '• <button type="button" data-en-tts="Is it better to use paper bags?" class="en-tts-chip">🔊 Is it BEtter to USE PAper BAGS?</button>'
      },
      {
        label: 'Bẫy Phát âm & Trọng âm hay ra thi (NSHM Q2)',
        body: '• <strong>Phát âm chữ a:</strong> <strong>pl<u>a</u>stic</strong> /ˈplæstɪk/ (/æ/) khác <em>gr<u>a</u>ss, pl<u>a</u>nt, cl<u>a</u>ssmate</em> (/ɑː/ theo BrE); <strong>st<u>a</u>rt, sm<u>a</u>rt</strong> (/ɑː/) khác <em>st<u>a</u>nd, l<u>a</u>nd, ch<u>a</u>nnel, th<u>a</u>nks</em> (/æ/).<br/>' +
          '• <strong>Phát âm chữ e &amp; o:</strong> <strong>r<u>e</u>cord</strong> (n) /ˈrekɔːd/ (/e/) khác <em>r<u>e</u>new, r<u>e</u>place, r<u>e</u>use</em> (/ɪ/); <strong>p<u>o</u>pular</strong> (/ɒ/) khác <em>vide<u>o</u>, radi<u>o</u>, studi<u>o</u></em> (/əʊ/).<br/>' +
          '• <strong>Trọng âm 2–3 âm tiết:</strong> nhấn âm 2 ở <strong>con\'tainer, re\'use, re\'cycle, re\'duce, pol\'lute, pro\'tect, or\'ganic</strong>; nhấn âm 1 ở <strong>\'charity, \'president, \'survey (n), \'plastic, \'rubbish, \'natural, \'habitat</strong>.'
      }
    ],
    workedExamples: [
      {
        type: 'Dạng 1 · Phân biệt 3Rs & nối đúng định nghĩa (SGK tr. 50)',
        problem: 'Điền đúng từ (<strong>reduce / reuse / recycle</strong>): (1) Use less water and electricity → ______. (2) Use an old glass jar to hold pencils → ______. (3) Turn used paper into new notebooks at a factory → ______.',
        hint: 'Hỏi nhanh 3 câu: Dùng ít đi? Dùng lại đồ cũ trực tiếp? Hay chế biến thành sản phẩm mới?',
        steps: [
          '<strong>Bước 1 (Câu 1):</strong> Dùng ít đi (<em>use less</em>) → <strong>reduce</strong>.',
          '<strong>Bước 2 (Câu 2):</strong> Dùng lại trực tiếp đồ cũ (<em>use again</em>) → <strong>reuse</strong>.',
          '<strong>Bước 3 (Câu 3):</strong> Chế biến vật liệu cũ thành đồ mới (<em>create new products</em>) → <strong>recycle</strong>.'
        ]
      },
      {
        type: 'Dạng 2 · Chọn từ khác âm & khác trọng âm (NSHM Q2)',
        problem: 'Chọn từ khác loại: (a) A. gr<u>a</u>ss · B. pl<u>a</u>nt · C. pl<u>a</u>stic · D. cl<u>a</u>ssmate — (b) Trọng âm: A. reuse · B. recycle · C. survey · D. reduce',
        hint: 'Đọc rõ âm /æ/ ngắn bẹt so với âm /ɑː/ dài; với trọng âm, tìm danh từ 2 âm tiết duy nhất trong nhóm động từ tiền tố re-.',
        steps: [
          '<strong>Bước 1 (Câu a):</strong> <em>grass, plant, classmate</em> đọc âm dài <strong>/ɑː/</strong>; riêng <strong>plastic</strong> /ˈplæstɪk/ đọc <strong>/æ/</strong> → Chọn <strong>C. plastic</strong>.',
          '<strong>Bước 2 (Câu b):</strong> Ba động từ <em>re\'use, re\'cycle, re\'duce</em> nhấn âm 2; riêng danh từ <strong>\'survey</strong> /ˈsɜːveɪ/ nhấn <strong>âm 1</strong> → Chọn <strong>C. survey</strong>.'
        ]
      },
      {
        type: 'Dạng 3 · Điền đúng dạng từ sống xanh (NSHM Ex 3)',
        problem: 'Hoàn thành câu: (1) Why don\'t we switch to ______ coffee cups? (reuse) · (2) We can reduce garbage by ______ and ______ bottles and cans. (reuse / recycle)',
        hint: 'Câu (1) cần tính từ đứng trước cụm danh từ coffee cups; câu (2) đứng sau giới từ by!',
        steps: [
          '<strong>Bước 1 (Câu 1):</strong> Trước danh từ <em>coffee cups</em> cần tính từ “có thể dùng lại” → <strong>reusable</strong>.',
          '<strong>Bước 2 (Câu 2):</strong> Sau giới từ <strong>by</strong> + động từ thêm <strong>-ing</strong> (nối bằng <em>and</em> cùng dạng) → <strong>reusing</strong> and <strong>recycling</strong>.'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Nhầm nghĩa reuse với recycle & sai trọng âm survey / container',
        wrong: 'Dùng <em>recycle</em> khi chỉ lấy lọ thủy tinh cũ cắm bút, hoặc đọc <em>\'container</em> (âm 1) và <em>sur\'vey</em> (n, âm 2).',
        right: 'Cắm bút bằng lọ cũ là <strong>reuse</strong> (dùng lại trực tiếp); trọng âm chuẩn là <strong>con\'tainer</strong> (âm 2) và danh từ <strong>\'survey</strong> (âm 1).'
      },
      {
        title: 'Đọc sai âm /æ/ của plastic & mất nhịp điệu câu',
        wrong: 'Thấy chữ <em>pla-</em> giống <em>plant</em> nên đọc <em>plastic</em> thành /ɑː/, hoặc đọc nhấn bằng nhau cả từ chức năng (<em>the, is, in, to</em>).',
        right: '<strong>plastic</strong> đọc <strong>/æ/</strong>; khi đọc câu chỉ nhấn mạnh Danh/Động/Tính/Trạng từ (<em>We are HAPpy to WALK to SCHOOL</em>).'
      }
    ],
    quickCheck: [
      {
        q: 'Cụm từ “The 3Rs” viết tắt của 3 hành động nào theo đúng thứ tự SGK?',
        opts: [
          'A. Reorder, Reuse, and Recycle',
          'B. Reduce, Reuse, and Recycle',
          'C. Restore, Recycle, and Reduce',
          'D. Refund, Reuse, and Reduce'
        ],
        ans: 1,
        exp: '<strong>The 3Rs stand for Reduce, Reuse, and Recycle</strong> (Cắt giảm, Tái sử dụng và Tái chế).'
      },
      {
        q: 'Chọn từ có trọng âm chính KHÁC với 3 từ còn lại:',
        opts: ['A. reuse', 'B. recycle', 'C. survey', 'D. reduce'],
        ans: 2,
        exp: 'Danh từ <strong>\'survey</strong> nhấn âm 1; ba động từ <em>re\'use, re\'cycle, re\'duce</em> đều nhấn âm 2.'
      },
      {
        q: 'Hoàn thành câu chuẩn ngữ pháp: “We can reduce rubbish by ______ old bottles and using ______ shopping bags.”',
        opts: [
          'A. reuse / reusing',
          'B. reusing / reusable',
          'C. reused / reuse',
          'D. reusing / reused'
        ],
        ans: 1,
        exp: 'Sau giới từ <strong>by</strong> dùng V-ing (<strong>reusing</strong>); trước danh từ <em>shopping bags</em> dùng tính từ <strong>reusable</strong> (có thể dùng lại).'
      }
    ],
    tts: 'Bài 1: Từ vựng 3Rs và Nhịp điệu câu. Nhớ 3Rs viết tắt của Reduce là giảm bớt, Reuse là tái sử dụng trực tiếp, và Recycle là tái chế thành sản phẩm mới. Khi nói tiếng Anh, nhấn mạnh các từ mang nghĩa chính và lướt nhẹ từ chức năng để tạo nhịp điệu tự nhiên. Lưu ý bẫy phát âm plastic đọc âm e bẹt và trọng âm survey nhấn âm 1, container nhấn âm 2.'
  },

  /* =========================================================================
   * BÀI 2: GRAMMAR (ARTICLES A/AN/THE/Ø & FIRST CONDITIONAL)
   * ========================================================================= */
  {
    num: 'Bài 2',
    name: 'Grammar: Mạo từ (a / an / the / Ø) & Câu điều kiện loại 1',
    pages: 'tr. 51–52',
    core: 'Chọn mạo từ theo tính xác định: <strong>a/an</strong> (đếm được số ít lần đầu), <strong>the</strong> (đã rõ, duy nhất, <em>the US/UK</em>), <strong>Ø</strong> (nói chung, bữa ăn, <em>Viet Nam</em>); Câu điều kiện loại 1: <strong>If + HTĐ</strong> (cấm <em>will</em>), <strong>S + will/won\'t + V-inf</strong>.',
    example: '<button type="button" data-en-tts="If you use less paper, you will save a lot of trees." class="en-tts-chip">🔊 If you use less paper, you will save a lot of trees.</button>',
    hook: 'Chỉ cần nhớ 2 luật sắt: ① Với <strong>Mạo từ</strong>, hỏi “đã biết rõ cái nào chưa?” — chưa rõ và đếm được số ít dùng <em>a/an</em>, rõ rồi hoặc duy nhất dùng <em>the</em>, nói chung/bữa ăn/tên nước đơn dùng <em>Ø</em>; ② Với <strong>Điều kiện loại 1</strong>, mệnh đề <em>If</em> bị “cấm cửa” chữ <em>will</em> tuyệt đối!',
    whenUsed: 'Gặp bài điền mạo từ <strong>a / an / the / Ø</strong>, bài chia động từ trong ngoặc có <strong>If</strong>, bài nối 2 câu nguyên nhân–kết quả thành câu điều kiện loại 1.',
    visualSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 198" role="img" aria-label="Sơ đồ 4 mạo từ và công thức câu điều kiện loại 1" class="w-full h-auto">' +
      '<rect x="6" y="6" width="348" height="186" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
      '<text x="180" y="27" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--page-accent)">1. BỘ LỌC MẠO TỪ (ARTICLES)</text>' +
      '<rect x="16" y="36" width="104" height="66" rx="10" fill="var(--surface-soft)" stroke="var(--page-accent)" stroke-width="1.6"/>' +
      '<text x="68" y="55" text-anchor="middle" font-size="14" font-weight="800" fill="var(--page-accent)">A / AN</text>' +
      '<text x="68" y="72" text-anchor="middle" font-size="11.5" fill="var(--ink)">1 cái · lần đầu</text>' +
      '<text x="68" y="90" text-anchor="middle" font-size="11" fill="var(--muted)">a doctor · an egg</text>' +
      '<rect x="128" y="36" width="104" height="66" rx="10" fill="var(--surface-soft)" stroke="var(--ok)" stroke-width="1.6"/>' +
      '<text x="180" y="55" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ok)">THE</text>' +
      '<text x="180" y="72" text-anchor="middle" font-size="11.5" fill="var(--ink)">Đã rõ · duy nhất</text>' +
      '<text x="180" y="90" text-anchor="middle" font-size="11" fill="var(--muted)">the Sun · the US</text>' +
      '<rect x="240" y="36" width="104" height="66" rx="10" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="1.6"/>' +
      '<text x="292" y="55" text-anchor="middle" font-size="14" font-weight="800" fill="var(--active-beacon)">Ø (KHÔNG)</text>' +
      '<text x="292" y="72" text-anchor="middle" font-size="11.5" fill="var(--ink)">Nói chung · bữa ăn</text>' +
      '<text x="292" y="90" text-anchor="middle" font-size="11" fill="var(--muted)">Ø Viet Nam · Ø milk</text>' +
      '<text x="180" y="123" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--page-accent)">2. CÂU ĐIỀU KIỆN LOẠI 1 (FIRST CONDITIONAL)</text>' +
      '<rect x="16" y="132" width="154" height="48" rx="10" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="1.8"/>' +
      '<text x="93" y="152" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--active-beacon)">If + S + HTĐ (V / Vs-es)</text>' +
      '<text x="93" y="170" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Cấm WILL trong vế If!</text>' +
      '<text x="180" y="162" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ink)">,</text>' +
      '<rect x="190" y="132" width="154" height="48" rx="10" fill="var(--surface-soft)" stroke="var(--ok)" stroke-width="1.8"/>' +
      '<text x="267" y="152" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ok)">S + will / won\'t + V-inf</text>' +
      '<text x="267" y="170" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Kết quả ở tương lai</text>' +
      '</svg>',
    points: [
      {
        label: 'Hộp Remember! SGK — Mạo từ không xác định a / an',
        body: 'Chỉ dùng với <strong>danh từ đếm được số ít</strong> khi nói chung lần đầu hoặc sau <em>to be / to have</em> (nghề nghiệp, đặc điểm). Chọn <strong>a</strong> hay <strong>an</strong> dựa theo <strong>ÂM ĐỌC</strong> đầu tiên (không nhìn mỗi chữ cái!):<br/>' +
          '• <strong>a</strong> + âm phụ âm: <em>a friend, a sink, a mouth, a classmate, a doctor, a university</em> (/juː/).<br/>' +
          '• <strong>an</strong> + âm nguyên âm (/æ, e, ɪ, ɒ, ʌ, ə.../): <em>an egg, an arm, an onion, an umbrella, an orange shirt, an intelligent animal, an hour</em> (câm <em>h</em>). ' +
          '<button type="button" data-en-tts="An ant is a tiny animal. My father is a doctor." class="en-tts-chip">🔊 Nghe ví dụ</button>'
      },
      {
        label: 'Hộp Remember! SGK — Mạo từ xác định the',
        body: 'Dùng <strong>the</strong> cho cả danh từ số ít, số nhiều và không đếm được trong 6 trường hợp vàng:<br/>' +
          '1. <strong>Đã rõ / nhắc lần thứ 2:</strong> <em>There is a big temple. <strong>The</strong> temple is very old.</em><br/>' +
          '2. <strong>Vật duy nhất:</strong> <em><strong>the</strong> Sun, <strong>the</strong> Earth, <strong>the</strong> Moon, <strong>the</strong> air, <strong>the</strong> environment</em>.<br/>' +
          '3. <strong>Quốc gia liên bang / tên số nhiều:</strong> <em><strong>the</strong> US, <strong>the</strong> UK, <strong>the</strong> Philippines, <strong>the</strong> Netherlands</em>.<br/>' +
          '4. <strong>So sánh nhất, nhạc cụ &amp; nhóm người:</strong> <em><strong>the</strong> best student, play <strong>the</strong> piano, <strong>the</strong> poor</em>.'
      },
      {
        label: 'Mạo từ rỗng Ø (Zero Article — Cấm thêm a/an/the!)',
        body: 'KHÔNG dùng mạo từ trước 6 nhóm sau (cực hay ra thi NSHM):<br/>' +
          '• <strong>Danh từ số nhiều / không đếm được nói chung:</strong> <em>I don\'t like Ø snakes. / Ø life / Ø smoke</em>.<br/>' +
          '• <strong>Bữa ăn:</strong> <em>for Ø breakfast / Ø lunch / Ø dinner</em>.<br/>' +
          '• <strong>Tên quốc gia đơn, châu lục, năm/tháng:</strong> <em>Ø Viet Nam, Ø Asia, in Ø 2005</em>.<br/>' +
          '• <strong>Ngôn ngữ, môn học độc lập, xem TV &amp; next/last:</strong> <em>speak Ø English, watch Ø TV, Ø next week</em>.'
      },
      {
        label: 'Câu điều kiện loại 1 (First Conditional — SGK tr. 52)',
        body: 'Diễn tả điều kiện <strong>có thật, có khả năng xảy ra</strong> ở hiện tại hoặc tương lai:<br/>' +
          '• <strong>Công thức:</strong> <strong>If + S + V(s/es) / don\'t-doesn\'t + V / am-is-are, S + will / won\'t + V-inf.</strong><br/>' +
          '• <strong>Đảo vị trí 2 vế (bỏ dấu phẩy):</strong> <em>We will save a lot of trees <strong>if</strong> we don\'t waste so much paper.</em><br/>' +
          '• <button type="button" data-en-tts="If it is sunny next week, we will go on a picnic." class="en-tts-chip">🔊 If it is sunny next week, we\'ll go on a picnic.</button>'
      }
    ],
    workedExamples: [
      {
        type: 'Dạng 1 · Điền mạo từ a / an / the / Ø chuẩn ngữ cảnh (SGK & NSHM)',
        problem: 'Điền <strong>a / an / the / Ø</strong>: (1) ____ Sun keeps ____ Earth warm. (2) ____ dolphin is ____ intelligent animal. (3) She is from ____ Viet Nam, and she has bread for ____ breakfast.',
        hint: 'Soi từng danh từ: vật duy nhất (1), giới thiệu chung 1 loài + âm nguyên âm (2), tên nước đơn & bữa ăn (3).',
        steps: [
          '<strong>Bước 1 (Câu 1):</strong> Mặt Trời và Trái Đất là vật duy nhất → <strong>The</strong> Sun keeps <strong>the</strong> Earth warm.',
          '<strong>Bước 2 (Câu 2):</strong> Nói chung 1 cá thể số ít (<em>dolphin</em> phụ âm → <strong>A</strong>; <em>intelligent</em> nguyên âm /ɪ/ → <strong>an</strong>) → <strong>A</strong> dolphin is <strong>an</strong> intelligent animal.',
          '<strong>Bước 3 (Câu 3):</strong> Tên nước đơn <em>Viet Nam</em> và bữa ăn <em>breakfast</em> không dùng mạo từ → <strong>Ø</strong> Viet Nam ... for <strong>Ø</strong> breakfast.'
        ]
      },
      {
        type: 'Dạng 2 · Chia động từ Câu điều kiện loại 1 (SGK tr. 52)',
        problem: 'Chia động từ trong ngoặc: (1) If the river (not be) ______ dirty, there (be) ______ more fish. (2) We (save) ______ a lot of trees if we (not waste) ______ so much paper.',
        hint: 'Tìm chữ If ở đâu trước! Mệnh đề có If luôn chia Hiện tại đơn, mệnh đề còn lại chia will + V-inf.',
        steps: [
          '<strong>Bước 1 (Câu 1):</strong> Vế <em>If</em> đứng trước, <em>the river</em> số ít → <strong>isn\'t</strong> (<em>is not</em>); vế chính → <strong>will be</strong>.',
          '<strong>Bước 2 (Câu 2):</strong> Vế chính đứng trước → <strong>will save</strong>; vế <em>If</em> đứng sau, chủ ngữ <em>we</em> → <strong>don\'t waste</strong> (không có dấu phẩy giữa câu!).'
        ]
      },
      {
        type: 'Dạng 3 · Nối 2 câu thành Câu điều kiện loại 1 (SGK tr. 52 & 56)',
        problem: 'Nối 2 câu dùng <strong>If</strong>: (1) The air isn\'t fresh. People cough. (2) We cut down trees in the forest. There are more floods.',
        hint: 'Câu nguyên nhân đặt ngay sau If (giữ Hiện tại đơn), câu kết quả đổi động từ sang will + V nguyên mẫu!',
        steps: [
          '<strong>Bước 1 (Câu 1):</strong> Nguyên nhân: <em>The air isn\'t fresh</em> → <strong>If the air isn\'t fresh, people will cough.</strong>',
          '<strong>Bước 2 (Câu 2):</strong> Nguyên nhân: <em>We cut down trees...</em>; kết quả <em>are</em> đổi về nguyên mẫu sau <em>will</em> là <em>be</em> → <strong>If we cut down trees in the forest, there will be more floods.</strong>'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Chia will trong mệnh đề If & quên đổi am/is/are về be sau will',
        wrong: 'Viết <em>If it will be sunny next week, we go on a picnic</em> hoặc <em>there will are more floods</em>.',
        right: 'Vế <em>If</em> LUÔN chia Hiện tại đơn (<strong>If it is sunny</strong>); sau <strong>will</strong> luôn là nguyên mẫu <strong>be</strong> (<strong>there will be more floods</strong>).'
      },
      {
        title: 'Thêm the trước Viet Nam / breakfast hoặc quên the trước the US / the UK',
        wrong: 'Viết <em>in the Viet Nam</em>, <em>eat the lunch</em> hoặc <em>from US</em>.',
        right: 'Quốc gia đơn & bữa ăn dùng <strong>Ø</strong> (<em>in Viet Nam, for lunch</em>); quốc gia liên bang/số nhiều dùng <strong>the</strong> (<em>the US, the UK, the Philippines</em>).'
      }
    ],
    quickCheck: [
      {
        q: 'Chọn mạo từ đúng điền vào chỗ trống: “______ Earth is the only planet in our solar system that has ______ life.”',
        opts: ['A. The / the', 'B. Ø / Ø', 'C. The / Ø', 'D. A / the'],
        ans: 2,
        exp: '<strong>The Earth</strong> là vật duy nhất dùng <strong>The</strong>; <strong>life</strong> (sự sống nói chung, danh từ không đếm được) dùng <strong>Ø</strong>.'
      },
      {
        q: 'Chọn đáp án đúng ngữ pháp cho câu điều kiện loại 1: “If people ______ public transport, there ______ less air pollution.”',
        opts: [
          'A. will use / is',
          'B. use / will be',
          'C. used / will be',
          'D. will use / will be'
        ],
        ans: 1,
        exp: 'Mệnh đề <em>If</em> chia Hiện tại đơn (<strong>use</strong>), mệnh đề chính chia Tương lai đơn (<strong>will be</strong>).'
      },
      {
        q: 'Chọn câu sử dụng MẠO TỪ ĐÚNG hoàn toàn:',
        opts: [
          'A. She lives in US and plays piano every evening.',
          'B. She lives in the US and plays the piano every evening.',
          'C. She lives in the Viet Nam and has the breakfast at 7.',
          'D. My aunt is an university teacher.'
        ],
        ans: 1,
        exp: 'Quốc gia liên bang dùng <strong>the US</strong> và nhạc cụ dùng <strong>play the piano</strong> (còn <em>university</em> đọc /juː/ nên phải là <em>a university</em>).'
      }
    ],
    tts: 'Bài 2: Mạo từ và Câu điều kiện loại 1. Với mạo từ, dùng a hoặc an cho danh từ đếm được số ít lần đầu dựa theo âm đọc; dùng the cho vật duy nhất như the Sun, the Earth, vật đã xác định, nhạc cụ và nước liên bang như the US, the UK; không dùng mạo từ trước bữa ăn, tên nước đơn như Viet Nam và danh từ nói chung. Với câu điều kiện loại 1, mệnh đề If luôn ở Hiện tại đơn và tuyệt đối cấm will, mệnh đề chính mới dùng will cộng động từ nguyên mẫu.'
  },

  /* =========================================================================
   * BÀI 3: COMMUNICATION & SKILLS (WARNINGS, 3Rs CLUB & STUDY SKILL WRITING)
   * ========================================================================= */
  {
    num: 'Bài 3',
    name: 'Communication & Skills: Cảnh báo, Phỏng vấn 3Rs Club & Viết đề xuất xanh',
    pages: 'tr. 53–55',
    core: 'Biết đưa ra lời cảnh báo chuẩn (<strong>Don\'t do that! If you..., you\'ll...</strong>), nắm 6 mẹo xanh trong bài phỏng vấn <strong>3Rs Club</strong> và viết đoạn văn 50 từ áp dụng <strong>Study Skill</strong>: dùng <em>Firstly, Secondly</em> kèm giải thích hoặc ví dụ.',
    example: '<button type="button" data-en-tts="Don\'t do that! If you give the goldfish too much food, they will die." class="en-tts-chip">🔊 Don\'t do that! If you give them too much food, they will die.</button>',
    hook: 'Cảnh báo lịch sự có đúng 2 bước ăn khớp nhau: ① <strong>Cấm nhẹ</strong> (<em>Don\'t do that!</em>) + ② <strong>Nêu hậu quả bằng If</strong> để người nghe tự hiểu lý do. Viết đoạn văn ứng cử Chủ tịch CLB Xanh cũng vậy: mỗi ý <em>Firstly / Secondly</em> phải gắn thêm 1 câu <strong>giải thích hoặc ví dụ</strong> mới đạt điểm tối đa!',
    whenUsed: 'Gặp bài đối thoại <strong>Giving warnings</strong>, bài đọc hiểu phỏng vấn <strong>3Rs Club</strong>, bài sắp xếp đoạn văn (<em>Paragraph Ordering</em>) và bài viết 50 từ về 2 ý tưởng làm trường xanh hơn.',
    visualSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 194" role="img" aria-label="Cấu trúc cảnh báo và khung viết 50 từ câu lạc bộ 3Rs" class="w-full h-auto">' +
      '<rect x="6" y="6" width="348" height="182" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
      '<rect x="16" y="16" width="328" height="58" rx="10" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="1.7"/>' +
      '<text x="28" y="36" font-size="12.5" font-weight="800" fill="var(--active-beacon)">① CẢNH BÁO (GIVING WARNINGS)</text>' +
      '<text x="28" y="57" font-size="12.5" font-weight="700" fill="var(--ink)">Don\'t do that!  →  If you + HTĐ, S + will + hậu quả.</text>' +
      '<rect x="16" y="84" width="328" height="94" rx="10" fill="var(--surface-soft)" stroke="var(--page-accent)" stroke-width="1.7"/>' +
      '<text x="28" y="104" font-size="12.5" font-weight="800" fill="var(--page-accent)">② KHUNG VIẾT 50 TỪ (STUDY SKILL: Ý TƯỞNG + GIẢI THÍCH)</text>' +
      '<text x="28" y="124" font-size="12" font-weight="700" fill="var(--ink)">• Mở: If [Nam] becomes the president, he will do two things.</text>' +
      '<text x="28" y="144" font-size="12" font-weight="700" fill="var(--ok)">• Firstly, [Ý 1] + Giải thích / Ví dụ (Students can...).</text>' +
      '<text x="28" y="164" font-size="12" font-weight="700" fill="var(--ok)">• Secondly, [Ý 2] + Giải thích / Ví dụ (At these fairs...).</text>' +
      '</svg>',
    points: [
      {
        label: 'Everyday English — Đưa ra lời cảnh báo (SGK tr. 53)',
        body: '• <strong>Nêu hành động sai + Cảnh báo:</strong> <em>You are giving the goldfish too much food. <strong>Don\'t do that.</strong></em><br/>' +
          '• <strong>Giải thích hậu quả bằng If loại 1:</strong> <em>— Why? — <strong>If you give them too much food, they will die.</strong></em><br/>' +
          '• <strong>Đáp lại:</strong> <em>I see. Thank you.</em> · Tương tự khi tưới hoa: <button type="button" data-en-tts="Don\'t do that! If you give the flowers too much water, they will die." class="en-tts-chip">🔊 If you give the flowers too much water, they will die.</button>'
      },
      {
        label: '6 Mẹo Sống Xanh từ Bài phỏng vấn 3Rs Club (Skills 1 — SGK tr. 54)',
        body: '1. Put <strong>recycling bins</strong> in every classroom (đặt thùng tái chế mỗi lớp).<br/>' +
          '2. <strong>Exchange</strong> old books and uniforms with friends or give them to <strong>charity</strong>.<br/>' +
          '3. Borrow books from the school library <strong>instead of</strong> buying new ones (mượn sách thay vì mua mới).<br/>' +
          '4. Bring <strong>reusable</strong> water bottles to school · 5. Plant trees · 6. Find creative ways to reuse old items (giấy gói quà, vỏ chai, hộp thiếc).'
      },
      {
        label: 'Study Skill — Writing 50 từ đề xuất ý tưởng CLB Xanh (SGK tr. 55)',
        body: '<strong>Nguyên tắc vàng:</strong> Mỗi ý tưởng luôn phải đi kèm <strong>giải thích (explanations)</strong> hoặc <strong>ví dụ (examples)</strong> để thuyết phục người đọc.<br/>' +
          '• <strong>Mở đoạn:</strong> <em>My classmate is [Tên]. If he/she becomes the president of the 3Rs Club, he/she will do two things.</em><br/>' +
          '• <strong>Ý 1 + Giải thích:</strong> <em><strong>Firstly,</strong> he/she will put a recycling bin in every classroom. Then we can collect and recycle plastic bottles and paper.</em><br/>' +
          '• <strong>Ý 2 + Ví dụ:</strong> <em><strong>Secondly,</strong> he/she will organise book fairs. At these events, students can exchange their used books.</em>'
      },
      {
        label: 'Mẹo Sắp xếp đoạn văn & Đọc Notice (NSHM Q2)',
        body: '• <strong>Sắp xếp đoạn văn (Paragraph Ordering):</strong> Luôn đi theo mạch: Câu chủ đề → Giải thích (<em>This is because...</em>) → Dẫn chứng bổ sung (<em>Furthermore / Walking in the forest...</em>) → Kết luận (<em>Therefore / For these reasons...</em>).<br/>' +
          '• <strong>Đọc hiểu Notice / Bẫy đề:</strong> Chú ý từ khóa viết HOA <strong>OPPOSITE</strong> (trái nghĩa: <em>harmful ↔ safe</em>) và <strong>NOT true</strong>; phân biệt tiền cọc (<em>deposit</em>) với toàn bộ học phí/chuyến đi.'
      }
    ],
    workedExamples: [
      {
        type: 'Dạng 1 · Viết đoạn hội thoại Cảnh báo (Giving warnings — SGK tr. 53)',
        problem: 'Bạn A đang tưới quá nhiều nước cho khóm hoa trong vườn. Hãy viết lời cảnh báo của bạn B theo đúng mẫu SGK.',
        hint: 'Gồm 2 câu chủ chốt: câu mệnh lệnh ngăn lại (Don\'t do that!) và câu điều kiện loại 1 chỉ hậu quả (If you..., they will...).',
        steps: [
          '<strong>Bước 1 (Ngăn lại):</strong> <em>You are giving the flowers too much water. <strong>Don\'t do that!</strong></em>',
          '<strong>Bước 2 (Giải thích hậu quả):</strong> Khi bạn A hỏi <em>“Why?”</em>, đáp bằng Câu điều kiện loại 1: <em><strong>If you give them too much water, they will die.</strong></em>'
        ]
      },
      {
        type: 'Dạng 2 · Nối ý tưởng + giải thích chuẩn Study Skill (SGK tr. 55)',
        problem: 'Biến 2 ghi chú ngắn (<em>Idea 1: encourage students to use buses · Idea 2: organise uniform fairs</em>) thành đoạn văn hoàn chỉnh cho bạn Nam.',
        hint: 'Mở bằng If Nam becomes..., dùng Firstly và Secondly, sau mỗi ý thêm 1 câu bắt đầu bằng If... hoặc At these events...',
        steps: [
          '<strong>Bước 1 (Mở đoạn — nhớ chia -s sau he/Nam):</strong> <em>My classmate is Nam. If he <strong>becomes</strong> the president of the 3Rs Club, he will do two things.</em>',
          '<strong>Bước 2 (Firstly + giải thích):</strong> <em><strong>Firstly,</strong> he will encourage students to go to school by bus. If they use buses, they will save money and reduce air pollution.</em>',
          '<strong>Bước 3 (Secondly + ví dụ):</strong> <em><strong>Secondly,</strong> he will organise uniform fairs. At these events, students can exchange their used uniforms instead of throwing them away.</em>'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Quên chia -s ở động từ becomes & quên câu giải thích khi viết đoạn',
        wrong: 'Viết <em>If she become the president... Firstly, she will have book fairs. Secondly, she will plant trees.</em> (cụt lủn, mất điểm Study Skill).',
        right: 'Chia đúng <strong>If she becomes...</strong> và luôn bồi thêm 1 câu giải thích/ví dụ sau mỗi ý <em>Firstly / Secondly</em>.'
      },
      {
        title: 'Nhầm instead of (thay vì) với exchange (trao đổi) & charity (từ thiện)',
        wrong: 'Viết <em>instead plastic bags</em> (thiếu <em>of</em>) hoặc nhầm <em>charity</em> (tặng không lấy lại) với <em>exchange</em> (đổi lấy đồ khác).',
        right: 'Luôn viết đủ <strong>instead of + N / V-ing</strong>; nhớ <strong>exchange sth with sb</strong> (đổi 2 chiều) ≠ <strong>give sth to charity</strong> (tặng người cần).'
      }
    ],
    quickCheck: [
      {
        q: 'Bạn của em đang vứt vỏ chai nhựa ra sân trường. Câu cảnh báo nào ĐÚNG mẫu SGK nhất?',
        opts: [
          'A. Don\'t do that! If you throw rubbish here, our school will be dirty.',
          'B. Don\'t do that! If you will throw rubbish here, our school is dirty.',
          'C. Not do that! Because our school dirty.',
          'D. You shouldn\'t to throw rubbish here.'
        ],
        ans: 0,
        exp: 'Cảnh báo chuẩn gồm <strong>Don\'t do that!</strong> + Câu điều kiện loại 1 chuẩn <strong>If + HTĐ (throw), ... will be</strong>.'
      },
      {
        q: 'Trong bài phỏng vấn 3Rs Club (SGK tr. 54), cụm từ “in the place of somebody or something” khớp với từ nào?',
        opts: ['A. charity', 'B. exchange', 'C. instead of', 'D. reusable'],
        ans: 2,
        exp: '<strong>instead of</strong> = thay vì (<em>in the place of somebody or something</em>), ví dụ: <em>borrow books instead of buying new ones</em>.'
      },
      {
        q: 'Theo Study Skill – Writing (SGK tr. 55), để bài viết về ý tưởng CLB Xanh thuyết phục hơn, em nên làm gì sau mỗi ý Firstly / Secondly?',
        opts: [
          'A. Lặp lại y nguyên câu mở đầu một lần nữa.',
          'B. Đưa thêm lời giải thích (explanations) và/hoặc ví dụ (examples).',
          'C. Dùng thật nhiều từ viết tắt không trang trọng.',
          'D. Chuyển toàn bộ động từ sang thì Quá khứ đơn.'
        ],
        ans: 1,
        exp: '<strong>Study Skill – Writing:</strong> <em>You should give explanations and/or examples to support your ideas.</em>'
      }
    ],
    tts: 'Bài 3: Giao tiếp và Kỹ năng. Khi đưa ra lời cảnh báo, dùng câu mệnh lệnh Don\'t do that kết hợp câu điều kiện loại 1 nêu hậu quả như If you give them too much food, they will die. Ghi nhớ 5 từ vựng bài đọc 3Rs Club gồm instead of, exchange, charity, reusable và recycling bins. Khi viết đoạn văn 50 từ về ý tưởng CLB Xanh, luôn nối bằng Firstly, Secondly và thêm lời giải thích hoặc ví dụ cho từng ý tưởng.'
  }
];
