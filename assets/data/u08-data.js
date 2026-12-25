/**
 * assets/data/u08-data.js — Dữ liệu 3 Bài Ôn nhanh 5 phút Unit 8: Sports and Games
 * Chuẩn sgk-to-web v4.3 · Tiếng Anh 6 Tập 2 (Global Success + NSHM Q2)
 */
window.TA6_UNIT_LESSONS = window.TA6_UNIT_LESSONS || {};

window.TA6_UNIT_LESSONS.u08 = [
  /* ===================== BÀI 1: VOCABULARY & PRONUNCIATION ===================== */
  {
    num: 'Bài 1',
    name: 'Vocabulary (play/do/go) & Pronunciation (/e/ – /æ/ & -ed)',
    pages: 'tr. 16–18',
    core: 'Nắm trọn từ vựng Thể thao – Dụng cụ, chia đúng 3 động từ <strong>play / do / go + sport</strong>, phân biệt cặp âm <strong>/e/ – /æ/</strong> và 3 nhóm phát âm đuôi <strong>-ed (/ɪd/ – /t/ – /d/)</strong> cùng bẫy NSHM.',
    example: '<button type="button" data-en-tts="chess, tennis, exercise, contest" class="en-tts-chip">🔊 /e/ chess · tennis · exercise</button> <button type="button" data-en-tts="racket, match, marathon, active" class="en-tts-chip">🔊 /æ/ racket · match · marathon</button>',
    hook: 'Khóa ngay 3 hộp động từ thể thao: <strong>play</strong> (có bóng / đối kháng) · <strong>do</strong> (võ / thể dục cá nhân) · <strong>go</strong> (môn đuôi <em>-ing</em>); phát âm nhớ <strong>/e/ mở miệng vừa</strong> khác <strong>/æ/ mở miệng rộng</strong> và soi âm cuối trước khi đọc <strong>-ed</strong>.',
    whenUsed: 'Gặp bài điền <em>play / do / go</em>, nối dụng cụ thể thao, tìm từ khác âm <em>/e/ – /æ/</em>, phát âm đuôi <em>-ed</em>, hoặc tìm trọng âm khác trong đề trường & NSHM.',
    visualSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 236" class="w-full h-auto" role="img" aria-label="Sơ đồ 3 động từ play do go, cặp âm e ngắn với ae và 3 nhóm đuôi ed">' +
      '<rect x="4" y="4" width="412" height="228" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
      '<text x="210" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="var(--page-accent)">BỘ 3 ĐỘNG TỪ THỂ THAO: PLAY · DO · GO</text>' +
      '<rect x="14" y="34" width="124" height="66" rx="10" fill="var(--surface-soft)" stroke="var(--page-accent)" stroke-width="1.4"/>' +
      '<text x="76" y="52" text-anchor="middle" font-size="13" font-weight="800" fill="var(--page-accent)">PLAY (bóng / đấu)</text>' +
      '<text x="76" y="70" text-anchor="middle" font-size="11" fill="var(--ink)">football, volleyball</text>' +
      '<text x="76" y="87" text-anchor="middle" font-size="11" fill="var(--ink)">table tennis, chess</text>' +
      '<rect x="148" y="34" width="124" height="66" rx="10" fill="var(--surface-soft)" stroke="var(--ok)" stroke-width="1.4"/>' +
      '<text x="210" y="52" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ok)">DO (võ / bài tập)</text>' +
      '<text x="210" y="70" text-anchor="middle" font-size="11" fill="var(--ink)">karate, judo</text>' +
      '<text x="210" y="87" text-anchor="middle" font-size="11" fill="var(--ink)">aerobics, exercise</text>' +
      '<rect x="282" y="34" width="124" height="66" rx="10" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="1.4"/>' +
      '<text x="344" y="52" text-anchor="middle" font-size="13" font-weight="800" fill="var(--active-beacon)">GO (môn -ing)</text>' +
      '<text x="344" y="70" text-anchor="middle" font-size="11" fill="var(--ink)">swimming, cycling</text>' +
      '<text x="344" y="87" text-anchor="middle" font-size="11" fill="var(--ink)">fishing, boating</text>' +
      '<line x1="18" y1="112" x2="402" y2="112" stroke="var(--border)" stroke-width="1" stroke-dasharray="4 3"/>' +
      '<rect x="14" y="122" width="188" height="58" rx="10" fill="var(--surface-soft)" stroke="var(--page-accent)" stroke-width="1.3"/>' +
      '<text x="108" y="141" text-anchor="middle" font-size="13" font-weight="800" fill="var(--page-accent)">/e/ · Miệng mở vừa</text>' +
      '<text x="108" y="160" text-anchor="middle" font-size="11" fill="var(--ink)">chess · tennis · exercise · contest</text>' +
      '<rect x="218" y="122" width="188" height="58" rx="10" fill="var(--surface-soft)" stroke="var(--ok)" stroke-width="1.3"/>' +
      '<text x="312" y="141" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ok)">/æ/ · Miệng mở rộng</text>' +
      '<text x="312" y="160" text-anchor="middle" font-size="11" fill="var(--ink)">racket · match · marathon · active</text>' +
      '<rect x="14" y="188" width="392" height="34" rx="8" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="1.2"/>' +
      '<text x="210" y="209" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">Đuôi -ed: /ɪd/ (t, d: wanted) · /t/ (vô thanh: watched) · /d/ (còn lại: played)</text>' +
      '</svg>',
    points: [
      {
        label: 'Từ vựng Thể thao & Dụng cụ cốt lõi (bấm 🔊 để nghe chuẩn)',
        body: '<button type="button" data-en-tts="gym" class="en-tts-chip">🔊 gym /dʒɪm/</button> (phòng tập), <button type="button" data-en-tts="equipment" class="en-tts-chip">🔊 equipment /ɪˈkwɪpmənt/</button> (thiết bị — không đếm được, cấm thêm -s), <button type="button" data-en-tts="racket" class="en-tts-chip">🔊 racket /ˈrækɪt/</button> (vợt), <button type="button" data-en-tts="goggles" class="en-tts-chip">🔊 goggles /ˈɡɒɡlz/</button> (kính bơi), <button type="button" data-en-tts="sports shoes" class="en-tts-chip">🔊 sports shoes</button> (giày thể thao), <button type="button" data-en-tts="champion" class="en-tts-chip">🔊 champion /ˈtʃæmpiən/</button> (nhà vô địch), <button type="button" data-en-tts="competition" class="en-tts-chip">🔊 competition</button> (cuộc thi), <button type="button" data-en-tts="marathon" class="en-tts-chip">🔊 marathon /ˈmærəθən/</button>, <button type="button" data-en-tts="score a goal" class="en-tts-chip">🔊 score a goal</button> (ghi bàn), <button type="button" data-en-tts="exhausted" class="en-tts-chip">🔊 exhausted /ɪɡˈzɔːstɪd/</button> (kiệt sức), <button type="button" data-en-tts="sporty" class="en-tts-chip">🔊 sporty</button> (yêu thể thao), <button type="button" data-en-tts="fit" class="en-tts-chip">🔊 fit</button> (khỏe khoắn).'
      },
      {
        label: 'Quy tắc ghép Play / Do / Go + Sport (SGK tr. 17 & 24)',
        body: '<strong>play</strong> đi với môn dùng bóng hoặc thi đấu đối kháng: <em>football, volleyball, basketball, badminton, table tennis (= ping pong), chess</em>.<br/><strong>do</strong> đi với môn võ thuật hoặc bài tập thể dục cá nhân: <em>karate, judo, aerobics, morning exercise</em>.<br/><strong>go</strong> đi với môn vận động tận cùng bằng <strong>-ing</strong>: <em>swimming, cycling, fishing, boating, running, skating</em>.'
      },
      {
        label: 'Phát âm cặp âm /e/ – /æ/ & 3 nhóm đuôi -ed',
        body: '<strong>/e/</strong>: <button type="button" data-en-tts="chess" class="en-tts-chip">🔊 chess</button>, <button type="button" data-en-tts="tennis" class="en-tts-chip">🔊 tennis</button>, <button type="button" data-en-tts="exercise" class="en-tts-chip">🔊 exercise</button>, <button type="button" data-en-tts="contest" class="en-tts-chip">🔊 contest</button>. <strong>/æ/</strong>: <button type="button" data-en-tts="racket" class="en-tts-chip">🔊 racket</button>, <button type="button" data-en-tts="match" class="en-tts-chip">🔊 match</button>, <button type="button" data-en-tts="marathon" class="en-tts-chip">🔊 marathon</button>, <button type="button" data-en-tts="active" class="en-tts-chip">🔊 active</button>.<br/><strong>Quy tắc đuôi -ed:</strong> (1) <strong>/ɪd/</strong> sau âm /t, d/: <button type="button" data-en-tts="wanted, started, needed" class="en-tts-chip">🔊 wanted · started · needed</button>; (2) <strong>/t/</strong> sau âm vô thanh /p, k, f, s, ʃ, tʃ/: <button type="button" data-en-tts="watched, stopped, practised, laughed" class="en-tts-chip">🔊 watched · stopped · laughed</button>; (3) <strong>/d/</strong> sau âm hữu thanh &amp; nguyên âm còn lại: <button type="button" data-en-tts="played, scored, cycled" class="en-tts-chip">🔊 played · scored · cycled</button>.'
      },
      {
        label: 'Bẫy Phát âm & Trọng âm hay gặp trong đề NSHM Q2',
        body: '<strong>Phát âm bẫy:</strong> <button type="button" data-en-tts="school" class="en-tts-chip">🔊 school /skuːl/</button> (chữ <em>ch</em> đọc /k/, khác /tʃ/ ở <em>chess, match, champion</em>); <button type="button" data-en-tts="classmate" class="en-tts-chip">🔊 classmate /ˈklɑːsmeɪt/</button> (/ɑː/ Anh–Anh ≠ /æ/ ở <em>exam, blackboard, calculator</em>); <button type="button" data-en-tts="report" class="en-tts-chip">🔊 report /rɪˈpɔːt/</button> (/ɪ/ ≠ /e/ ở <em>bench, recess, lesson</em>); <button type="button" data-en-tts="picture" class="en-tts-chip">🔊 picture /ˈpɪktʃə(r)/</button> (chữ <em>t</em> đọc /tʃ/).<br/><strong>Trọng âm bẫy:</strong> <button type="button" data-en-tts="literature" class="en-tts-chip">🔊 \'literature</button> nhấn âm <strong>1</strong> ≠ <em>bi\'ology, ge\'ography, gym\'nastics</em> (âm 2); động từ 2 âm tiết <em>com\'pete, en\'joy, sur\'vive, pro\'tect</em> (âm 2) ≠ danh từ <em>\'football, \'tennis, \'hobby, \'fitness</em> (âm 1).'
      }
    ],
    workedExamples: [
      {
        type: 'Dạng 1 · Chia đúng động từ play / do / go theo thì (SGK tr. 24)',
        problem: 'Điền dạng đúng của play / do / go: (1) Duong can ______ karate. (2) Phong didn\'t play football yesterday. He ______ fishing. (3) The girls ______ aerobics in the playground now.',
        hint: 'Chọn đúng động từ theo tên môn thể thao trước, sau đó nhìn dấu hiệu thì (can / yesterday / now) để chia!',
        steps: [
          '<strong>Bước 1 (Câu 1):</strong> <em>karate</em> là môn võ → dùng <strong>do</strong>; sau <em>can</em> giữ nguyên thể → <strong>do</strong>.',
          '<strong>Bước 2 (Câu 2):</strong> <em>fishing</em> tận cùng <em>-ing</em> → dùng <strong>go</strong>; có <em>yesterday</em> (Quá khứ đơn) → đổi thành <strong>went</strong>.',
          '<strong>Bước 3 (Câu 3):</strong> <em>aerobics</em> là thể dục nhịp điệu → dùng <strong>do</strong>; có <em>now</em> + chủ ngữ số nhiều <em>The girls</em> → <strong>are doing</strong>.'
        ]
      },
      {
        type: 'Dạng 2 · Tìm từ có phần gạch chân phát âm khác (NSHM Q2)',
        problem: 'Chọn đáp án khác âm: Câu 1: A. <u>ch</u>ess · B. mat<u>ch</u> · C. <u>ch</u>ampion · D. s<u>ch</u>ool | Câu 2: A. want<u>ed</u> · B. start<u>ed</u> · C. watch<u>ed</u> · D. need<u>ed</u>',
        hint: 'Soi cách đọc nhóm ch trong school và soi âm đứng ngay trước đuôi -ed.',
        steps: [
          '<strong>Câu 1:</strong> <em>chess, match, champion</em> đều đọc <strong>/tʃ/</strong>; riêng <strong>school /skuːl/</strong> đọc <strong>/k/</strong> → Chọn <strong>D</strong>.',
          '<strong>Câu 2:</strong> <em>wanted, started, needed</em> có âm cuối /t, d/ nên đuôi <em>-ed</em> đọc <strong>/ɪd/</strong>; riêng <strong>watched /wɒtʃt/</strong> có âm cuối vô thanh /tʃ/ nên đọc <strong>/t/</strong> → Chọn <strong>C</strong>.'
        ]
      },
      {
        type: 'Dạng 3 · Tìm từ có vị trí trọng âm khác',
        problem: 'Chọn từ khác trọng âm: A. biology · B. geography · C. literature · D. gymnastics',
        hint: 'Đọc rõ từng âm tiết và nhớ ngoại lệ của môn Ngữ văn (literature)!',
        steps: [
          '<strong>Bước 1:</strong> <em>bi\'ology</em> (âm 2), <em>ge\'ography</em> (âm 2), <em>gym\'nastics</em> (âm 2).',
          '<strong>Bước 2:</strong> <strong>\'literature</strong> (/ˈlɪtrətʃə(r)/) nhấn trọng âm vào âm tiết <strong>1</strong> → Chọn <strong>C. literature</strong>.'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Nhầm play / do / go và thêm "-s" vào equipment',
        wrong: 'Viết <em>play karate / play aerobics / do swimming</em> hoặc viết <em>sports equipments are great</em>.',
        right: 'Phải dùng <strong>do karate / do aerobics / go swimming</strong>; còn <strong>equipment</strong> là danh từ không đếm được nên luôn viết <strong>The equipment is great</strong> (0 thêm -s!).'
      },
      {
        title: 'Đọc đuôi -ed theo mặt chữ cái thay vì âm cuối',
        wrong: 'Thấy <em>laughed</em> tận cùng bằng chữ <em>h</em> nên xếp sai vào nhóm /d/, hoặc tưởng <em>school</em> đọc /tʃ/ giống <em>chess</em>.',
        right: '<em>laugh /lɑːf/</em> kết thúc bằng âm vô thanh <strong>/f/</strong> nên <strong>laughed</strong> đọc <strong>/t/</strong>; còn <strong>school</strong> đọc <strong>/k/</strong> và <strong>classmate</strong> (Anh–Anh) đọc <strong>/ɑː/</strong>.'
      }
    ],
    quickCheck: [
      {
        q: 'Chọn từ có phần gạch chân phát âm KHÁC với ba từ còn lại:',
        opts: ['<u>ch</u>ess', 'mat<u>ch</u>', '<u>ch</u>ampion', 's<u>ch</u>ool'],
        ans: 3,
        exp: '<strong>school /skuːl/</strong> đọc là /k/, khác với <em>chess, match, champion</em> đều đọc là /tʃ/.'
      },
      {
        q: 'Yesterday Phong didn\'t play football; he ________ fishing, and his sister ________ aerobics at home.',
        opts: ['went – did', 'did – played', 'played – went', 'goes – does'],
        ans: 0,
        exp: '<em>fishing</em> đi với <strong>go</strong> (quá khứ: <strong>went</strong>) và <em>aerobics</em> đi với <strong>do</strong> (quá khứ: <strong>did</strong>).'
      },
      {
        q: 'Chọn từ có đuôi -ed phát âm KHÁC với ba từ còn lại:',
        opts: ['watch<u>ed</u>', 'stopp<u>ed</u>', 'laugh<u>ed</u>', 'want<u>ed</u>'],
        ans: 3,
        exp: '<strong>wanted /ˈwɒntɪd/</strong> kết thúc bằng âm /t/ nên đọc <strong>/ɪd/</strong>; còn <em>watched, stopped, laughed</em> đều kết thúc bằng âm vô thanh nên đọc <strong>/t/</strong>.'
      }
    ],
    tts: 'Bài 1 Unit 8: Nhớ 3 động từ thể thao play cho bóng và đối kháng, do cho võ và thể dục, go cho môn đuôi ing. Phân biệt cặp âm e ngắn với ae mở rộng, và thuộc 3 nhóm phát âm đuôi e-d là id, t, d cùng các bẫy school, classmate và trọng âm literature.'
  },

  /* ===================== BÀI 2: GRAMMAR ===================== */
  {
    num: 'Bài 2',
    name: 'Grammar: Past Simple & Imperatives',
    pages: 'tr. 19–20',
    core: 'Khóa trọn <strong>Thì Quá khứ đơn</strong> (<em>was/were</em> và <em>V-ed/V2</em> — có nam châm <strong>did</strong> là trả về V nguyên thể!) cùng <strong>Câu mệnh lệnh</strong> (<em>V-inf</em> / <em>Don\'t + V-inf</em>) chuẩn 100% hộp <em>Remember!</em> SGK.',
    example: '<button type="button" data-en-tts="I played badminton with Phong yesterday, and I won!" class="en-tts-chip">🔊 Past Simple: played · won</button> <button type="button" data-en-tts="Chew it. Don\'t swallow it!" class="en-tts-chip">🔊 Imperatives: Chew / Don\'t swallow</button>',
    hook: 'Quá khứ đơn chỉ hành động đã kết thúc hẳn: chỉ câu khẳng định mới dùng <strong>V-ed / V2</strong>, còn hễ mượn <strong>did / didn\'t</strong> thì động từ lập tức quay về <strong>nguyên thể</strong>; Câu mệnh lệnh mở đầu thẳng bằng <strong>V-inf</strong> hoặc <strong>Don\'t / Never + V-inf</strong>.',
    whenUsed: 'Khi câu có mốc quá khứ (<em>yesterday, last night/Sunday, ... ago, in 1958, when he was small</em>) hoặc khi viết nội quy phòng gym, biển báo, lời hướng dẫn, cảnh báo trực tiếp.',
    visualSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 236" class="w-full h-auto" role="img" aria-label="Sơ đồ Thì Quá khứ đơn với nam châm did và Câu mệnh lệnh Imperatives">' +
      '<rect x="4" y="4" width="412" height="228" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
      '<text x="210" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="var(--page-accent)">QUÁ KHỨ ĐƠN (PAST SIMPLE) &amp; NAM CHÂM DID</text>' +
      '<rect x="14" y="34" width="186" height="90" rx="10" fill="var(--surface-soft)" stroke="var(--page-accent)" stroke-width="1.4"/>' +
      '<text x="107" y="53" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--page-accent)">Động từ TO BE</text>' +
      '<text x="107" y="72" text-anchor="middle" font-size="11.5" fill="var(--ink)">I / He / She / It → was</text>' +
      '<text x="107" y="90" text-anchor="middle" font-size="11.5" fill="var(--ink)">You / We / They → were</text>' +
      '<text x="107" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="var(--active-beacon)">Phủ định: wasn\'t / weren\'t</text>' +
      '<rect x="212" y="34" width="194" height="90" rx="10" fill="var(--surface-soft)" stroke="var(--ok)" stroke-width="1.4"/>' +
      '<text x="309" y="53" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ok)">Động từ THƯỜNG</text>' +
      '<text x="309" y="72" text-anchor="middle" font-size="11.5" fill="var(--ink)">(+) S + V-ed / V2 (won)</text>' +
      '<text x="309" y="90" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--active-beacon)">(−) S + didn\'t + V-inf!</text>' +
      '<text x="309" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--active-beacon)">(?) Did + S + V-inf?</text>' +
      '<line x1="18" y1="136" x2="402" y2="136" stroke="var(--border)" stroke-width="1" stroke-dasharray="4 3"/>' +
      '<text x="210" y="155" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--sub-nangcao)">CÂU MỆNH LỆNH (IMPERATIVES — KHÔNG CÓ CHỦ NGỮ)</text>' +
      '<rect x="14" y="164" width="188" height="56" rx="10" fill="var(--surface-soft)" stroke="var(--ok)" stroke-width="1.4"/>' +
      '<text x="108" y="184" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ok)">(+) V-inf (+ please)</text>' +
      '<text x="108" y="205" text-anchor="middle" font-size="11.5" fill="var(--ink)">Chew it. / Close the window.</text>' +
      '<rect x="218" y="164" width="188" height="56" rx="10" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="1.4"/>' +
      '<text x="312" y="184" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--active-beacon)">(−) Don\'t / Never + V-inf</text>' +
      '<text x="312" y="205" text-anchor="middle" font-size="11.5" fill="var(--ink)">Don\'t swallow it. / Don\'t park.</text>' +
      '</svg>',
    points: [
      {
        label: 'Quá khứ đơn với To Be (was / were)',
        body: '<strong>I / He / She / It / Danh từ số ít</strong> → <strong>was</strong> (phủ định: <em>wasn\'t</em>). <strong>You / We / They / Danh từ số nhiều</strong> → <strong>were</strong> (phủ định: <em>weren\'t</em>). Câu hỏi đảo trực tiếp <strong>Was / Were + S ...?</strong> (tuyệt đối không mượn <em>did</em>!).<br/><button type="button" data-en-tts="There was an interesting match on TV last night." class="en-tts-chip">🔊 There was an interesting match on TV last night.</button>'
      },
      {
        label: 'Quá khứ đơn với Động từ thường & Nam châm DID',
        body: '<strong>(+) S + V-ed / V2</strong> · <strong>(−) S + didn\'t + V-inf</strong> · <strong>(?) Did + S + V-inf?</strong><br/><strong>Quy tắc thêm -ed:</strong> tận cùng <em>-e</em> + <strong>-d</strong> (<em>score → scored, cycle → cycled</em>); phụ âm + <em>y</em> → <strong>ied</strong> (<em>study → studied</em>); 1 âm tiết phụ–nguyên–phụ → gấp đôi phụ âm cuối (<em>stop → stopped</em>, trừ <em>w, x, y</em>).<br/><strong>Động từ bất quy tắc hay ra thi Unit 8:</strong> <em>win → won · go → went · have → had · eat → ate · do → did · take → took · teach → taught · become → became · begin → began · buy → bought · see → saw</em>.'
      },
      {
        label: 'Dấu hiệu nhận biết Quá khứ đơn',
        body: 'Nhìn thấy các mốc thời gian đã khép lại sau là chia ngay Quá khứ đơn: <strong>yesterday</strong> (hôm qua), <strong>last night / Sunday / week / year</strong> (trước), <strong>... ago</strong> (<em>some years ago, 50 years ago</em>), <strong>in + năm quá khứ</strong> (<em>in 1896, in 1958, in 776 BC</em>), <strong>this morning</strong> (đã qua), và mệnh đề <strong>when S + was/were...</strong> (<em>when he was small</em>).'
      },
      {
        label: 'Câu mệnh lệnh (Imperatives — Hộp Remember! SGK tr. 20)',
        body: 'Dùng để hướng dẫn, yêu cầu, cảnh báo hoặc ra lệnh trực tiếp (bỏ chủ ngữ <em>You</em>):<br/>• <strong>Khẳng định: V-inf</strong> — <button type="button" data-en-tts="Tidy up your room. Change your clothes." class="en-tts-chip">🔊 Tidy up your room. / Be careful!</button><br/>• <strong>Phủ định: Don\'t / Do not / Never + V-inf</strong> — <button type="button" data-en-tts="Don\'t use the lift when there is fire. Never touch that plant." class="en-tts-chip">🔊 Don\'t use the lift! / Never touch that plant.</button><br/>• Thêm <strong>Please</strong> ở đầu hoặc cuối câu để lịch sự hơn: <em>Please come here. / Don\'t do that, please.</em>'
      }
    ],
    workedExamples: [
      {
        type: 'Dạng 1 · Chia động từ Quá khứ đơn trong hội thoại (SGK tr. 19)',
        problem: 'Chia đúng động từ trong ngoặc: (1) On Sunday, I (go) ______ fishing with my dad. (2) Really? What ______ you (do) ______? (3) My favourite team (score) ______ a fantastic goal!',
        hint: 'Xác định từng câu là Khẳng định (+) hay Nghi vấn (?); kiểm tra động từ có quy tắc hay bất quy tắc.',
        steps: [
          '<strong>Bước 1 (Câu 1):</strong> Câu khẳng định có <em>On Sunday</em> (cuối tuần vừa qua), <em>go</em> là động từ bất quy tắc → <strong>went</strong>.',
          '<strong>Bước 2 (Câu 2):</strong> Câu hỏi Quá khứ đơn với động từ thường → mượn trợ động từ <strong>did</strong> và giữ nguyên thể <strong>do</strong> → <strong>What did you do?</strong>',
          '<strong>Bước 3 (Câu 3):</strong> <em>score</em> có quy tắc, tận cùng chữ <em>-e</em> nên chỉ thêm <em>-d</em> → <strong>scored</strong>.'
        ]
      },
      {
        type: 'Dạng 2 · Chống bẫy To Be vs. Trợ động từ Did',
        problem: 'Chọn đáp án đúng: (1) I was at the gym last Sunday, but I ______ you there. (A. not saw / B. didn\'t saw / C. didn\'t see)  (2) ______ sleep well last night? (A. Were you / B. Did you / C. Do you)',
        hint: 'Hễ thấy động từ thường (see, sleep) là phải gọi trợ động từ Did / didn\'t, không dùng Were!',
        steps: [
          '<strong>Câu 1:</strong> Phủ định quá khứ của động từ thường <em>see</em> là <strong>didn\'t + V-inf</strong> → <strong>C. didn\'t see</strong> (bẫy <em>didn\'t saw</em> là sai!).',
          '<strong>Câu 2:</strong> Có động từ thường nguyên thể <em>sleep</em> và mốc <em>last night</em> → bắt buộc mượn <strong>B. Did you</strong> (không dùng <em>Were you</em> trước <em>V-inf</em>!).'
        ]
      },
      {
        type: 'Dạng 3 · Viết Câu mệnh lệnh theo tình huống (SGK tr. 20 & 24)',
        problem: 'Viết câu mệnh lệnh phù hợp: (1) Trời ngoài cửa sổ đang có gió to. (2) Một số bạn nhỏ đang cho thú ở sở thú ăn trái phép. (3) Thông báo sự kiện: "______ (not miss) this amazing event!"',
        hint: 'Khẳng định mở đầu bằng V-inf; cấm đoán mở đầu bằng Don\'t + V-inf.',
        steps: [
          '<strong>Tình huống 1:</strong> Bảo đóng cửa sổ → <strong>Close the window. It\'s windy outside.</strong>',
          '<strong>Tình huống 2:</strong> Cấm cho thú ăn → <strong>Don\'t feed the animals.</strong>',
          '<strong>Tình huống 3:</strong> Thông báo khuyên đừng bỏ lỡ → <strong>Don\'t miss this amazing event!</strong>'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Đã có did / didn\'t nhưng vẫn chia V-ed / V2',
        wrong: 'Viết <em>I didn\'t saw you</em>, <em>Did you went to the gym?</em> hoặc <em>Were you sleep well last night?</em>',
        right: 'Coi <strong>did / didn\'t</strong> như nam châm hút sạch đuôi quá khứ → <strong>I didn\'t see you · Did you go...? · Did you sleep well...?</strong>'
      },
      {
        title: 'Viết sai câu mệnh lệnh phủ định kiểu dịch từng chữ',
        wrong: 'Viết <em>No park here</em>, <em>Not touch the dog</em> hoặc <em>Don\'t touching</em>.',
        right: 'Câu mệnh lệnh phủ định chuẩn ngữ pháp luôn là <strong>Don\'t / Do not / Never + V-inf</strong>: <strong>Don\'t park here · Don\'t touch the dog</strong>.'
      }
    ],
    quickCheck: [
      {
        q: 'I was at the gym last Sunday, but I ________ you there.',
        opts: ['not saw', 'didn\'t saw', 'didn\'t see', 'wasn\'t see'],
        ans: 2,
        exp: 'Phủ định Quá khứ đơn với động từ thường dùng <strong>didn\'t + V-inf</strong> → <strong>didn\'t see</strong>.'
      },
      {
        q: '________ well last night? You look a bit tired today.',
        opts: ['Were you sleep', 'Did you slept', 'Do you sleep', 'Did you sleep'],
        ans: 3,
        exp: 'Có động từ thường <em>sleep</em> và mốc <em>last night</em> → hỏi bằng <strong>Did + S + V-inf</strong>: <strong>Did you sleep</strong>.'
      },
      {
        q: '________ the lift when there is a fire. Take the stairs instead!',
        opts: ['Don\'t use', 'Not use', 'Don\'t using', 'No use'],
        ans: 0,
        exp: 'Câu mệnh lệnh phủ định luôn bắt đầu bằng <strong>Don\'t + V-inf</strong> → <strong>Don\'t use</strong>.'
      }
    ],
    tts: 'Bài 2 Unit 8: Quá khứ đơn chia hai nhánh. Động từ to be dùng was cho số ít và were cho số nhiều. Động từ thường khẳng định dùng V-ed hoặc V2, nhưng hễ có nam châm did hay didn\'t thì động từ lập tức quay về nguyên thể. Câu mệnh lệnh dùng V nguyên thể hoặc Don\'t cộng V nguyên thể.'
  },

  /* ===================== BÀI 3: COMMUNICATION & SKILLS ===================== */
  {
    num: 'Bài 3',
    name: 'Communication & Skills: Congratulations, Pelé & Writing',
    pages: 'tr. 21–25',
    core: 'Nắm trọn mẫu câu <strong>chúc mừng – đáp lại</strong>, các mốc sự nghiệp danh thủ <strong>Pelé</strong>, kiến thức Quiz thể thao Olympic và <strong>khung viết 5 bước</strong> đoạn văn 40–50 từ về môn thể thao yêu thích.',
    example: '<button type="button" data-en-tts="Congratulations on winning the match! Thank you, Mai!" class="en-tts-chip">🔊 Congratulations! — Thank you!</button> <button type="button" data-en-tts="Pele is known around the world as The King of Football." class="en-tts-chip">🔊 The King of Football</button>',
    hook: 'Nghe tin bạn thắng giải → chúc ngay <strong>Congratulations! (on + V-ing/N)</strong> và đáp <strong>Thank you!</strong>; đọc tiểu sử vận động viên khóa 4 mốc <em>năm sinh – khởi đầu – kỷ lục – danh hiệu</em>; viết đoạn văn thể thao bám chặt <strong>5 câu hỏi gợi ý SGK</strong>.',
    whenUsed: 'Khi làm bài giao tiếp chúc mừng/mời chơi thể thao, đọc hiểu tiểu sử ngôi sao thể thao (<em>Pelé, Hoang Giang, Jenny Green</em>), trả lời Quiz thể thao, hoặc viết đoạn văn 40–50 từ.',
    visualSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 236" class="w-full h-auto" role="img" aria-label="Sơ đồ Giao tiếp Chúc mừng, dòng thời gian Pelé và 5 bước viết đoạn văn thể thao">' +
      '<rect x="4" y="4" width="412" height="228" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
      '<text x="210" y="24" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--page-accent)">CHÚC MỪNG &amp; DÒNG THỜI GIAN PELÉ (THE KING OF FOOTBALL)</text>' +
      '<rect x="14" y="33" width="392" height="36" rx="9" fill="var(--surface-soft)" stroke="var(--ok)" stroke-width="1.3"/>' +
      '<text x="210" y="55" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">🏆 "Congratulations (on winning)!"  ↔  "Thank you! / Thanks a lot!"</text>' +
      '<line x1="34" y1="104" x2="386" y2="104" stroke="var(--page-accent)" stroke-width="2.5"/>' +
      '<circle cx="54" cy="104" r="6" fill="var(--page-accent)"/><text x="54" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="var(--page-accent)">1940</text><text x="54" y="124" text-anchor="middle" font-size="10.5" fill="var(--ink)">Born Brazil</text>' +
      '<circle cx="158" cy="104" r="6" fill="var(--page-accent)"/><text x="158" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="var(--page-accent)">1955 (15t)</text><text x="158" y="124" text-anchor="middle" font-size="10.5" fill="var(--ink)">Santos FC</text>' +
      '<circle cx="262" cy="104" r="6" fill="var(--ok)"/><text x="262" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ok)">1958</text><text x="262" y="124" text-anchor="middle" font-size="10.5" fill="var(--ink)">1st World Cup</text>' +
      '<circle cx="362" cy="104" r="6" fill="var(--active-beacon)"/><text x="362" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="var(--active-beacon)">1999</text><text x="362" y="124" text-anchor="middle" font-size="10.5" fill="var(--ink)">1,281 goals</text>' +
      '<line x1="18" y1="142" x2="402" y2="142" stroke="var(--border)" stroke-width="1" stroke-dasharray="4 3"/>' +
      '<text x="210" y="161" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sub-nangcao)">KHUNG 5 Ý VIẾT ĐOẠN VĂN 40–50 TỪ (FAVOURITE SPORT)</text>' +
      '<rect x="14" y="170" width="74" height="48" rx="8" fill="var(--surface-soft)" stroke="var(--page-accent)" stroke-width="1.2"/><text x="51" y="190" text-anchor="middle" font-size="11" font-weight="800" fill="var(--page-accent)">1. Tên môn</text><text x="51" y="207" text-anchor="middle" font-size="10" fill="var(--ink)">is football</text>' +
      '<rect x="94" y="170" width="74" height="48" rx="8" fill="var(--surface-soft)" stroke="var(--page-accent)" stroke-width="1.2"/><text x="131" y="190" text-anchor="middle" font-size="11" font-weight="800" fill="var(--page-accent)">2. Số người</text><text x="131" y="207" text-anchor="middle" font-size="10" fill="var(--ink)">2 teams</text>' +
      '<rect x="174" y="170" width="74" height="48" rx="8" fill="var(--surface-soft)" stroke="var(--ok)" stroke-width="1.2"/><text x="211" y="190" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ok)">3. Tần suất</text><text x="211" y="207" text-anchor="middle" font-size="10" fill="var(--ink)">3 times/wk</text>' +
      '<rect x="254" y="170" width="74" height="48" rx="8" fill="var(--surface-soft)" stroke="var(--ok)" stroke-width="1.2"/><text x="291" y="190" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ok)">4. Dụng cụ</text><text x="291" y="207" text-anchor="middle" font-size="10" fill="var(--ink)">a ball, shoes</text>' +
      '<rect x="334" y="170" width="72" height="48" rx="8" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="1.2"/><text x="370" y="190" text-anchor="middle" font-size="11" font-weight="800" fill="var(--active-beacon)">5. Lý do</text><text x="370" y="207" text-anchor="middle" font-size="10" fill="var(--ink)">fit &amp; fun</text>' +
      '</svg>',
    points: [
      {
        label: 'Everyday English — Chúc mừng & Đáp lại chuẩn SGK + NSHM',
        body: '<strong>Chúc mừng:</strong> <button type="button" data-en-tts="Congratulations! Congratulations on winning the match!" class="en-tts-chip">🔊 Congratulations! / Congratulations on + V-ing!</button> (luôn có chữ <strong>-s</strong>!).<br/><strong>Đáp lại:</strong> <button type="button" data-en-tts="Thank you, Mai! Thanks a lot, Coach! It was teamwork." class="en-tts-chip">🔊 Thank you! / Thanks a lot! It was teamwork.</button><br/><strong>Giao tiếp NSHM mở rộng:</strong> Mời chơi: <em>Would you like to play basketball?</em> → <strong>I\'d love to! What time?</strong> · Xin lỗi lỡ trận đấu: <em>I\'m sorry I missed your game.</em> → <strong>That\'s okay. There\'s another one next week.</strong>'
      },
      {
        label: 'Reading — Pelé "The King of Football" & 5 Câu hỏi Quiz Thể thao (SGK tr. 21–22)',
        body: '<strong>Pelé:</strong> Sinh năm <strong>1940</strong> tại <strong>Brazil</strong> · Bố dạy đá bóng từ nhỏ · Năm 15 tuổi chơi cho <strong>Santos FC</strong> · Vô địch World Cup đầu tiên năm <strong>1958</strong> · Ghi tổng cộng <strong>1,281 bàn thắng</strong> · Trở thành <strong>Football Player of the Century</strong> năm <strong>1999</strong> · Biệt danh <strong>"The King of Football"</strong>.<br/><strong>5 Đáp án Quiz SGK tr. 21:</strong> (1) Bóng đá: <strong>22 cầu thủ</strong> (2 đội × 11) · (2) Thời lượng: <strong>90 phút</strong> · (3) Olympic: <strong>4 năm/lần</strong> (<em>every four years</em>) · (4) Marathon: <strong>42.195 km</strong> · (5) Olympic đầu tiên ở <strong>Greece (Hy Lạp)</strong>.'
      },
      {
        label: 'Khung viết đoạn văn 40–50 từ về Môn thể thao yêu thích (SGK tr. 23)',
        body: 'Trả lời mượt đủ <strong>5 gợi ý chuẩn barem</strong>: (1) <em>My favourite sport is...</em> (Tên môn) → (2) <em>It is a team/individual sport with ... players</em> (Số người chơi) → (3) <em>I play it ... times a week / at weekends</em> (Tần suất) → (4) <em>We only need a ball / two rackets / goggles</em> (Dụng cụ) → (5) <em>I love it because it helps me keep fit, relax, and make new friends</em> (Lý do).'
      },
      {
        label: 'Project — Trò chơi dân gian & Đọc hiểu Thể thao thế giới',
        body: 'Các trò chơi dân gian SGK tr. 25: <strong>blind man\'s buff</strong> (bịt mắt bắt dê — cần <em>a blindfold and open space</em>), <strong>tug of war</strong> (kéo co — <em>rope pulling</em>), <strong>skipping</strong> (nhảy dây — <em>skipping rope</em>), <strong>wrestling</strong> (đấu vật).<br/>Mở rộng NSHM: <em>England</em> (football), <em>USA</em> (basketball), <em>China</em> (table tennis), <em>Canada</em> (ice hockey — national sport), <em>Brazil</em> (beach volleyball).'
      }
    ],
    workedExamples: [
      {
        type: 'Dạng 1 · Trả lời câu hỏi đọc hiểu tiểu sử (Pelé — SGK tr. 22)',
        problem: 'Dựa vào bài đọc về Pelé, trả lời ngắn chuẩn ngữ pháp: (1) When was Pelé born? (2) Who first taught him to play football? (3) How many goals did he score in total?',
        hint: 'Giữ đúng thì Quá khứ đơn của câu hỏi: was born → was born; taught → taught; did he score → he scored.',
        steps: [
          '<strong>Câu 1:</strong> Hỏi năm sinh → <strong>He was born in 1940 (in Brazil).</strong>',
          '<strong>Câu 2:</strong> Hỏi người dạy đầu tiên → <strong>His father first taught him to play football.</strong>',
          '<strong>Câu 3:</strong> Hỏi tổng số bàn thắng → <strong>He scored 1,281 goals in total.</strong>'
        ]
      },
      {
        type: 'Dạng 2 · Lắp ghép đoạn văn 45 từ chuẩn barem (SGK tr. 23)',
        problem: 'Viết đoạn văn 40–50 từ về môn cầu lông (badminton) theo đủ 5 ý gợi ý SGK.',
        hint: 'Chia toàn bộ ở Hiện tại đơn vì tả sở thích và thói quen hiện tại; kiểm tra số từ đúng khoảng 40–50 từ.',
        steps: [
          '<strong>Ý 1 &amp; 2 (Tên &amp; Số người):</strong> <em>My favourite sport is badminton. It is an exciting game for two or four players.</em>',
          '<strong>Ý 3 &amp; 4 (Tần suất &amp; Dụng cụ):</strong> <em>I usually play it with my dad three times a week. We only need two rackets, a shuttlecock, and a net.</em>',
          '<strong>Ý 5 (Lý do):</strong> <em>I love badminton because it keeps me fit and happy.</em> (46 từ — đủ cả 5 ý, tròn điểm!)'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Quên chữ "-s" trong Congratulations! và dùng sai giới từ',
        wrong: 'Viết <em>Congratulation for winning the prize!</em> (thiếu -s và dùng sai giới từ <em>for</em>).',
        right: 'Luôn có <strong>-s</strong> và đi với giới từ <strong>on + V-ing / N</strong>: <strong>Congratulations on winning the prize!</strong>'
      },
      {
        title: 'Lệch thì khi kể tiểu sử vận động viên',
        wrong: 'Viết <em>Pelé is born in 1940 and wins his first World Cup in 1958.</em>',
        right: 'Mọi mốc năm đã qua bắt buộc dùng Quá khứ đơn: <strong>was born in 1940</strong>, <strong>won his first World Cup in 1958</strong>; chỉ danh hiệu nổi tiếng tới nay mới dùng Hiện tại đơn: <strong>He is known as "The King of Football"</strong>.'
      }
    ],
    quickCheck: [
      {
        q: 'Duong: "Last week I played table tennis with Duy, and I won for the first time!" — Mai: "________"',
        opts: ['Congratulation for you!', 'Congratulations!', 'Good luck next time!', 'I\'m sorry to hear that.'],
        ans: 1,
        exp: 'Đáp lại tin vui chiến thắng chuẩn SGK: <strong>Congratulations!</strong> (luôn có đuôi <em>-s</em>!).'
      },
      {
        q: 'According to the reading text about Pelé, how many goals did he score in his career?',
        opts: ['1,958 goals', '1,999 goals', '1,281 goals', '1,940 goals'],
        ans: 2,
        exp: 'Trong bài đọc SGK tr. 22, Pelé ghi tổng cộng <strong>1,281 bàn thắng</strong> (<em>1,281 goals in total</em>).'
      },
      {
        q: 'How often do the Olympic Games take place, and where did the first Olympic Games happen?',
        opts: ['Every two years – in Brazil', 'Every four years – in Greece', 'Every five years – in England', 'Every year – in the USA'],
        ans: 1,
        exp: 'Thế vận hội Olympic tổ chức <strong>4 năm một lần</strong> (<em>every four years</em>) và lần đầu tiên diễn ra tại <strong>Greece (Hy Lạp)</strong>.'
      }
    ],
    tts: 'Bài 3 Unit 8: Khi chúc mừng nhớ luôn có chữ s là Congratulations on cộng V-ing và đáp Thank you. Bài đọc về Pelé nhớ 4 mốc: sinh năm 1940 ở Brazil, vô địch World Cup 1958, ghi 1281 bàn thắng, danh hiệu Cầu thủ thế kỷ 1999. Viết đoạn văn thể thao luôn trả lời đủ 5 ý tên môn, số người, tần suất, dụng cụ và lý do.'
  }
];
