// Những chỗ web hiệu chỉnh so với bài ôn tập (bản 27/10/2026).
// Mỗi mục: chỗ sửa, bài ôn ghi gì, web nay ghi gì, căn cứ.
// "sua" là các cặp [chuỗi cũ, chuỗi mới] áp lên dữ liệu đã dựng; chuỗi cũ phải có mặt, nếu không bước dựng báo lỗi.

export const HIEU_CHINH = [
  {
    muc: "Chủ đề 3, tiêu đề bảng niên biểu",
    cu: "“10 mốc lịch sử”",
    moi: "“11 mốc lịch sử”",
    nguon: "Bảng ngay bên dưới tiêu đề có 11 dòng.",
    sua: [["10 mốc lịch sử", "11 mốc lịch sử"]],
  },
  {
    muc: "Chủ đề 3, năm Champa chấm dứt",
    cu: "1832 ở một chỗ, 1835 ở chỗ khác, không giải thích",
    moi: "Giữ 1832 (Minh Mạng bãi bỏ Thuận Thành trấn) là mốc hành chính; ghi rõ 1835 là năm cuộc khởi nghĩa cuối cùng của người Chăm (1834-1835) bị dập tắt",
    nguon: "Trương Văn Món, Văn hóa - Lịch sử Champa, tập IV (bản thảo), chương 4: khởi nghĩa 1834-1835 sau khởi nghĩa Katip Sumat (1833-1834).",
    sua: [
      [
        "Thầy Món ghi Champa bị xóa tên trên bản đồ năm 1835.",
        "Thầy Món ghi Champa bị xóa tên trên bản đồ năm 1835, tức sau khi cuộc khởi nghĩa cuối cùng của người Chăm (1834-1835) bị dập tắt.",
      ],
    ],
  },
  {
    muc: "Bia Võ Cạnh và bia Đông Yên Châu",
    cu: "Võ Cạnh “cuối thế kỷ II - IV”, “bia chữ Phạn cổ nhất Đông Nam Á”; Đông Yên Châu “là văn bản cổ nhất của mọi ngôn ngữ Nam Đảo”",
    moi: "Võ Cạnh: niên đại còn tranh luận (cuối thế kỷ II - đầu III hoặc thế kỷ IV-V), là bia chữ Phạn sớm nhất tìm thấy ở Champa; Đông Yên Châu “thường được coi là” văn bản cổ nhất của các ngôn ngữ Nam Đảo",
    nguon: "Nguyễn Văn Quý (2024): cuối thế kỷ II - đầu III theo Bergaigne, thế kỷ IV-V theo Dani. Bia Đông Yên Châu không ghi năm; niên đại suy từ các bia chữ Phạn của Bhadravarman I.",
    sua: [
      ["cuối thế kỷ II - IV", "cuối thế kỷ II hoặc IV-V"],
      [
        "Võ Cạnh là bia chữ Phạn cổ nhất Đông Nam Á",
        "Võ Cạnh là bia chữ Phạn sớm nhất tìm thấy ở Champa (niên đại còn tranh luận)",
      ],
      [
        "</strong> là bia chữ Phạn cổ nhất.",
        "</strong> là bia chữ Phạn sớm nhất tìm thấy ở Champa (niên đại còn tranh luận: cuối thế kỷ II - đầu III hoặc thế kỷ IV-V).",
      ],
      ["cũng là văn bản cổ nhất của mọi ngôn ngữ Nam Đảo", "cũng thường được coi là văn bản cổ nhất của các ngôn ngữ Nam Đảo"],
    ],
  },
  {
    muc: "Chủ đề 3, Nhớ nhanh: thời điểm Hindu giáo đến Champa",
    cu: "“từ đầu Công nguyên”",
    moi: "“khoảng thế kỷ I-II SCN”, cho khớp phần chính văn",
    nguon: "Chính văn chủ đề 3 của bài ôn; Le Thi Hang Nga (2020): Hindu giáo đến khoảng thế kỷ I SCN.",
    sua: [["từ đầu Công nguyên. Bằng chứng", "khoảng thế kỷ I-II SCN. Bằng chứng"]],
  },
  {
    muc: "Thời điểm Islam vào Champa",
    cu: "“Islam có mặt từ thế kỷ X” cạnh “hội thảo Kuala Lumpur (2011) thống nhất Islam du nhập thế kỷ XVI”",
    moi: "Tách hai việc: Champa tiếp xúc với Islam từ thế kỷ X; người Chăm theo Islam đủ đông để thành cộng đồng vào khoảng cuối thế kỷ XVI",
    nguon: "Nguyễn Bình & Đỗ Duy Hưng (2022): thế kỷ X-XV là giai đoạn tiếp xúc, thế kỷ XV-XVIII là giai đoạn tiếp nhận qua thế giới Mã Lai; nhiều tác giả xác định cuối thế kỷ XVI.",
    sua: [
      [
        "Islam có mặt ở Champa từ thế kỷ X (hai bia mộ Hồi giáo thế kỷ XI ở Phan Rang), phổ biến thế kỷ XV-XVII.",
        "Champa tiếp xúc với Islam từ thế kỷ X (hai bia mộ Hồi giáo thế kỷ XI ở Phan Rang); người Chăm theo Islam đủ đông để thành cộng đồng vào khoảng cuối thế kỷ XVI (Nguyễn Bình &amp; Đỗ Duy Hưng, 2022).",
      ],
      [
        "thống nhất Islam du nhập Champa vào thế kỷ XVI (dẫn theo Đổng Thành Danh, 2016).",
        "thống nhất Islam du nhập Champa vào thế kỷ XVI (dẫn theo Đổng Thành Danh, 2016), tức thời điểm Islam thành tôn giáo của một bộ phận người Chăm; còn tiếp xúc với Islam thì đã có từ thế kỷ X (Nguyễn Bình &amp; Đỗ Duy Hưng, 2022).",
      ],
    ],
  },
  {
    muc: "Danh xưng “Po”",
    cu: "“thầy Món cho là liên quan “Abu” của Islam”",
    moi: "Giữ ý kiến của thầy, ghi thêm dữ kiện bia ký: danh xưng Pu, Pô đã có trước thế kỷ XV",
    nguon: "Trần Kỳ Phương & Nakamura (2008): Yang Pu Nagara (1050), Pô Yang Inu Nagar (1160, 1256, 1275).",
    sua: [
      [
        "(thầy Món cho là liên quan “Abu” của Islam)",
        "(thầy Món cho là liên quan “Abu” của Islam; lưu ý bia ký trước thế kỷ XV đã có danh xưng Pu, Pô, như Yang Pu Nagara năm 1050 và Pô Yang Inu Nagar các năm 1160-1275, theo Trần Kỳ Phương &amp; Nakamura, 2008)",
      ],
    ],
  },
  {
    muc: "Chủ đề 8, mẹo nhớ gốm Bàu Trúc",
    cu: "“Ba chữ “không” ấy chính là lý do UNESCO coi đây là nghề cổ cần bảo vệ khẩn cấp.”",
    moi: "Ba chữ “không” là nét cổ của nghề; lý do “khẩn cấp” lấy theo chính văn",
    nguon: "Chính văn chủ đề 8 của bài ôn và hồ sơ UNESCO (2022): đô thị hóa làm khó tìm nguyên liệu, khó thích ứng thị trường, người trẻ ít theo nghề.",
    sua: [
      [
        "Ba chữ “không” ấy chính là lý do UNESCO coi đây là nghề cổ cần bảo vệ khẩn cấp.",
        "Ba chữ “không” là nét cổ của nghề. Còn lý do UNESCO xếp vào danh sách cần bảo vệ khẩn cấp là đô thị hóa làm khó tìm nguyên liệu, khó thích ứng thị trường, người trẻ ít theo nghề.",
      ],
    ],
  },
  {
    muc: "Chủ đề 9, Nhớ nhanh: số văn bản lá buông Agal Bac",
    cu: "“còn khoảng 100 văn bản, chừng 10.000 trang, phần lớn do Cả sư giữ”",
    moi: "Khoảng 100 văn bản (chừng 10.000 trang) là tổng số đã được sưu tầm; trong cộng đồng còn trên dưới 50 văn bản (khoảng 4.000 trang) do Cả sư giữ",
    nguon: "Trương Văn Món (2015), mục 2.3.",
    sua: [
      [
        "còn khoảng 100 văn bản, chừng 10.000 trang, phần lớn do Cả sư giữ.",
        "tổng cộng khoảng 100 văn bản (chừng 10.000 trang) đã được sưu tầm; trong cộng đồng còn trên dưới 50 văn bản (khoảng 4.000 trang) do Cả sư giữ (Trương Văn Món, 2015).",
      ],
    ],
  },
  {
    muc: "Chủ đề 12, Nhớ nhanh: tên tác phẩm",
    cu: "“Ariya Um Mưrup”, “Ariya Bini - Cam”",
    moi: "“Akayet Um Mưrup”, “Ariya Cam - Bini”, cho khớp bảng thể loại và đáp án câu 37",
    nguon: "Trương Văn Món, tập IV: “Akayét Um Marup” (Po Dharma xuất bản dưới tên Akayet Um Marup); tập thơ “Ariya Cam - Bini” (nguồn này cũng có chỗ ghi Ariya Bini - Chăm).",
    sua: [["<em>Ariya Um Mưrup</em>, <em>Ariya Bini - Cam</em>", "<em>Akayet Um Mưrup</em>, <em>Ariya Cam - Bini</em>"]],
  },
  {
    muc: "Chủ đề 4, mẹo “K - G - M - K”",
    cu: "Mẹo đặt tên K - G - M - K nhưng lời giải thích lại kể theo thứ tự G → M → K",
    moi: "Mẹo là bốn tên theo thứ tự bài ôn liệt kê (Kalan, Gopura, Mandapa, Kosagrha); thứ tự đi vào tách thành câu riêng",
    nguon: "Nhớ nhanh chủ đề 4 của chính bài ôn.",
    sua: [
      [
        "Đi vào một quần thể tháp theo thứ tự: <strong>G</strong>opura (cổng) → <strong>M</strong>andapa (sảnh) → <strong>K</strong>alan (tháp chính); bên cạnh là <strong>K</strong>osagrha (tháp lửa, kho).",
        "Bốn công trình theo thứ tự bài ôn liệt kê: <strong>K</strong>alan (tháp chính), <strong>G</strong>opura (tháp cổng), <strong>M</strong>andapa (tiền sảnh), <strong>K</strong>osagrha (tháp lửa, kho). Khi đi vào thì qua Gopura → Mandapa → Kalan; Kosagrha nằm bên cạnh.",
      ],
    ],
  },
  {
    muc: "Chủ đề 7, bảng lễ: tháng Ramawan",
    cu: "“người Ahiér không hỏa táng trong tháng này”, không ghi nguồn",
    moi: "Giữ nguyên ý này, ghi thêm nguồn",
    nguon: "Đổng Văn Dinh (2021) ghi rõ: trong mùa Ramưwan của người Chăm Bani, người Chăm Bàlamôn không được làm lễ hỏa táng. (Bản web trước đã bỏ vế này vì tưởng không có nguồn; nay khôi phục.)",
    sua: [["tháng chay của Chăm Awal; người Ahiér không hỏa táng trong tháng này", "tháng chay của Chăm Awal; người Ahiér không hỏa táng trong tháng này (Đổng Văn Dinh, 2021)"]],
  },
  {
    muc: "Chủ đề 10, tang lễ: “sáng thứ tư”",
    cu: "“sáng thứ tư đập vỡ một ông táo”",
    moi: "“sáng ngày thứ tư của tang lễ”",
    nguon: "Trương Văn Món (2021): “hành trình 3 ngày và một buổi sáng thứ tư”.",
    sua: [["sáng thứ tư đập vỡ một ông táo", "sáng ngày thứ tư của tang lễ đập vỡ một ông táo"]],
  },
  {
    muc: "Chủ đề 13, Nhớ nhanh: người Việt tiếp nhận Po Ina Nagar",
    cu: "“Thế kỷ XVII trở đi, người Việt tiếp nhận”, trong khi chính văn nhắc truyện thời Lý",
    moi: "Ghi cả hai: biết đến từ thời Lý qua truyện, tiếp nhận rộng rãi từ thế kỷ XVII",
    nguon: "Trần Thị An (2021): truyện vua Lý Thánh Tông đem nữ thần Chiêm Thành về thờ ở làng An Lãng (Việt Điện U Linh), nữ thần được cho là Po Ina Nagar.",
    sua: [
      [
        "Thế kỷ XVII trở đi, người Việt tiếp nhận và",
        "Người Việt biết đến nữ thần từ thời Lý (truyện vua Lý Thánh Tông đem một nữ thần Chiêm Thành về thờ ở làng An Lãng); từ thế kỷ XVII người Việt tiếp nhận rộng rãi và",
      ],
    ],
  },
  {
    muc: "Niên biểu tháp Bà, năm 774",
    cu: "Bảng ghi “quân Java (?)”, Nhớ nhanh và câu 49 ghi chắc “quân Java”",
    moi: "Giữ dấu “(?)” ở mọi chỗ",
    nguon: "Trần Kỳ Phương & Nakamura (2008): “Javanese (?) pirates”. Nguồn này cũng xác nhận tượng Bhagavatī đầu tiên dựng năm 784, nên mốc 784 giữ nguyên.",
    sua: [
      ["<strong>774</strong> quân Java cướp phá", "<strong>774</strong> quân Java (?) cướp phá"],
      ["774 bị quân Java cướp phá", "774 bị quân Java (?) cướp phá"],
    ],
  },
  {
    muc: "Cách viết thuật ngữ",
    cu: "yang biruw / birau / barau; Homkar / Omkar; Puah / Pauh; Po Awluah / Po Uwluah; dunya / dun-ya; lễ Rija / Raja",
    moi: "Thống nhất: yang biruw, Homkar (còn gọi Homkal), Puah, Po Awluah, dunya, Rija",
    nguon: "Theo cách viết chiếm đa số trong tài liệu môn học: Đổng Thành Danh (2016) và Đổng Thành Danh & Hoàng Văn Chung (2022) ghi biruw, Puah, Awluah; Trương Văn Món (2021) ghi dunya. Suer liga (Vũ Thị Thu Hà & Đổng Thành Danh, 2022) và suer raga (Trương Văn Món, 2021) là hai cách phiên của hai tác giả, giữ cả hai. Prakāśadharman là chữ trong tên bài của Goodall & Griffiths, giữ nguyên.",
    sua: [
      ["thần mới (yang birau)", "thần mới (yang biruw)"],
      ["Yang klak / yang biruw (birau)", "Yang klak / yang biruw"],
      ["yang biruw/barau", "yang biruw"],
      ["chỉ có đá Kut và hình Omkar", "chỉ có đá Kut và hình Homkar"],
      ["đá Kut; Omkar ở đền làng", "đá Kut; Homkar ở đền làng"],
      ["Liah, Pauh, Tapah", "Liah, Puah, Tapah"],
      ["Sakkarai Po Uwluah", "Sakkarai Po Awluah"],
      ["thiên đường (suer liga)", "thiên đường (suer liga; Trương Văn Món ghi suer raga)"],
      ["trần gian (dun-ya)", "trần gian (dunya)"],
      ["làm lễ Raja và", "làm lễ Rija và"],
    ],
  },
  {
    muc: "Phần A3: số tín đồ",
    cu: "“khoảng 100 nghìn người”, lệch với số liệu ở bảng A2",
    moi: "Ghi rõ đây là con số chung cho Ahiér và Bani, theo Sakaya (2008) mà thầy dẫn; số liệu mới hơn ở bảng A2 cộng lại khoảng 117.500",
    nguon: "Trương Văn Món (2023a, tr. 41): “khoảng 100 ngàn người (xem Sakaya, 2008)”.",
    sua: [
      [
        "khoảng 100 nghìn người",
        "khoảng 100 nghìn người, tính chung Ahiér và Bani (Sakaya, 2008, dẫn theo Trương Văn Món, 2023a, tr. 41); số liệu mới hơn ở bảng A2 cộng lại khoảng 117.500",
      ],
    ],
  },
  {
    muc: "Chủ đề 2: “lớp Veda” trong kinh Basaih",
    cu: "“Lớp Veda vẫn còn sống trong kinh của thầy Basaih”, dễ hiểu lầm với ý “không có kinh Vệ-đà” ở chủ đề 5",
    moi: "Ghi rõ là lớp thần Veda, còn kinh Vệ-đà thì người Chăm không có",
    nguon: "Phan Quốc Anh (2005) và chủ đề 5 của chính bài ôn.",
    sua: [
      [
        "Lớp Veda vẫn còn sống trong kinh của thầy Basaih.",
        "Lớp thần Veda vẫn còn sống trong kinh của thầy Basaih, dù người Chăm không có kinh Vệ-đà.",
      ],
    ],
  },
  {
    muc: "Chủ đề 11: đàn kanhi",
    cu: "“kanhi không bao giờ tấu chung nhạc cụ khác”, cạnh chi tiết đám thiêu “bốn thầy” có cả chiêng trống và bốn đàn kanhi",
    moi: "Ghi rõ kanhi không hòa tấu với nhạc cụ khác; trong đám “bốn thầy”, bốn đàn kanhi là một dàn riêng",
    nguon: "Đàng Năng Hòa (2025): “không bao giờ thấy đàn Kanyi tấu chung với các nhạc cụ khác”; Đàng Năng Hòa (2012): lễ hỏa táng dùng bốn cây đàn Kanyi cùng lời khấn.",
    sua: [
      [
        "kanhi không bao giờ tấu chung nhạc cụ khác",
        "kanhi không bao giờ tấu chung nhạc cụ khác (trong đám thiêu “bốn thầy”, bốn đàn kanhi là một dàn riêng, tách khỏi dàn chiêng trống kèn)",
      ],
    ],
  },
  {
    muc: "Chủ đề 1: các vương quốc Ấn hóa",
    cu: "“Các vương quốc Ấn hóa sớm nhất ngoài Ấn Độ nằm trên đất Việt Nam ngày nay: Phù Nam, Champa (Le Thi Hang Nga, 2020)”",
    moi: "Viết lại đúng điều nguồn nói",
    nguon: "Le Thi Hang Nga (2020) chỉ viết: Hindu giáo đến khoảng thế kỷ I SCN, dấu ấn thấy trong các văn hóa Phù Nam, Óc Eo và Champa; bài không nói đây là những vương quốc Ấn hóa sớm nhất. Phù Nam cũng trải sang cả Campuchia ngày nay.",
    sua: [
      [
        "Các vương quốc Ấn hóa sớm nhất ngoài Ấn Độ nằm trên đất Việt Nam ngày nay: Phù Nam, Champa (Le Thi Hang Nga, 2020).",
        "Hindu giáo đến vùng đất Việt Nam ngày nay khoảng thế kỷ I SCN; dấu ấn của nó thấy rõ trong các nền văn hóa Phù Nam, Óc Eo và Champa (Le Thi Hang Nga, 2020).",
      ],
    ],
  },
  {
    muc: "Trích dẫn và danh mục tài liệu",
    cu: "Thứ tự tác giả Nakamura & Trần Kỳ Phương bị đảo; thiếu a/b cho Trương Văn Món 2023 và Đổng Thành Danh 2017; “(Gombrich; Harvey)” thiếu năm; nhiều nguồn được nhắc mà không có mục trong danh mục",
    moi: "Sửa thứ tự tác giả theo trang bìa; thêm a/b; thêm năm; thêm đủ mục APA 7 cho các sách có trong thư mục môn học",
    nguon: "Trang bìa của chính các tài liệu (ví dụ bài ARI Working Paper No. 100 ghi “Trần Kỳ Phương & Rie Nakamura”); NUS Press cho sách The Cham of Vietnam (2011).",
    sua: [
      [
        "Nakamura, R., &amp; Tran Ky Phuong. (2008).",
        "Trần Kỳ Phương, &amp; Nakamura, R. (2008).",
      ],
      ["(Trương Văn Món, 2023,", "(Trương Văn Món, 2023a,"],
      ["Trương Văn Món, 2023, tr.", "Trương Văn Món, 2023a, tr."],
      ["(Đổng Thành Danh, 2017)", "(Đổng Thành Danh, 2017a)"],
      ["Đổng Thành Danh (2017)", "Đổng Thành Danh (2017a)"],
      ["(Gombrich; Harvey)", "(Gombrich, 2009; Harvey, 2013)"],
    ],
  },
];

