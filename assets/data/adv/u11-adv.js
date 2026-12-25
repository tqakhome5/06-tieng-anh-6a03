/**
 * assets/data/adv/u11-adv.js — 3 Chiêu Nâng cao NSHM Q2 (9–10đ) · Unit 11: Our Greener World
 */
window.TA6_CHAPTER_ADV = window.TA6_CHAPTER_ADV || {};

window.TA6_CHAPTER_ADV.u11 = [
  /* =========================================================================
   * CHIÊU 1: TAM GIÁC BIẾN ĐỔI ĐIỀU KIỆN LOẠI 1 & ĐẢO NGỮ CÂU HỎI
   * ========================================================================= */
  {
    id: 'u11-adv-1',
    badge: 'Chiêu 1 · Tam giác Biến đổi Điều kiện loại 1',
    title: 'Xoay nhuyễn If ... don\'t ↔ Unless ↔ Imperative + or & Đảo ngữ câu hỏi',
    signal: 'Đề cho câu có <strong>or</strong> sau câu mệnh lệnh (<em>Hurry up or...</em>), bài viết lại câu cho sẵn từ khóa <strong>UNLESS / WILL / MUSTN\'T / ALTHOUGH</strong>, hoặc câu điều kiện có dấu chấm hỏi (<strong>?</strong>) ở cuối.',
    method: '<strong>① Tam giác 3 câu đồng nghĩa tuyệt đối:</strong><br/>' +
      '• <strong>Mệnh lệnh + or:</strong> <em>Hurry up, <strong>or</strong> you will be late.</em><br/>' +
      '• <strong>If ... don\'t/doesn\'t:</strong> <em><strong>If you don\'t</strong> hurry up, you will be late.</em><br/>' +
      '• <strong>Unless (= If ... not):</strong> <em><strong>Unless you</strong> hurry up, you will be late.</em> (<strong>CẤM thêm not</strong> trong mệnh đề <em>Unless</em>!).<br/>' +
      '<strong>② Đảo ngữ câu hỏi ở mệnh đề chính:</strong> Khi cuối câu điều kiện có dấu <strong>?</strong>, phải đảo <em>will / should / can</em> lên trước chủ ngữ: <em>If you bring water bottles, what type of bottles <strong>should you bring</strong>?</em> (cấm viết <em>you will bring</em>).<br/>' +
      '<strong>③ Mở rộng Key Word Transformation NSHM:</strong> <em>Because we don\'t recycle... → <strong>If we recycle paper, we will</strong> save...</em> · <em>It\'s forbidden to V → <strong>mustn\'t + V</strong></em> · <em>A, but B → <strong>Although A, B</strong></em> (bỏ <em>but</em>!).',
    trap: 'Dùng cả <em>Unless</em> lẫn <em>don\'t</em> cùng lúc (<em>Unless you don\'t hurry</em> ❌ — phủ định kép sai nghĩa!), chia <em>will</em> trong vế <em>If</em>, hoặc viết câu hỏi điều kiện mà quên đảo trợ động từ (<em>what bottles you will bring?</em> ❌)!',
    example: {
      problem: 'Xử lý 3 câu chuẩn đề NSHM Q2 Unit 11: (1) Hurry up or you will be late for school. → Unless... (2) Because we don\'t recycle paper, we don\'t save lots of trees. (<strong>WILL</strong>) → If we ________ save lots of trees. (3) If you bring water bottles to a picnic, what type of bottles ____? (should you bring / you will bring)',
      hint: 'Câu (1) thay “Hurry up or” bằng Unless + khẳng định; câu (2) chuyển 2 vế phủ định sang 2 vế khẳng định điều kiện loại 1; câu (3) soi dấu hỏi cuối câu!',
      steps: [
        '<strong>Bước 1 (Câu 1):</strong> <em>Unless</em> đã mang nghĩa “nếu không” nên vế sau để khẳng định → <strong>Unless you hurry up, you will be late for school.</strong>',
        '<strong>Bước 2 (Câu 2 — 4 từ):</strong> Nguyên nhân hiện tại phủ định đổi sang giả thiết ngược lại (khẳng định) → <em>If we <strong>recycle paper, we will</strong> save lots of trees.</em>',
        '<strong>Bước 3 (Câu 3):</strong> Cuối câu có dấu hỏi (?) → bắt buộc đảo modal <em>should</em> trước chủ ngữ <em>you</em> → <strong>should you bring</strong>.'
      ]
    },
    practice: {
      q: 'Chọn câu viết lại ĐÚNG nghĩa và ĐÚNG ngữ pháp nhất cho: “Save water, or we won\'t have enough fresh water in the future.”',
      opts: [
        'A. Unless we don\'t save water, we won\'t have enough fresh water in the future.',
        'B. Unless we save water, we won\'t have enough fresh water in the future.',
        'C. If we will save water, we won\'t have enough fresh water in the future.',
        'D. Unless we save water, we will have enough fresh water in the future.'
      ],
      ans: 1,
      exp: '<em>Save water, or...</em> = <em>If we don\'t save water,...</em> = <strong>Unless we save water, we won\'t have enough fresh water in the future.</strong> (không để <em>don\'t</em> sau <em>Unless</em>).'
    }
  },

  /* =========================================================================
   * CHIÊU 2: BỘ 3 TỪ RECYCLE & HỌ TỪ POLLUTE / ENVIRONMENTALLY FRIENDLY
   * ========================================================================= */
  {
    id: 'u11-adv-2',
    badge: 'Chiêu 2 · Bộ 3 Recycle & Họ từ Môi trường NSHM',
    title: 'Phân biệt recycling / recyclable / recycled & Họ từ pollute, environmentally friendly',
    signal: 'Câu trắc nghiệm hoặc Word Formation cho 4 phương án na ná gốc <strong>recycle</strong>, gốc <strong>pollute</strong>, gốc <strong>dispose</strong>, hoặc cụm <strong>____ friendly</strong>.',
    method: '<strong>① Bộ 3 từ gốc RECYCLE (hay sập bẫy nhất Unit 11):</strong><br/>' +
      '• <strong>recycling + N</strong> (chỉ mục đích/chức năng tái chế): <em><strong>recycling</strong> bin</em> (thùng tái chế), <em><strong>recycling</strong> factory</em> (nhà máy tái chế).<br/>' +
      '• <strong>recyclable + N</strong> (có thể tái chế được): <em><strong>recyclable</strong> materials / bottles</em>.<br/>' +
      '• <strong>recycled + N</strong> (đã qua tái chế rồi): <em><strong>recycled</strong> paper / bags</em>.<br/>' +
      '<strong>② Họ từ POLLUTE (5 gương mặt khác hẳn nhau):</strong> <em>pollute</em> (v: gây ô nhiễm) · <em><strong>pollution</strong></em> (n: sự ô nhiễm) · <em><strong>pollutant</strong></em> (n: chất gây ô nhiễm) · <em><strong>polluter</strong></em> (n: người/nhà máy gây ô nhiễm) · <em><strong>polluted</strong></em> (adj: bị ô nhiễm).<br/>' +
      '<strong>③ 4 Bẫy Word Form NSHM hay ra thi:</strong> <strong>environmentally friendly</strong> (trạng từ + tính từ — cấm <em>environmental friendly</em>); <em>dispose → <strong>disposal</strong></em> (n: sự xử lý rác) ≠ <em><strong>disposable</strong></em> (adj: dùng một lần); <em>forest → <strong>deforestation</strong></em> (sự phá rừng); <em>natural resources</em> (số nhiều với <em>are</em>).',
    trap: 'Thấy chữ <em>friendly</em> là tính từ liền ghép thêm tính từ <em>environmental friendly</em> ❌; hoặc thấy <em>____ bin / ____ factory</em> lại khoanh nhầm <em>recycled</em> hay <em>recyclable</em> thay vì <strong>recycling</strong>!',
    example: {
      problem: 'Chọn đáp án đúng (NSHM Q2 Ex 3 & Self-Practice): (1) Take all the ____ materials to the ____ factory. (recyclable / recycling) · (2) Some products we use every day are safe and ____. (environmental friendly / environmentally friendly) · (3) These bins should not be used for the ____ of household waste. (dispose / disposal / disposable)',
      hint: 'Hỏi chức năng hay khả năng ở (1); cần trạng từ bổ nghĩa tính từ friendly ở (2); sau mạo từ the ... of cần danh từ ở (3).',
      steps: [
        '<strong>Bước 1 (Câu 1):</strong> Vật liệu “có thể tái chế” → <strong>recyclable</strong> materials; nhà máy “dùng để tái chế” → <strong>recycling</strong> factory.',
        '<strong>Bước 2 (Câu 2):</strong> Trạng từ bổ nghĩa cho tính từ <em>friendly</em> → <strong>environmentally friendly</strong>.',
        '<strong>Bước 3 (Câu 3):</strong> Giữa <em>the ... of</em> phải là danh từ chỉ sự xử lý rác → <strong>disposal</strong> (<em>the disposal of household waste</em>).'
      ]
    },
    practice: {
      q: 'Chọn cặp từ ĐÚNG nhất điền vào chỗ trống: “Remember to put ______ materials in the ______ bins to keep our school ______ friendly.”',
      opts: [
        'A. recycling / recycled / environmental',
        'B. recyclable / recycling / environmentally',
        'C. recycled / recyclable / environmentally',
        'D. recycle / recycling / environment'
      ],
      ans: 1,
      exp: 'Vật liệu có thể tái chế = <strong>recyclable</strong> materials; thùng dùng để tái chế = <strong>recycling</strong> bins; thân thiện môi trường = <strong>environmentally</strong> friendly (adv + adj).'
    }
  },

  /* =========================================================================
   * CHIÊU 3: MẠO TỪ Ø VS THE, 3 IDIOMS ĐỘC QUYỀN & PHRASAL VERBS UNIT 11
   * ========================================================================= */
  {
    id: 'u11-adv-3',
    badge: 'Chiêu 3 · Mạo từ Ø vs The & 3 Idioms độc quyền NSHM',
    title: 'Mở khóa Ø vs The trong 1 giây + 3 Idioms & Phrasal Verbs ăn điểm 10',
    signal: 'Câu điền 2 chỗ trống mạo từ (<strong>____ air in big cities ... ____ smoke</strong>), câu MCQ/Key Word Transformation xuất hiện từ khóa <strong>WEATHER / STORM / DROP</strong>, hoặc cụm động từ với <strong>stand / turn / break</strong>.',
    method: '<strong>① Quy tắc soi Mạo từ Ø vs The nâng cao:</strong><br/>' +
      '• Có cụm giới từ xác định phía sau (<em>in big cities / of my school</em>) → bắt buộc dùng <strong>The</strong> (<em><strong>The</strong> air in big cities</em>).<br/>' +
      '• Danh từ không đếm được / số nhiều nói chung không có phần xác định riêng → dùng <strong>Ø</strong> (<em>polluted by <strong>Ø</strong> smoke from factories, has <strong>Ø</strong> life, for <strong>Ø</strong> breakfast, in <strong>Ø</strong> Viet Nam</em>).<br/>' +
      '<strong>② 3 Idioms độc quyền NSHM Unit 11 (nhớ từng chữ!):</strong><br/>' +
      '1. <strong>weather the storm</strong> = vượt qua giai đoạn khó khăn, sóng gió (<em>The organic farm managed to <strong>weather the storm</strong></em>).<br/>' +
      '2. <strong>be under the weather</strong> = cảm thấy mệt mỏi, không được khỏe (<em>I was <strong>under the weather</strong></em>).<br/>' +
      '3. <strong>a drop in the ocean</strong> = như muối bỏ biển (một phần quá nhỏ bé so với nhu cầu).<br/>' +
      '<strong>③ 3 Phrasal Verbs + 3 Collocations vàng:</strong> <strong>stand for</strong> (viết tắt của) · <strong>turn sth into sth</strong> (biến thành) · <strong>break down</strong> (phân hủy sinh học) · <strong>be in need of</strong> (cần) · <strong>be in use</strong> (đang dùng) · <strong>be harmful to</strong> (có hại cho).',
    trap: 'Thấy <em>smoke</em> trong câu có <em>from factories</em> tưởng phải điền <em>the smoke</em> (nhưng đề NSHM Q20 xét khói nói chung nên chọn <strong>The / Ø</strong>); hoặc nhìn <em>under the weather</em> tưởng nghĩa là “ở ngoài trời mưa nắng”!',
    example: {
      problem: 'Xử lý 3 câu trích từ Practice Test & Self-Practice NSHM Unit 11: (1) ____ air in big cities is often polluted by ____ smoke from factories. (2) I couldn\'t join the event because I was feeling tired. (<strong>WEATHER</strong>) → ...because I was ________. (3) Normally, plastic items take up to 1000 years to ____ down in landfills.',
      hint: 'Soi cụm xác định “in big cities” ở (1); nhớ thành ngữ 3 từ chứa WEATHER chỉ sự mệt mỏi ở (2); nhớ cụm động từ “phân hủy” ở (3).',
      steps: [
        '<strong>Bước 1 (Câu 1):</strong> <em>air</em> đã xác định rõ ở các thành phố lớn → <strong>The</strong>; <em>smoke</em> là danh từ không đếm được nói chung → <strong>Ø</strong> (Đáp án: <strong>The / Ø</strong>).',
        '<strong>Bước 2 (Câu 2 — 3 từ):</strong> <em>feeling tired</em> (không khỏe, mệt mỏi) → thành ngữ <strong>under the weather</strong>.',
        '<strong>Bước 3 (Câu 3):</strong> Phân hủy sinh học trong bãi rác là <strong>break down</strong> → điền <strong>break</strong>.'
      ]
    },
    practice: {
      q: 'Hoàn thành 2 câu sau (trích đề NSHM Q2): (1) The small donation is just ______ in the ocean. (2) These three Rs ______ “Reduce, Reuse, and Recycle”.',
      opts: [
        'A. a wave / stand up',
        'B. a drop / stand for',
        'C. a fish / ask for',
        'D. a drop / turn into'
      ],
      ans: 1,
      exp: 'Thành ngữ <strong>a drop in the ocean</strong> = như muối bỏ biển (quá nhỏ bé); cụm động từ <strong>stand for</strong> = viết tắt của.'
    }
  }
];
