// Đoạn vào đề và hình tương tác cho từng chủ đề.
// Chỉ dùng dữ kiện có trong bài ôn tập hoàn chỉnh (cập nhật 27/10/2026).
window.STORIES = {
  a: {
    short: "Khung xương của môn học",
    story: [
      "Sách báo thường gọi tôn giáo của người Chăm bằng hai tên: “Chăm Bàlamôn” và “Chăm Hồi giáo”. Người Chăm thì tự gọi mình theo tôn giáo, bằng bốn tên: Chăm Jat, Chăm Ahiér, Chăm Bani/Awal và Chăm Islam. Theo đó, Chăm Jat là nhóm chỉ theo tín ngưỡng bản địa, thờ tổ tiên và đa thần; Chăm Ahiér là nhóm theo đạo gốc Bàlamôn, hỏa táng người chết, kiêng thịt bò; Chăm Bani/Awal là nhóm chịu ảnh hưởng Islam, chôn người chết, kiêng thịt heo; Chăm Islam là nhóm theo Islam Sunni chính thống (Trương Văn Món, 2023a, tr. 27-32). Thầy Món đề nghị dùng bốn tên tự gọi này; “Chăm Bàlamôn” hay “Chăm Hồi giáo Bani” chỉ là thuật ngữ tạm hiểu (Trương Văn Món, 2023a, tr. 40-42). Web này dùng tên gọi theo cách người Chăm tự gọi mình.",
      "Vì sao cùng một dân tộc lại có bốn cách sống đạo? Vì tôn giáo người Chăm hình thành qua ba lớp. Lớp gốc là tín ngưỡng bản địa Nam Đảo: thần đất, thần lúa, tổ tiên, mẫu hệ. Lớp thứ hai là Hindu giáo đến từ Ấn Độ thời Champa: Shiva, linga, hỏa táng, kiêng bò. Lớp thứ ba là Islam, đến sau thế kỷ XV: Po Awluah, Ramawan, kiêng heo. Lớp sau không xóa lớp trước; mỗi nhóm Chăm giữ các lớp ấy đậm nhạt khác nhau.",
    ],
    hook: "Đạo Ahiér, đạo Bani là tín ngưỡng dân gian hay tôn giáo, và năm ý nào xuyên suốt mọi câu hỏi của môn?",
    fig: {
      type: "layers",
      title: "Ba lớp trong tôn giáo người Chăm",
      note: "Lớp sau không xóa lớp trước: cả ba lớp cùng có mặt trong đạo Ahiér hôm nay.",
      layers: [
        { k: "Lớp 3", name: "Lớp Islam", when: "xây thêm sau thế kỷ XV", items: ["Po Awluah", "Ramawan", "kiêng heo"] },
        { k: "Lớp 2", name: "Lớp Ấn Độ", when: "thời Champa, tầng cung đình", items: ["Shiva", "linga", "hỏa táng", "kiêng bò"] },
        { k: "Lớp 1", name: "Tín ngưỡng bản địa Nam Đảo", when: "tầng dân thường", items: ["thần đất", "thần lúa", "tổ tiên", "mẫu hệ"] },
      ],
    },
  },
  topics: {
    1: {
      short: "Tổng quan về Ấn Độ",
      story: [
        "Hindu giáo ở Việt Nam có gốc từ Ấn Độ. Theo Le Thi Hang Nga (2020), Hindu giáo đến vùng đất Việt Nam ngày nay khoảng thế kỷ I SCN; dấu ấn của nó còn trong các nền văn hóa Phù Nam, Óc Eo, Champa.",
        "Con đường đến là đường biển nối Ấn Độ với Đông Nam Á. Trên thuyền buôn có tu sĩ Bà-la-môn và tăng sĩ Phật giáo lo cúng tế cầu an; họ truyền đạo ở những nơi thuyền đợi gió mùa. Cùng với tôn giáo, Ấn Độ đưa sang chữ Phạn, sử thi và mô hình vương quyền. Vì vậy, muốn hiểu Hindu giáo ở Việt Nam, trước hết cần biết Ấn Độ: địa lý, lịch sử, tộc người, văn hóa - tôn giáo, kinh tế - chính trị.",
      ],
      hook: "Ấn Độ là đất nước thế nào, và vì sao văn hóa Ấn Độ đến được Champa?",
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
        "Bốn tên gọi Veda giáo, Bàlamôn giáo, Hindu giáo và Phật giáo rất dễ lẫn. Ba tên đầu là ba giai đoạn nối nhau của cùng một truyền thống: Vệ-đà → Bàlamôn → Ấn giáo chính thống (Trương Văn Món, 2023a, tr. 33). Theo đó, Veda giáo là đạo của kinh Veda, được coi là Śruti, “điều được nghe”, thiên khải; trung tâm là tế lửa, thần lửa là Agni. Bàlamôn giáo là giai đoạn tầng lớp tăng lữ Bà-la-môn nắm đạo: tế lễ vạn năng, Bà-la-môn tối thượng. Hindu giáo là giai đoạn đạo lan rộng ra dân gian.",
        "Phật giáo thì ra đời bên ngoài dòng ấy. Đức Phật Gautama (thế kỷ V TCN) bác thẩm quyền Veda, phê phán tế lễ giết vật và đẳng cấp do sinh ra. Về sau, Hindu giáo lại coi Đức Phật là một hóa thân của Vishnu. Ở người Chăm hôm nay, thần lửa Agni thành Yang Apui, và lớp Veda vẫn còn trong kinh của thầy Basaih.",
      ],
      hook: "Veda, Bàlamôn, Hindu và Phật giáo khác nhau ra sao, và nối với nhau thế nào?",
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
        "Champa là vương quốc cổ ở miền Trung Việt Nam, gồm năm tiểu quốc trải từ Quảng Bình đến Bình Thuận ngày nay (Nguyễn Văn Quý, 2024). Tên tự gọi “Nagara Campa” xuất hiện lần đầu trên bia Mỹ Sơn và Đồng Dương năm 658. Sử Trung Hoa gọi vùng đất này theo từng thời: Lâm Ấp (thế kỷ II-VIII), Hoàn Vương (thế kỷ VIII-IX), từ thế kỷ IX là Chiêm Thành.",
        "Hindu giáo đến Champa theo đường thương mại biển, khoảng thế kỷ I-II SCN, và chủ yếu ở tầng trên: vua, quý tộc, tăng lữ. Chẳng hạn, linga ở đền mang tên vua ghép với tên thần: Bhadreśvara là Bhadravarman cộng Īśvara. Tầng dưới vẫn giữ tín ngưỡng bản địa; Phan Quốc Anh nói Bàlamôn giáo “chỉ đến được với tầng lớp trên”.",
      ],
      hook: "Hindu giáo vào Champa bằng đường nào, khi nào, và vì sao chủ yếu ở tầng vua chúa, quý tộc?",
      fig: { type: "timeline-lead", title: "Các mốc lịch sử Champa" },
      docThem: "Maspero (1928); Nguyễn Văn Quý (2024); Trương Văn Món (2023b), tham luận, mục 3.2.3; Trần Kỳ Phương &amp; Nakamura (2008).",
    },
    4: {
      short: "Đền tháp và hệ thống thần linh",
      story: [
        "Đền tháp Chăm được xây theo ý niệm núi Meru, nơi thần ngự. Vì vậy tháp chính (kalan) có thân vuông, nhiều tầng thu nhỏ dần lên cao, cửa chính thường quay về hướng Đông. Một quần thể tháp thường có tháp cổng (gopura), tiền sảnh (mandapa) và tháp chính; giữa lòng tháp chính là bệ yoni - linga.",
        "Thần trong tháp có gốc Ấn Độ, nhưng khi về với người Chăm thì đổi tên, đổi vai. Chẳng hạn, ở tháp Po Klaong Garai, linga khắc mặt vua; ở tháp Po Romé, tượng vua nhiều tay trên yoni lại đội mũ Fez của Islam. Thần gốc Ấn được thờ chung với thần bản địa và thần gốc Islam.",
      ],
      hook: "Đền tháp Chăm được xây thế nào, thờ ai, và các vị thần Ấn Độ đã đổi thành thần Chăm ra sao?",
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
        "Người Chăm Ahiér hay bị gọi là “Chăm Bàlamôn”, như thể họ theo đúng Bàlamôn giáo Ấn Độ. Thực ra đạo Ahiér chỉ giống Ấn giáo một phần. Giống ở chỗ tin nghiệp, luân hồi, hỏa táng người chết và kiêng bò. Khác ở chỗ không có kinh Vệ-đà mà tin triết lý Po Kuk, thờ cả Allah, và giữ chín mảnh xương trán của người chết để nhập Kut dòng mẹ; tục Kut không có ở Ấn Độ.",
        "Đạo Ahiér có đủ các yếu tố của một tôn giáo: giáo lý (Sakkarai Po Kuk), giáo luật (adat cam), giáo lịch (Sakawi Ahiér), tu sĩ và kinh (Agal Bac). Vì vậy thầy Món gọi đây là một tôn giáo dân tộc đã bản địa hóa.",
      ],
      hook: "Đạo Hindu của người Chăm còn giống Ấn giáo ở đâu, và đã thành đạo riêng của người Chăm ở đâu?",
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
        "Basaih là tầng lớp tu sĩ chuyên nghiệp của người Chăm Ahiér. Người đứng đầu mỗi khu đền tháp là Po Adhia, còn gọi là Cả sư. Họ không làm mọi việc một mình: một lễ ở tháp cần nhiều nhóm chủ lễ, mỗi nhóm một phần việc (Đổng Thành Danh, 2017a).",
        "Chẳng hạn, trong lễ Katê, Po Adhia chủ trì; các Basaih đọc kinh khai lễ: cúng thần lửa, tẩy uế đền tháp, xin phép Po Ginuer Mantri, thần giữ cửa tháp, cho mở cửa. Sau đó thầy Kadhar mới kéo đàn kanhi hát ca ngợi Po Ina Nagar, Po Klaong Garai, Po Romé, và Muk Pajau múa.",
      ],
      hook: "Po Adhia và Basaih là ai, lên chức bằng cách nào, và họ làm gì trong lễ ở đền tháp, trong tang lễ?",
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
        "Lịch Saka là lịch của Ấn Độ: năm 1 Saka bằng năm 78 SCN. Bia ký Champa ghi năm theo lịch này. Chẳng hạn, bia Đồng Dương ghi năm 797 Saka; cộng 78, ta được năm 875, năm vua Indravarman II lập Phật viện Đồng Dương.",
        "Lịch người Chăm dùng hôm nay gọi là Sakawi, tức Saka cộng Jawi: lịch gốc Ấn ghép thêm lịch của Islam, dùng chung cho cả Chăm Ahiér và Chăm Awal. Tên ngày vẫn còn dấu Ấn Độ: thứ Hai gọi là Thom, từ chữ Phạn Soma. Còn trong 12 con giáp, con rùa đứng vào chỗ con khỉ.",
      ],
      hook: "Lịch Chăm hôm nay nhận gì từ lịch Saka của Ấn Độ, và thêm gì của riêng mình?",
      fig: { type: "calc", title: "Mẹo “+78” và “1 - 4 - 7 - 9 - 11”" },
      docThem: "“Tìm hiểu về lịch Chăm” (theo tư liệu Thiên Sanh Cảnh); “Cham calendar” (Wikipedia); Bá Văn Quyến (2013). Sách chính của thầy là Sakaya (2016) <em>Lịch pháp của người Chăm</em>, chưa có bản điện tử.",
    },
    8: {
      short: "Văn hóa vật thể",
      story: [
        "Văn hóa vật thể là những gì cầm, nhìn, ở được: ngôi nhà, bộ áo, mâm cơm, cái nồi gốm. Ở người Chăm Ahiér, mỗi thứ ấy đều mang dấu tôn giáo hoặc dấu mẫu hệ.",
        "Chẳng hạn, ở làng Bàu Trúc, người làm gốm là phụ nữ; mẹ truyền cho con gái. Họ không dùng bàn xoay mà đi vòng quanh khối đất để tạo hình. Gốm không tráng men, nung lộ thiên bằng củi và rơm. Ngày 29/11/2022, UNESCO ghi danh nghệ thuật làm gốm của người Chăm vào Danh sách di sản văn hóa phi vật thể cần bảo vệ khẩn cấp.",
      ],
      hook: "Tôn giáo và mẫu hệ hiện ra thế nào trong nhà ở, trang phục, món ăn và nghề thủ công của người Chăm?",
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
        "Văn hóa phi vật thể là phần không cầm nắm được: tiếng nói, chữ viết, văn chương, lời kinh. Tiếng Chăm thuộc ngữ hệ Nam Đảo. Chữ Chăm có hai nguồn: chữ gốc Phạn và chữ gốc Ả Rập.",
        "Kinh sách xưa được khắc trên lá buông bằng bút thép hơ nóng, rồi bôi mực than. Nay việc chép đã thất truyền. Trong cộng đồng còn trên dưới 50 văn bản, khoảng 4.000 trang, do Cả sư các đền tháp ở Ninh Thuận, Bình Thuận giữ. Đứng đầu các bản kinh, bùa chú là Homkar, gốc từ âm Om (Trương Văn Món, 2015).",
      ],
      hook: "Người Chăm viết bằng những loại chữ nào, có những tác phẩm nào, và bùa chú, kinh cúng được giữ ở đâu?",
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
        "Nghi lễ vòng đời là các lễ đánh dấu từng chặng của đời người: sinh, trưởng thành, cưới, chết. Ở người Chăm Ahiér, lễ sinh, lễ trưởng thành, lễ cưới chủ yếu mang tính bản địa; các lễ vòng đời Bàlamôn đã mất. Riêng tang lễ do tăng lữ Basaih lo, nên còn giữ hỏa táng và nhiều biểu tượng gốc Ấn. Mọi lễ vòng đời đều đặt trong bối cảnh mẫu hệ.",
        "Thầy Món đọc tang lễ như một lần sinh lại (Trương Văn Món, 2021). Rạp tang có hình người phụ nữ mang thai nằm ngửa; thi hài trong rạp là thai nhi; ba bộ ông táo là chín hòn đá, ứng với chín tháng. Lửa bén giàn thiêu là lúc lọt lòng: người chết được sinh ra một lần nữa.",
      ],
      hook: "Người Chăm Ahiér làm những lễ gì từ lúc sinh đến lúc chết, và vì sao tang lễ giữ nhiều dấu Bàlamôn nhất?",
      fig: { type: "rebirth", title: "Tang lễ là một lần sinh lại" },
      docThem: "Phan Quốc Anh (2005); Trương Văn Món (2021); Trần Thị Thái (2022); Đổng Thành Danh (2017b).",
    },
    11: {
      short: "Âm nhạc và thánh ca",
      story: [
        "Với người Chăm, âm nhạc là ngôn ngữ để nói chuyện với thần linh. Vì vậy mỗi nhánh chức sắc có nhạc cụ và lối hát riêng. Theo đó, Basaih dùng nhạc cụ làm tín hiệu thiêng; thầy Kadhar hát thánh ca với đàn kanhi, đàn không bao giờ hòa tấu với nhạc cụ khác; thầy Maduen vỗ trống paranưng hát thánh ca trong lễ Rija (Đổng Thành Danh &amp; Hoàng Văn Chung, 2022).",
        "Âm nhạc có mặt cả trong tang lễ. Trước khi thiêu, ông Daoh hát ru hồn người chết, với lời “đời là cõi tạm, như một cuộc đi buôn dài”.",
      ],
      hook: "Ba nhánh chức sắc dùng ba kiểu âm nhạc nào, và một bài thánh ca ở đền tháp được dựng ra sao?",
      fig: { type: "body", title: "Mẹo “Đầu - Thân - Chân”" },
      docThem: "Đổng Thành Danh &amp; Hoàng Văn Chung (2022); Đàng Năng Hòa (2012, 2025).",
    },
    12: {
      short: "Ahiér, Awal và các dân tộc",
      story: [
        "Người Chăm không theo cùng một đạo. Chăm Ahiér theo đạo gốc Bàlamôn; Chăm Awal, còn gọi là Bani, chịu ảnh hưởng Islam; Chăm Islam theo Islam chính thống. Hai tên Ahiér và Awal có nghĩa “sau” và “trước”: Awal là những người theo Po Awluah trước thời vua Po Romé, Ahiér là những người theo sau (Đổng Thành Danh, 2020; Trương Văn Món, 2023).",
        "Lúc đầu, Ahiér và Awal xung đột. Vua Po Romé (1627-1651) dung hòa hai cộng đồng thành một cặp: Awal là nữ, là vợ; Ahiér là nam, là chồng. Từ đó, gần như mọi thứ trong đời sống tôn giáo Chăm đều có hai nửa: lịch, lễ, tu sĩ, nơi thờ, cả hội đồng tôn giáo.",
      ],
      hook: "Người Chăm Ahiér sống với Chăm Bani, Chăm Islam và các dân tộc khác ra sao, và vì sao khác đạo mà ít xung đột?",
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
        "Po Ina Nagar = Po (vị, ngài) + Ina (mẹ) + Nagar (từ chữ Phạn nagara: xứ sở), nghĩa là Mẹ xứ sở. Gốc của bà là nữ thần Bhagavatī của Hindu giáo. Người Chăm bản địa hóa bà thành Mẹ xứ sở, nữ thần sáng thế; người Việt tiếp nhận và gọi bà là Thiên Y A Na.",
        "Nơi thờ bà tiêu biểu là tháp Bà trên đồi Cù Lao, cửa sông Cái, Nha Trang. Tượng ở tháp chính có thân là Bhagavatī mười tay ngồi trên bệ yoni, còn đầu đã được thay theo kiểu nữ thần Việt. Thầy Món gọi đó là tượng “nửa Chăm nửa Việt, đầu Việt thân Chăm”.",
      ],
      hook: "Po Ina Nagar là ai, từ đâu mà có, và vì sao tháp Bà Nha Trang được cả người Chăm lẫn người Việt thờ?",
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
        "Po Ina Nagar và Mariamman đều là nữ thần mẹ gốc Ấn Độ, thuộc truyền thống Devī/Śakti. Po Ina Nagar đến từ thời cổ qua vương quốc Champa và đã biến đổi rất sâu. Mariamman đến muộn, cuối thế kỷ XIX - đầu thế kỷ XX, theo người Chettiar gốc Tamil Nadu, và gần như giữ nguyên diện mạo Nam Ấn.",
        "Bà được thờ ở đền số 45 Trương Định, TP.HCM, mà người Việt quen gọi là Chùa Bà Ấn. Đền dựng đầu thế kỷ XX, xây lại năm 1950-1952 theo kiến trúc Nam Ấn. Từ khi mở lại năm 1990, người Việt đến thờ đông hơn người Ấn (Le Thi Hang Nga, 2020).",
      ],
      hook: "Cùng là nữ thần mẹ gốc Ấn, Po Ina Nagar và Mariamman giống và khác nhau ở đâu?",
      fig: { type: "compare", title: "Mẹo “Hạt giống và chậu cây”" },
      docThem: "Le Thi Hang Nga (2020); dùng thêm tài liệu của chủ đề 13.",
    },
  },
  days: [
    { d: 1, label: "Ngày 1", items: ["a", 1, 2, 3] },
    { d: 2, label: "Ngày 2", items: [4, 5, 6] },
    { d: 3, label: "Ngày 3", items: [7, 8, 9, 10] },
    { d: 4, label: "Ngày 4", items: [11, 12, 13, 14] },
    { d: 5, label: "Ngày 5", items: ["luyen-de", "kiem-tra", "dem-truoc"], note: "Luyện vài đề tự luận có bấm giờ, làm hết 50 câu ngắn để kiểm dữ kiện, xem lại những câu sai, rồi đọc phần tóm tắt đêm trước ngày thi." },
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