// Mục bỏ khỏi danh mục (dòng gom chung, nay thay bằng mục đầy đủ)
export const REF_BO = /^Nguồn chung cho chủ đề 1-2/;

// Mục thêm vào danh mục (APA 7), lấy từ trang bìa tài liệu trong thư mục môn học
export const REF_THEM = [
  "<em>Bhagavad-Gita</em>. (2010). Nxb Tôn giáo.",
  "Bronkhorst, J. (2007). <em>Greater Magadha: Studies in the culture of early India</em>. Brill. https://doi.org/10.1163/ej.9789004157194.i-416",
  "Bronkhorst, J. (2011). <em>Buddhism in the shadow of Brahmanism</em>. Brill.",
  "Doãn Chính (Chủ biên). (2008). <em>Tư tưởng giải thoát trong triết học Ấn Độ</em> (Tái bản có sửa chữa, bổ sung). Nxb Chính trị Quốc gia.",
  "Durant, W. (2004). <em>Lịch sử văn minh Ấn Độ</em> (Nguyễn Hiến Lê, dịch). Nxb Văn hóa - Thông tin.",
  "Flood, G. D. (1996). <em>An introduction to Hinduism</em>. Cambridge University Press.",
  "Gombrich, R. F. (2009). <em>What the Buddha thought</em>. Equinox.",
  "Harvey, P. (2013). <em>An introduction to Buddhism: Teachings, history and practices</em> (2nd ed.). Cambridge University Press.",
  "Hopkins, T. J., &amp; Schweig, G. M. (2025). <em>The Hindu religious tradition</em>. Routledge. https://doi.org/10.4324/9781003469353",
  "International Monetary Fund. (2026). <em>World economic outlook, October 2026</em>.",
  "Jamison, S. W., &amp; Brereton, J. P. (2014). <em>The Rigveda: The earliest religious poetry of India</em> (Vols. 1-3). Oxford University Press.",
  "Lorenzen, D. N. (1999). Who invented Hinduism? <em>Comparative Studies in Society and History, 41</em>(4), 630-659. https://doi.org/10.1017/S0010417599003084",
  "Maspero, G. (1928). <em>Le royaume de Champa</em>. Les Éditions G. Van Oest.",
  "Office of the Registrar General &amp; Census Commissioner, India. (2015). <em>Census of India 2011: Population by religious community</em> [Data set].",
  "Olivelle, P. (1998). <em>The early Upaniṣads: Annotated text and translation</em>. Oxford University Press.",
  "Sakaya. (2016). <em>Lịch pháp của người Chăm</em>. [Chưa kiểm được nhà xuất bản; bài ôn ghi sách chưa có bản điện tử.]",
  "Trần Kỳ Phương, &amp; Lockhart, B. M. (Eds.). (2011). <em>The Cham of Vietnam: History, society and art</em>. NUS Press.",
  "Witzel, M. (2003). Vedas and Upaniṣads. In G. Flood (Ed.), <em>The Blackwell companion to Hinduism</em> (pp. 68-101). Blackwell. https://doi.org/10.1002/9780470998694.ch4",
];
