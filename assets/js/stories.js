// Tình huống minh họa (phần Chuyện) và hình tương tác cho từng chủ đề.
// Chỉ dùng dữ kiện có trong bài ôn tập hoàn chỉnh (cập nhật 27/10/2026).
window.STORIES = {
  a: {
    short: "Khung xương của môn học",
    story: [
      "Ở Việt Nam, bốn nhóm người cùng gọi mình là Chăm. Nhóm Jat chỉ theo tín ngưỡng bản địa, thờ tổ tiên và đa thần. Nhóm Ahiér hỏa táng người chết, kiêng thịt bò và thịt heo, thờ cả Shiva lẫn Allah. Nhóm Bani/Awal chôn cất, kiêng thịt heo, mộ quay về hướng Tây. Nhóm Chăm Islam cầu nguyện năm lần mỗi ngày theo Islam Sunni chính thống.",
      "Cùng một dân tộc mà bốn cách sống đạo. Muốn hiểu vì sao, phải nhìn tôn giáo Chăm như một ngôi tháp được xây qua nhiều đời: mỗi đời trát thêm một lớp, không ai đập lớp cũ.",
    ],
    hook: "Đạo Ahiér, đạo Bani là tín ngưỡng dân gian hay tôn giáo, và năm ý nào xuyên suốt mọi câu hỏi của môn?",
    fig: {
      type: "layers",
      title: "Ngôi tháp ba lớp",
      note: "Người thợ Chăm không đập lớp cũ mà trát các lớp dính vào nhau.",
      layers: [
        { k: "Chóp", name: "Lớp Islam", when: "xây thêm sau thế kỷ XV", items: ["Po Awluah", "Ramawan", "kiêng heo"] },
        { k: "Thân", name: "Lớp Ấn Độ", when: "thời Champa, tầng cung đình", items: ["Shiva", "linga", "hỏa táng", "kiêng bò"] },
        { k: "Móng", name: "Tín ngưỡng bản địa Nam Đảo", when: "tầng dân thường", items: ["thần đất", "thần lúa", "tổ tiên", "mẫu hệ"] },
      ],
    },
  },
  topics: {
    1: {
      short: "Tổng quan về Ấn Độ",
      story: [
        "Hãy hình dung tuyến thương mại biển qua vịnh Bengal, nối Ấn Độ với Đông Nam Á. Bài ôn ghi: thương nhân đi cùng tu sĩ; trên thuyền buôn có tu sĩ Bà-la-môn và tăng sĩ Phật giáo lo cúng tế cầu an, và họ truyền đạo ở những nơi thuyền đợi gió mùa.",
        "Theo đường ấy, Ấn Độ gửi sang một “gói văn hóa”: chữ Phạn, sử thi, tôn giáo, mô hình vương quyền. Theo Le Thi Hang Nga (2020), Hindu giáo đến vùng đất Việt Nam ngày nay khoảng thế kỷ I SCN, và dấu ấn của nó còn thấy trong các nền văn hóa Phù Nam, Óc Eo, Champa.",
      ],
      hook: "Đất nước bên kia vịnh Bengal có gì về địa lý, lịch sử, tôn giáo, để đủ sức gửi sang Champa cả tôn giáo, chữ viết lẫn sử thi?",
      fig: {
        type: "trio",
        title: "Mẹo “4 - 4 - 2”",
        items: [
          { big: "4", label: "tôn giáo bản địa", detail: "Hindu, Phật, Jaina, Sikh" },
          { big: "4", label: "đẳng cấp (varna)", detail: "Brahmin, Kshatriya, Vaishya, Shudra" },
          { big: "2", label: "sông mẹ", detail: "sông Ấn, sông Hằng" },
        ],
      },
      docThem: "Durant (2004) <em>Lịch sử văn minh Ấn Độ</em>; Flood (1996) <em>An Introduction to Hinduism</em>, chương 1-2.",
    },
    2: {
      short: "Veda, Bàlamôn, Hindu và Phật giáo",
      story: [
        "Kinh Veda được coi là Śruti, “điều được nghe”, thiên khải, không do người viết ra. Trung tâm của Veda giáo là tế lửa, và thần lửa là Agni.",
        "Đức Phật Gautama (thế kỷ V TCN), xuất thân đẳng cấp Kshatriya, lập ra một con đường khác: Phật giáo bác thẩm quyền Veda, phê phán tế lễ giết vật và đẳng cấp do sinh ra. Về sau, Hindu giáo lại “thu nạp” bằng cách coi Đức Phật là một hóa thân của Vishnu.",
        "Còn ở người Chăm hôm nay, thần lửa Agni thành Yang Apui, và lớp Veda vẫn còn sống trong kinh của thầy Basaih.",
      ],
      hook: "Bốn truyền thống này nối nhau thế nào: ai kế thừa ai, ai phản biện ai, ai thu nạp lại ai?",
      fig: {
        type: "steps",
        title: "Mẹo “cây và cành”",
        steps: [
          { k: "Gốc", name: "Veda giáo", text: "Kho kinh thiên khải (Śruti), 4 bộ Ṛg, Sāma, Yajur, Atharva; thờ thần tự nhiên; trung tâm là tế lửa." },
          { k: "Thân cây", name: "Bàlamôn giáo", text: "Do tăng lữ chăm: Veda thiên khải, tế lễ vạn năng, Bà-la-môn tối thượng; Brahman đồng nhất Ātman." },
          { k: "Tán cây", name: "Hindu giáo", text: "Lan rộng ra dân gian: Brahma - Vishnu - Shiva, sùng tín (bhakti), hai sử thi, linga - yoni, bò Nandin." },
          { k: "Cây bên cạnh", name: "Phật giáo", text: "Rễ chạm rễ cây kia (cùng nghiệp, luân hồi) nhưng vươn theo hướng ngược lại: vô ngã, không đẳng cấp." },
        ],
      },
      docThem: "Witzel (2003); Olivelle (1998); Jamison &amp; Brereton (2014); Bronkhorst (2007, 2011, 2015, 2020); Lorenzen (1999); Hopkins &amp; Schweig (2025); Gombrich (2009); Doãn Chính (2008); <em>Bhagavad Gita</em> (2010).",
    },
    3: {
      short: "Champa và sự du nhập Hindu giáo",
      story: [
        "Năm 658, tên “Nagara Campa” lần đầu xuất hiện trên bia Mỹ Sơn và Đồng Dương. Sử Trung Hoa gọi vùng đất này là Lâm Ấp (thế kỷ II-VIII), Hoàn Vương (thế kỷ VIII-IX), từ thế kỷ IX gọi là Chiêm Thành.",
        "Trong đền ở Mỹ Sơn, linga mang tên vua ghép với tên thần: Bhadreśvara là Bhadravarman cộng Īśvara. Bài ôn ví Hindu giáo đến Champa như một “bộ triều phục” may theo khuôn Ấn Độ: vua mặc khi lên ngôi, khi dựng tháp, khi khắc bia; dân làng vẫn mặc áo vải thường.",
      ],
      hook: "Hindu giáo vào Champa bằng con đường nào, khi nào, và vì sao chỉ phủ lên tầng trên của xã hội?",
      fig: { type: "timeline-lead", title: "Các mốc lịch sử Champa" },
      docThem: "Maspero (1928); Nguyễn Văn Quý (2024); Trương Văn Món (2023b), tham luận, mục 3.2.3; Trần Kỳ Phương &amp; Nakamura (2008).",
    },
    4: {
      short: "Đền tháp và hệ thống thần linh",
      story: [
        "Bước qua gopura, tháp cổng. Đi tiếp qua mandapa, tiền sảnh. Trước mặt là kalan, tháp chính, cửa nhìn về phía mặt trời mọc. Ngôi tháp vuông nhiều tầng thu nhỏ dần lên cao: đó là núi Meru, nơi thần ngự.",
        "Lòng tháp tối. Ở giữa là bệ yoni - linga có rãnh thoát nước thiêng. Ở Po Klaong Garai, linga khắc mặt vua. Ở Po Romé, tượng vua nhiều tay trên yoni lại đội mũ ống kiểu mũ Fez của Islam. Tháp chỉ mở cửa trong vài lễ lớn mỗi năm.",
      ],
      hook: "Một ngôi tháp gạch được dựng theo ý niệm gì, và các vị thần Ấn Độ đã đổi tên, đổi vai ra sao khi về với người Chăm?",
      fig: {
        type: "steps",
        title: "Đi vào quần thể tháp",
        steps: [
          { k: "Gopura", name: "Tháp cổng", text: "Lối vào quần thể. Bố cục thường theo trục Đông - Tây." },
          { k: "Mandapa", name: "Tiền sảnh", text: "Gian tiếp theo trên trục chính, trước tháp chính." },
          { k: "Kalan", name: "Tháp chính", text: "Tượng trưng núi Meru; cửa chính thường quay về hướng Đông; giữa lòng tháp là bệ yoni - linga." },
          { k: "Kosagrha", name: "Tháp lửa hoặc kho", text: "Nằm bên cạnh trục chính." },
        ],
      },
      docThem: "Đổng Thành Danh (2016); Nguyễn Thị Thu Thủy (2017); Quảng Đại Tuyên (2022); Đổng Thành Danh &amp; Hoàng Văn Chung (2022), mục 1.",
    },
    5: {
      short: "Giáo lý, niềm tin, triết lý",
      story: [
        "Kinh tang lễ của người Chăm Ahiér nói đến ba cõi: dương, âm, thiên đường. Đời người là nao ikak, một “chuyến đi buôn”, một cõi tạm.",
        "Người chết được hỏa táng; chín mảnh xương trán được giữ lại để nhập Kut, về với tổ tiên. Nghe qua thì rất Ấn Độ: hỏa táng, luân hồi, kiêng bò. Nhưng tục Kut không có ở Ấn Độ: người Ấn rải tro xuống sông Hằng. Người Chăm Ahiér cũng không có kinh Vệ-đà mà tin triết lý Po Kuk, và thờ cả Allah.",
      ],
      hook: "Đạo Ahiér giống Ấn giáo ở đâu, khác ở đâu, và vì sao gọi đây là một tôn giáo đã bản địa hóa?",
      fig: {
        type: "sort",
        title: "Mẹo “5 giống - 5 khác”",
        prompt: "Chạm từng thẻ, chọn: giống Ấn giáo hay đặc trưng Chăm?",
        bins: ["Giống Ấn giáo", "Khác: đặc trưng Chăm"],
        items: [
          { t: "Nghiệp (Karma)", b: 0 },
          { t: "Luân hồi (jalan pajiéng)", b: 0 },
          { t: "Giải thoát bằng thiền định (Adhia)", b: 0 },
          { t: "Đẳng cấp, nhưng rất mờ nhạt", b: 0 },
          { t: "Kiêng bò, chết thì hỏa táng", b: 0 },
          { t: "Không có kinh Vệ-đà, tin triết lý Po Kuk", b: 1 },
          { t: "Giữ 9 mảnh xương trán nhập Kut", b: 1 },
          { t: "Thờ cúng tổ tiên (muk kei)", b: 1 },
          { t: "Làm lễ Rija", b: 1 },
          { t: "Thờ cả Allah ở thánh đường", b: 1 },
        ],
      },
      docThem: "Vũ Thị Thu Hà &amp; Đổng Thành Danh (2022); Trương Văn Món (2022); Trương Văn Món (2023a), <em>Văn hóa - Lịch sử Champa</em>, tập III, tr. 27-51 (rất nên đọc).",
    },
    6: {
      short: "Tu sĩ Po Adhia, Basaih",
      story: [
        "Lễ Katê ở đền tháp. Trước khi các vị thần xứ sở được ca ngợi, phải có người mở màn. Po Adhia, Cả sư, chủ trì; các Basaih đọc kinh cúng thần lửa, tẩy uế đền tháp, xin phép Po Ginuer Mantri, thần giữ cửa tháp, cho mở cửa.",
        "Chỉ sau đó thầy Kadhar mới kéo đàn kanhi hát ca ngợi Po Ina Nagar, Po Klaong Garai, Po Romé, và Muk Pajau múa. Người mở màn mặc áo dài trắng, quấn khăn trắng có tua đỏ; giỏ Bangarac là vật bất ly thân của Cả sư.",
      ],
      hook: "Basaih là ai, lên chức bằng cách nào, và trong nghi lễ đền tháp, trong tang lễ, họ đảm nhận phần nào?",
      fig: {
        type: "steps",
        title: "Chuỗi cấp bậc Basaih",
        ladder: true,
        steps: [
          { k: "Nhập môn", name: "Ndung Akaok", text: "Lễ nhập môn, bước đầu vào hàng Paseh (Basaih)." },
          { k: "Bậc 2", name: "Liah", text: "Cấp tiếp theo trong hàng Paseh." },
          { k: "Bậc 3", name: "Puah", text: "Cấp trên Liah, dưới Po Bac." },
          { k: "Phó Cả sư", name: "Po Bac", text: "Còn gọi Ginuer Bac; ở Bình Thuận gọi Po Tapah." },
          { k: "Cả sư", name: "Po Adhia", text: "Đứng đầu một khu đền tháp; giữ bộ kinh Agal Bac; chủ trì lễ nhập Kut." },
        ],
        note: "Điều kiện: nam giới Ahiér, nối nghiệp cha, có vợ con, thông thạo chữ Chăm và kinh kệ; các lễ tôn chức tốn kém (trung bình từ 50 triệu đồng, kéo dài 2-10 ngày). Các tác giả chia cấp bậc khác nhau: xem bảng ở phần Hiểu.",
      },
      docThem: "Đổng Thành Danh (2017a); Trương Văn Món (2017); Đổng Văn Dinh (2021); Đổng Thành Danh &amp; Hoàng Văn Chung (2022).",
    },
    7: {
      short: "Lịch Saka và lịch Chăm",
      story: [
        "Trên tấm bia Đồng Dương có ghi năm 797. Đó không phải năm Dương lịch mà là năm Saka. Cộng 78, ta được 875: năm vua Indravarman II lập Phật viện Đồng Dương.",
        "Bia ký Champa ghi năm theo kỷ nguyên Saka của Ấn Độ. Đến nay chữ Saka vẫn còn trong tên lịch của người Chăm: Sakawi, tức Saka cộng Jawi. Thứ Hai của người Chăm gọi là Thom, từ chữ Phạn Soma. Còn trong 12 con giáp, con rùa đứng vào chỗ con khỉ.",
      ],
      hook: "Lịch Chăm hôm nay giữ lại gì của lịch Saka, và đã bản địa hóa, Islam hóa những gì?",
      fig: { type: "calc", title: "Mẹo “+78” và “1 - 4 - 7 - 9 - 11”" },
      docThem: "“Tìm hiểu về lịch Chăm” (theo tư liệu Thiên Sanh Cảnh); “Cham calendar” (Wikipedia); Bá Văn Quyến (2013). Sách chính của thầy là Sakaya (2016) <em>Lịch pháp của người Chăm</em>, chưa có bản điện tử.",
    },
    8: {
      short: "Văn hóa vật thể",
      story: [
        "Ở làng Bàu Trúc, người làm gốm là phụ nữ; mẹ truyền cho con gái. Họ không dùng bàn xoay: người thợ đi vòng quanh khối đất để tạo hình. Gốm không tráng men, nung lộ thiên bằng củi và rơm, ra màu hồng, đỏ tự nhiên.",
        "Ngày 29/11/2022, UNESCO ghi danh nghệ thuật làm gốm của người Chăm vào Danh sách di sản văn hóa phi vật thể cần bảo vệ khẩn cấp.",
      ],
      hook: "Nhà ở, trang phục, ẩm thực, nghề thủ công của người Chăm Ahiér mang dấu ấn tôn giáo và mẫu hệ ra sao?",
      fig: {
        type: "trio",
        title: "Mẹo “Gốm không xoay, lửa không lò”",
        items: [
          { big: "Không", label: "bàn xoay", detail: "người thợ đi vòng quanh khối đất" },
          { big: "Không", label: "men", detail: "không tráng men; màu hồng, đỏ tự nhiên" },
          { big: "Không", label: "lò", detail: "nung lộ thiên bằng củi, rơm" },
        ],
        note: "Ba chữ “không” là nét cổ của nghề. Lý do “khẩn cấp” mà bài ôn nêu: đô thị hóa làm khó tìm nguyên liệu, khó thích ứng thị trường, người trẻ ít theo nghề.",
      },
      docThem: "Bá Văn Quyến (2013); Bá Minh Truyền (2022); Trần Thị Thái (2023); Huỳnh Diệp Trâm Anh &amp; Phạm Xuân Hậu (2018).",
    },
    9: {
      short: "Văn hóa phi vật thể",
      story: [
        "Trên lá buông, người xưa khắc chữ bằng bút thép hơ nóng rồi bôi mực than. Nay việc chép đã thất truyền: tu sĩ chỉ dùng bản ông cha để lại. Trong cộng đồng còn trên dưới 50 văn bản, khoảng 4.000 trang, do Cả sư các đền tháp ở Ninh Thuận, Bình Thuận giữ.",
        "Đứng đầu các bản kinh, bùa chú là Homkar, gốc từ âm Om. Thầy Món nhấn mạnh: những động tác người ngoài tưởng là “ma thuật” khi Cả sư hành lễ thực ra được ghi rõ trong kinh, đó là biểu tượng của thần Shiva.",
      ],
      hook: "Người Chăm viết bằng những loại chữ nào, văn chương có những thể loại gì, và bùa chú nằm ở đâu trong kho văn bản ấy?",
      fig: {
        type: "steps",
        title: "Ba thời kỳ chữ viết gốc Phạn",
        steps: [
          { k: "Cổ đại", name: "Bia đá", text: "Chữ Phạn và Chăm cổ. Võ Cạnh là bia chữ Phạn sớm nhất tìm thấy ở Champa (niên đại còn tranh luận); Đông Yên Châu là văn bản tiếng Chăm cổ đầu tiên." },
          { k: "Trung đại", name: "Lá buông, giấy", text: "Akhar Rik (chữ thiêng, viết bùa chú), Akhar Yok (chữ “bí ẩn”), Akhar Tuer (chữ “treo”, viết tắt)." },
          { k: "Hiện đại", name: "Giấy", text: "Akhar Thrah, chữ phổ thông; xuất hiện lần đầu trên bia Po Romé (thế kỷ XVII)." },
        ],
      },
      docThem: "Thành Phần (2011); Trương Văn Món (2015).",
    },
    10: {
      short: "Nghi lễ vòng đời",
      story: [
        "Bốn ngày tang lễ của người Chăm Ahiér được dựng như một lần thai nghén. Rạp tang có hình người phụ nữ mang thai nằm ngửa; thi hài trong rạp là thai nhi. Ba bộ ông táo là chín hòn đá, chín tháng.",
        "Sáng ngày thứ tư của tang lễ, người ta đập vỡ một ông táo cho thêm “10 ngày”. Giữa đường, giàn khiêng xoay đầu: thai nhi trở dạ. Lửa bén giàn thiêu là lúc lọt lòng. Người Chăm tiễn người chết bằng cách cho họ được sinh ra một lần nữa.",
      ],
      hook: "Trong cả vòng đời người Chăm Ahiér, vì sao tang lễ là nghi lễ giữ nhiều yếu tố Bàlamôn nhất?",
      fig: { type: "rebirth", title: "Tang lễ là một lần sinh lại" },
      docThem: "Phan Quốc Anh (2005); Trương Văn Món (2021); Trần Thị Thái (2022); Đổng Thành Danh (2017b).",
    },
    11: {
      short: "Âm nhạc và thánh ca",
      story: [
        "Trước khi thiêu, ông Daoh hát ru hồn người chết: đời là cõi tạm, như một cuộc đi buôn dài. Trong đám thiêu “bốn thầy”, bốn cây đàn kanhi khấn suốt bốn ngày đêm.",
        "Đàn kanhi có bầu bằng mai rùa núi, cần tre, cung kéo bằng lông đuôi ngựa, và không bao giờ tấu chung nhạc cụ khác. Ở lễ Rija, thầy Maduen đặt trống paranưng trước ngực, vỗ bằng ngón tay: tiếng nhỏ, trầm, nhưng giữ vai chỉ huy.",
      ],
      hook: "Ba nhánh chức sắc dùng ba kiểu âm nhạc nào, và một bài thánh ca ở đền tháp được dựng ra sao?",
      fig: { type: "body", title: "Mẹo “Đầu - Thân - Chân”" },
      docThem: "Đổng Thành Danh &amp; Hoàng Văn Chung (2022); Đàng Năng Hòa (2012, 2025).",
    },
    12: {
      short: "Ahiér, Awal và các dân tộc",
      story: [
        "Truyện dân gian kể: có một người chết nằm bên đường. Người Awal tốt bụng chôn cất; heo đào hố, dông mang nước rửa xác. Vì thế người Awal chôn người chết và kiêng heo, kiêng dông.",
        "Người Ahiér chê xác hôi, nên phải làm lễ bên thi hài, hỏa táng, và phải nhờ bò Kapil chở về với tổ tiên; vì thế kiêng bò. Người chết bên đường ấy là thần giả dạng.",
      ],
      hook: "Hai cộng đồng khác đạo nhưng sống chung: họ được ghép thành cặp ra sao, và vì sao ít xung đột?",
      fig: {
        type: "sort",
        title: "Mẹo “Hai vợ chồng chung một nhà”",
        prompt: "Mỗi thẻ thuộc phía nào trong cặp lưỡng hợp?",
        bins: ["Ahiér (nam, chồng)", "Awal (nữ, vợ)"],
        items: [
          { t: "Homkar số 3", b: 0 },
          { t: "Homkar số 6", b: 1 },
          { t: "Tu sĩ Basaih", b: 0 },
          { t: "Tu sĩ Po Acar", b: 1 },
          { t: "Thần cũ (yang klak)", b: 0 },
          { t: "Thần mới (yang biruw)", b: 1 },
          { t: "Chủ trì lễ Katê", b: 0 },
          { t: "Chủ trì lễ Ramawan", b: 1 },
          { t: "Thờ ở tháp (bimong)", b: 0 },
          { t: "Thờ ở thánh đường (sang magik)", b: 1 },
          { t: "Áo tu sĩ cổ hình trái tim", b: 0 },
          { t: "Áo tu sĩ cổ tròn", b: 1 },
        ],
      },
      docThem: "Trương Văn Món (2023b), tham luận (bài tổng quan quan trọng nhất của môn, nên đọc trọn); Đổng Thành Danh (2020); Nguyễn Bình &amp; Đỗ Duy Hưng (2022); Trương Văn Món, <em>Văn hóa - Lịch sử Champa</em>, tập IV (bản thảo, phần Islam ở Champa); Durant, <em>Lịch sử văn minh Ả Rập</em> (Nguyễn Hiến Lê dịch).",
    },
    13: {
      short: "Po Ina Nagar, tháp Bà Nha Trang",
      story: [
        "Trên đồi Cù Lao, cửa sông Cái, Nha Trang, tháp chính thờ một nữ thần mười tay ngồi trên bệ yoni. Thân tượng là Bhagavatī, nữ thần diệt quỷ gốc Ấn. Đầu tượng đã được thay, sơn son thếp vàng theo kiểu nữ thần Việt.",
        "Thầy Món gọi đó là “nửa Chăm nửa Việt, đầu Việt thân Chăm”. Người Chăm gọi bà là Po Ina Nagar, Mẹ xứ sở. Người Việt gọi bà là Thiên Y A Na.",
      ],
      hook: "Một nữ thần đã đổi áo mấy lần, và mỗi lần đổi nói gì về cộng đồng đang thờ bà?",
      fig: {
        type: "steps",
        title: "Mẹo “Ba lần đổi áo”",
        robes: true,
        steps: [
          { k: "Áo Ấn Độ", name: "Bhagavatī", text: "Devī, vợ Shiva. Theo bia ký, năm 784 vua Satyavarman dựng tượng nữ thần Bhagavatī đầu tiên." },
          { k: "Áo Chăm", name: "Po Ina Nagar", text: "Mẹ xứ sở, nữ thần sáng thế; năm 1050 được tôn danh hiệu Yang Pu Nagara; về sau thêm lớp Islam qua Po Kuk." },
          { k: "Áo Việt", name: "Thiên Y A Na", text: "Người Việt tiếp nhận từ thế kỷ XVII; bia Phan Thanh Giản (1856); nhà Nguyễn sắc phong nhiều lần." },
        ],
        note: "Bức tượng ở tháp chính giữ lại cả hai lớp áo cuối: thân Chăm, đầu Việt.",
      },
      docThem: "Trần Thị An (2021); Bá Minh Truyền (2025); Trần Kỳ Phương &amp; Nakamura (2008).",
    },
    14: {
      short: "Po Ina Nagar và Mariamman",
      story: [
        "Số 45 Trương Định, giữa Sài Gòn. Cổng đền ghi “Đền Bà Mariamman”; người Việt quen gọi Chùa Bà Ấn. Người Chettiar gốc Tamil Nadu dựng nơi đây đầu thế kỷ XX, ban đầu chỉ là miếu nhỏ mái tôn; năm 1950-1952 xây lại theo kiến trúc Nam Ấn.",
        "Sau 1975, có lúc một phần đền thành xưởng nhang. Mở lại năm 1990, từ đó người Việt đến thờ đông hơn người Ấn. Thứ Sáu là ngày của Mẹ Śakti theo Hindu giáo; mồng 1 và 15 âm lịch là ngày của người Việt: hai “thời gian thiêng” trong cùng một ngôi đền.",
      ],
      hook: "Cùng là nữ thần mẹ gốc Ấn, vì sao Po Ina Nagar và Mariamman lại biến đổi theo hai cách khác nhau đến thế?",
      fig: { type: "compare", title: "Mẹo “Hạt giống và chậu cây”" },
      docThem: "Le Thi Hang Nga (2020); dùng thêm tài liệu của chủ đề 13.",
    },
  },
  days: [
    { d: 1, label: "Ngày 1", items: ["a", 1, 2, 3] },
    { d: 2, label: "Ngày 2", items: [4, 5, 6] },
    { d: 3, label: "Ngày 3", items: [7, 8, 9, 10] },
    { d: 4, label: "Ngày 4", items: [11, 12, 13, 14] },
    { d: 5, label: "Ngày 5", items: ["kiem-tra", "dem-truoc"], note: "Làm hết 50 câu, xem lại những câu sai, rồi đọc phần tóm tắt đêm trước ngày thi." },
  ],
  numbers: [
    { n: "78", a: "Năm 1 Saka = năm 78 SCN. Đổi năm Saka sang Dương lịch thì cộng 78." },
    { n: "192", a: "Khu Liên lập nước Lâm Ấp (theo sử Trung Hoa)." },
    { n: "658", a: "Tên “Nagara Campa” lần đầu trên bia Mỹ Sơn và Đồng Dương." },
    { n: "774 / 784", a: "Tháp Bà bị cướp phá / vua Satyavarman dựng lại bằng gạch đá." },
    { n: "875", a: "Vua Indravarman II lập Phật viện Đồng Dương." },
    { n: "1050", a: "Nữ thần tháp Bà được tôn danh hiệu Yang Pu Nagara." },
    { n: "1471", a: "Lê Thánh Tông chiếm Vijaya: văn minh Ấn giáo ở Champa suy tàn." },
    { n: "1627-1651", a: "Vua Po Romé trị vì, dung hòa Ahiér - Awal." },
    { n: "1832", a: "Minh Mạng bãi bỏ Thuận Thành trấn: Champa chấm dứt." },
    { n: "1856", a: "Phan Thanh Giản soạn bia Thiên Y A Na ở tháp Bà." },
    { n: "9", a: "Mảnh xương trán giữ trong hộp klaong để nhập Kut." },
    { n: "29/11/2022", a: "UNESCO ghi danh nghệ thuật làm gốm của người Chăm (cần bảo vệ khẩn cấp)." },
  ],
};
