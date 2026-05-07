import { useState } from "react";

const TEAM = [
  { name: "Bình", role: "Founder / Chuyên gia trà / Chiến lược", emoji: "👑", color: "#8B6914",
    detail: "Chiến lược tổng. Lên kế hoạch tuần. Duyệt nội dung. Xuất hiện 1 video/1-2 tuần với CHIỀU SÂU: gia công, hiểu trà, góc nhìn nghề." },
  { name: "Vỹ", role: "Video Editor – Quay dựng", emoji: "🎬", color: "#c0392b",
    detail: "Quay + dựng. Tone cinematic, mộc mạc. 6-8 video/tuần (gồm 1 Tiêu Điểm Trà mỗi tuần)." },
  { name: "Lan Anh", role: "Designer – Thiết kế", emoji: "🎨", color: "#8e44ad",
    detail: "Thiết kế ảnh sản phẩm, infographic, template, packaging. Visual identity đồng bộ đa kênh." },
  { name: "Ngọc Ánh", role: "Trợ lý / Quản lý kênh / Nhân vật chính video", emoji: "📋", color: "#2980b9",
    detail: "Quản lý đăng bài + KPI. NHÂN VẬT CHÍNH thay phiên Yến Nhi (~50% video). Chạy ads. Tổng hợp báo cáo." },
  { name: "Duy", role: "Kinh doanh / SEO Web / Quản lý kênh", emoji: "💰", color: "#27ae60",
    detail: "Outreach B2B, gửi báo giá, chốt đơn. SEO web (thay Ánh). Đồng quản lý OA, Page, TikTok với Ánh." },
  { name: "Yến Nhi", role: "Nhân vật chính video / Hỗ trợ quay chụp", emoji: "🌟", color: "#e67e22",
    detail: "NHÂN VẬT CHÍNH thay phiên Ngọc Ánh. Vlog hái trà, thử hàng chục loại trà, quy trình tinh chỉnh. Hỗ trợ quay." },
];

const PLATFORMS = [
  { name: "TikTok", icon: "🎵", focus: "Vấn đề → Giải pháp. Hook mạnh. Bán qua TikTok Shop + kéo về DM", posting: "1-2 video/ngày + Tiêu Điểm Trà 1/tuần + Live (từ T6)" },
  { name: "Facebook Page", icon: "📘", focus: "Bài chuyên sâu, Tiêu Điểm Trà, dùng làm tài liệu bán hàng", posting: "1 bài/ngày + Tiêu Điểm Trà 1/tuần" },
  { name: "Zalo OA", icon: "💬", focus: "CSKH, broadcast khuyến mãi, chatbot tư vấn", posting: "3 broadcast/tuần" },
  { name: "Website", icon: "🌐", focus: "SEO blog, landing page, portfolio (Duy)", posting: "2 bài SEO/tuần" },
  { name: "Kênh vệ tinh", icon: "📡", focus: "Profile cá nhân Bình, Yến Nhi", posting: "Repost + 2 bài gốc/tuần" },
];

// 5 NHÓM NỘI DUNG CHÍNH – Vấn đề → Giải thích → Giải pháp
const CONTENT_PILLARS = [
  {
    name: "💼 Giải pháp kinh doanh",
    color: "#27ae60",
    angle: "Tối ưu cost, bắt đầu thương hiệu, giải pháp menu mùa hè/đông/Tết",
    hooks: [
      "Sai lầm khiến bạn tốn gấp đôi tiền trà mỗi tháng",
      "Quán này lỗ 25tr/tháng chỉ vì 1 lỗi chọn trà",
      "Bạn nghĩ làm thương hiệu trà cần 500tr? Tôi cho xem 50tr",
      "Mùa hè bán trà nóng = phá sản. Đây là combo đúng",
      "Tết quán bạn vẫn bán trà sữa? Đang bỏ tiền tỷ đó",
    ],
    solutions: ["Phân tích cost/ly từng loại trà", "Combo nguyên liệu theo mô hình quán", "Trà cho từng mùa: hè - Cold Brew, đông - Oolong rang, Tết - quà biếu"],
  },
  {
    name: "🍵 Hiểu trà để vận hành",
    color: "#1a5276",
    angle: "Khác biệt giữa các nhóm trà, chọn trà cho mô hình quầy, ảnh hưởng trải nghiệm khách",
    hooks: [
      "90% quán trà sữa đang chọn sai loại trà",
      "Bartender quán bạn không phân biệt được Oolong xanh và rang?",
      "Cùng tên Oolong nhưng giá chênh 5 lần – đừng nhầm lẫn nữa",
      "Khách order 'trà thơm' – bartender nên đưa trà nào?",
      "3 nhóm trà quán nào cũng cần nhưng 90% chủ không biết",
    ],
    solutions: ["Phân loại 4 nhóm trà chính theo gu", "Profile vị từng loại Oolong", "Cheat sheet cho bartender", "Trà nào tạo trải nghiệm gì cho khách"],
  },
  {
    name: "🏭 Gia công & sản xuất",
    color: "#8B6914",
    angle: "Chi phí gia công, quy trình tinh chỉnh, tạo trà không đụng hàng",
    hooks: [
      "Gia công trà riêng – đây là TOÀN BỘ chi phí, không giấu gì",
      "20kg đã làm được trà signature – không cần 500kg",
      "Tôi vừa báo giá OEM cho 1 thương hiệu mới – công khai luôn",
      "Trà 'không đụng hàng' – cách chúng tôi làm trong 7 ngày",
      "Tôi giúp 50 thương hiệu có trà riêng – 3 sai lầm họ đều mắc",
    ],
    solutions: ["Bảng giá MOQ minh bạch", "Quy trình tinh chỉnh: brief → blend → test → sản xuất", "Cách brief hương vị cho người làm trà", "Timeline thực tế 7 ngày"],
  },
  {
    name: "⚠️ Xử lý lỗi vận hành",
    color: "#c0392b",
    angle: "Trà nhạt, đắng gắt, không lên màu, không giữ hậu vị",
    hooks: [
      "Vì sao quán bạn pha trà mãi vẫn NHẠT?",
      "Trà bị ĐẮNG GẮT? 9/10 là sai 1 trong 3 điều này",
      "Trà KHÔNG LÊN MÀU – không phải tại trà, tại cách dùng",
      "Cùng 1 mẻ trà – ngày ngon ngày dở. Vấn đề không phải trà",
      "Khách nói 'trà không có hậu' – đừng vội đổi nguyên liệu",
    ],
    solutions: ["3 sai lầm khi pha cold brew", "Cách bảo quản trà đúng", "Tỷ lệ pha chuẩn cho từng dòng", "Vì sao trà không lên màu + cách khắc phục"],
  },
  {
    name: "🌟 Tạo sự khác biệt",
    color: "#e67e22",
    angle: "Tìm trà riêng, vì sao trà giống nhau bán khác nhau, tạo signature tea",
    hooks: [
      "Quán nào cũng bán Oolong sữa – khách bạn vào quán khác làm gì?",
      "Vì sao trà GIỐNG NHAU nhưng bán KHÁC NHAU?",
      "Cách tạo signature tea – không phức tạp như bạn nghĩ",
      "Đừng làm Cold Brew giống ai – đây là 5 cách 'cá tính hóa'",
      "Cách tôi tạo 1 hương trà chưa ai làm cho khách OEM",
    ],
    solutions: ["Trà ướp hoa độc bản", "Blend 2-3 nguyên liệu", "Mức rang/oxy hóa khác biệt", "Story-telling sản phẩm"],
  },
];

// 7 LOẠI HOOK MẪU
const HOOK_TYPES = [
  { type: "Số liệu shock", template: "Quán X lỗ Y triệu/tháng vì..", example: "Quán này lỗ 25tr/tháng chỉ vì 1 lỗi chọn trà" },
  { type: "Trái với niềm tin", template: "Bạn nghĩ A nhưng thật ra B", example: "Bạn nghĩ trà đắt = trà ngon? Sai rồi" },
  { type: "Câu hỏi tò mò", template: "Tại sao [hiện tượng lạ]?", example: "Vì sao trà giống nhau nhưng bán khác nhau?" },
  { type: "Cảnh báo", template: "Đừng [hành động] trước khi [điều kiện]", example: "Đừng mua trà sỉ trước khi xem video này" },
  { type: "Gợi cái tôi", template: "90% [đối tượng] đang sai về..", example: "90% quán trà sữa đang chọn sai loại trà" },
  { type: "Số đếm", template: "3 lý do [vấn đề] / 5 cách [giải pháp]", example: "3 sai lầm khiến trà bị đắng gắt" },
  { type: "Insider", template: "Tôi vừa làm xong [việc] – công khai luôn", example: "Tôi vừa báo giá OEM cho 1 chuỗi 20 quán – công khai" },
];

// CẤU TRÚC VIDEO TIÊU ĐIỂM TRÀ
const TEA_SPOTLIGHT_TEMPLATE = [
  { part: "Hook (3-5s)", desc: "'Đây là loại trà...' / 'Khác trà bạn từng biết...' / 'Tại sao loại trà này lại...'" },
  { part: "Nguồn gốc (10s)", desc: "Vùng trồng, giống, lịch sử, đặc điểm thổ nhưỡng" },
  { part: "Đặc tính vị (15s)", desc: "Đậm vị / hậu vị / tròn vị / thơm / lên màu / cấu trúc vị" },
  { part: "Khách phù hợp (10s)", desc: "Mô hình quán nào / loại đồ uống nào / phân khúc giá / gu khách" },
  { part: "CTA (5s)", desc: "Inbox tư vấn / Mua TikTok Shop / Comment hỏi thêm" },
];

// LỊCH 40 TUẦN TIÊU ĐIỂM TRÀ
const TEA_SPOTLIGHT_SCHEDULE = [
  { week: "T5-W1", tea: "Trà Xanh Lài Loại 1", price: "95k/500g + 135k/kg sỉ", target: "Quán trà sữa take-away mới mở", angle: "Trà đậm vị + lên màu tốt – cốt lõi cho quán mới", group: "Pha chế phổ thông" },
  { week: "T5-W2", tea: "Hồng Trà nguyên lá", price: "120k/500g + 120k/kg sỉ", target: "Quán trà sữa truyền thống", angle: "Tròn vị + hậu ngọt rõ – nền số 1 cho trà sữa", group: "Pha chế phổ thông" },
  { week: "T5-W3", tea: "Oolong Sữa Loại 1", price: "380k/kg sỉ", target: "Chuỗi trà sữa premium", angle: "Hương sữa tự nhiên không phụ gia – có cấu trúc vị", group: "Pha chế cao" },
  { week: "T5-W4", tea: "Trà Đen CTC Mịn", price: "120k/kg sỉ", target: "Quán trà sữa tốc độ cao", angle: "Đậm vị nhanh + lên màu đậm + tối ưu cost", group: "Pha chế phổ thông" },
  { week: "T6-W1", tea: "Oolong Tấm Lớn", price: "160k/kg sỉ", target: "Quán muốn làm Cold Brew giá vốn thấp", angle: "Cold Brew ngon nhất từ trà tấm – ít người biết", group: "Pha chế OEM" },
  { week: "T6-W2", tea: "Trà Xanh Sen Loại 1", price: "135k/kg sỉ", target: "Quán muốn menu khác biệt", angle: "Hương sen tự nhiên + thơm tròn vị – không tinh dầu", group: "Pha chế thơm" },
  { week: "T6-W3", tea: "Oolong Lài Loại 1", price: "300k/kg sỉ", target: "Quán cao cấp", angle: "Đậm vị + hậu sâu + thơm – tầng hương sang", group: "Pha chế cao" },
  { week: "T6-W4", tea: "Matcha Loại 2", price: "280k/200g + 800k/kg sỉ", target: "Quán có menu matcha", angle: "Đúng giá Việt – không cần Nhật 1.5tr", group: "Pha chế cao" },
  { week: "T7-W1", tea: "Oolong Rang", price: "140k/kg sỉ", target: "Quán nhà hàng + trà nóng mùa lạnh", angle: "Rang sâu = ấm + tròn vị = khách quay lại", group: "Pha chế phổ thông" },
  { week: "T7-W2", tea: "Oolong Kim Tuyên (cao cấp)", price: "45k/100g", target: "Khách thưởng + biếu cá nhân", angle: "Cốm sữa Bảo Lộc – Trung Thu mở đầu", group: "Cao cấp/Biếu" },
  { week: "T7-W3", tea: "Trà Xanh Gạo Rang", price: "170k/500g", target: "Quán phong cách Nhật", angle: "Hương gạo rang – Genmaicha kiểu Việt", group: "Pha chế thơm" },
  { week: "T7-W4", tea: "Oolong Tứ Quý", price: "80k/100g + 600k/kg sỉ L1", target: "Khách biếu + nhà hàng cao cấp", angle: "Hoa mật + hồng – đậm vị nhất Oolong", group: "Cao cấp/Biếu" },
  { week: "T8-W1", tea: "Oolong A Lan Nhã", price: "120k/100g + Hộp 420k/300g", target: "Biếu tặng người yêu trà", angle: "Hương lan thanh khiết – tâm tĩnh", group: "Cao cấp/Biếu" },
  { week: "T8-W2", tea: "Oolong Quý Phi", price: "280k/100g + 500k/kg sỉ", target: "Biếu cao cấp – người sành trà", angle: "Rầy cắn + mật ong + đào – độc đáo", group: "Cao cấp/Biếu" },
  { week: "T8-W3", tea: "Bảo Lộc Danh Trà (combo)", price: "350k/400g", target: "Quà Trung Thu doanh nghiệp", angle: "4 tâm tình – combo Trung Thu lý tưởng", group: "Biếu Trung Thu" },
  { week: "T8-W4", tea: "Oolong Kim Quan Âm", price: "60k/100g + Hộp 300k/300g", target: "Người mới uống trà cao cấp", angle: "Cốm béo dễ uống – cửa ngõ vào Oolong", group: "Cao cấp/Biếu" },
  { week: "T9-W1", tea: "Đông Phương Mỹ Nhân", price: "180k/50g", target: "Người yêu trà sâu sắc", angle: "Mật ong tự nhiên – kiệt tác Oolong", group: "Cao cấp/Biếu" },
  { week: "T9-W2", tea: "Hộp quà Tứ Quý", price: "300k/300g", target: "Biếu sếp + đối tác", angle: "Sang trọng vừa đủ – không phô trương", group: "Biếu Trung Thu" },
  { week: "T9-W3", tea: "Oolong GABA", price: "280k/100g", target: "Người yêu trà chuyên sâu", angle: "Lên men yếm khí – an thần thật sự", group: "Cao cấp/Thưởng" },
  { week: "T9-W4", tea: "Hồng Trà Cổ Thụ", price: "400k/kg sỉ", target: "Quán cao cấp + nhà hàng", angle: "Cây 100 tuổi – chiều sâu thời gian", group: "Cao cấp/Pha" },
  { week: "T10-W1", tea: "Cám Oolong", price: "110k/kg sỉ", target: "Quán tiết kiệm cost", angle: "Trà 'rẻ' nhất – dùng đúng cách lãi cao", group: "Pha chế tối ưu" },
  { week: "T10-W2", tea: "Oolong Đỏ", price: "100k/100g + 300k/kg sỉ", target: "Quán muốn menu mùa thu", angle: "Caramel + trầm gỗ – lên màu đỏ ấm", group: "Pha chế thơm" },
  { week: "T10-W3", tea: "Trà Xanh Lài Đặc Biệt", price: "160k/500g + 190k/kg sỉ", target: "Quán cao cấp + trà nóng mùa lạnh", angle: "Búp non + lài tươi + tròn vị – không lài khô", group: "Pha chế cao" },
  { week: "T10-W4", tea: "Hồng Trà Shan Tuyết", price: "280k/kg sỉ", target: "Quán cao cấp + thưởng", angle: "Đen cao cấp từ vùng tuyết – hậu sâu", group: "Cao cấp/Pha" },
  { week: "T11-W1", tea: "Oolong Bạch Diệp Long", price: "150k/100g", target: "Người sành – biếu cao cấp Tết", angle: "Mộc mạc – ngọt sâu – như người Việt thực", group: "Cao cấp/Biếu" },
  { week: "T11-W2", tea: "Oolong Xuân", price: "280k/100g", target: "Quà Tết người yêu trà", angle: "Búp xuân đầu mùa – Tết là phải có", group: "Biếu Tết" },
  { week: "T11-W3", tea: "Lon Tròn Kim Tuyên", price: "65k/100g", target: "Quà Tết phổ thông", angle: "Đẹp – vừa túi tiền – đủ tinh tế", group: "Biếu Tết" },
  { week: "T11-W4", tea: "Hộp quà Kim Tuyên (300g)", price: "220k/300g", target: "Quà Tết doanh nghiệp", angle: "Combo doanh nghiệp – chia 3 người vừa đủ", group: "Biếu Tết" },
  { week: "T12-W1", tea: "Hộp quà A Lan Nhã (300g)", price: "420k/300g", target: "Quà Tết cao cấp", angle: "Đỉnh của Oolong Trí Việt – dịp đặc biệt", group: "Biếu Tết" },
  { week: "T12-W2", tea: "Oolong Đỏ Loại 1", price: "500k/kg sỉ", target: "Nhà hàng + thưởng cao cấp", angle: "Đỏ cao cấp – không phải Đỏ thông thường", group: "Cao cấp/Pha" },
  { week: "T12-W3", tea: "Trà Đen Đặc Biệt (Khói)", price: "170k/kg sỉ", target: "Quán đặc biệt + xuất khẩu", angle: "Hương khói tự nhiên – signature riêng", group: "Pha chế khác biệt" },
  { week: "T12-W4", tea: "Oolong Quế Hoa Loại 1", price: "500k/kg sỉ", target: "Quán cao cấp + biếu", angle: "Quế hoa + Oolong – tầng hương đông phương", group: "Pha chế thơm" },
  { week: "T1-W1", tea: "Hộp quà Tứ Quý (300g)", price: "300k/300g", target: "Quà Tết Nguyên Đán", angle: "4 mùa hoa mật – thay lời chúc Tết", group: "Biếu Tết" },
  { week: "T1-W2", tea: "Hộp quà Kim Quan Âm (300g)", price: "300k/300g", target: "Quà Tết người mới uống trà", angle: "Khởi đầu năm mới – cốm béo dễ vào", group: "Biếu Tết" },
  { week: "T1-W3", tea: "Oolong Sợi", price: "700k/kg sỉ", target: "Khách hiếm – sưu tầm", angle: "Sợi cao cấp nhất – lịch sử cổ điển", group: "Cao cấp đặc biệt" },
  { week: "T1-W4", tea: "Trà Đen PEKOE", price: "165k/kg sỉ", target: "Xuất khẩu + chuỗi cao cấp", angle: "Tiêu chuẩn quốc tế – cho thị trường ngoài", group: "Xuất khẩu" },
];

// VLOG/CONTENT MỚI THAY THẾ MÁY MÓC XƯỞNG
const NEW_CONTENT_TYPES = [
  { type: "🌅 Một ngày HÁI TRÀ", desc: "Vlog Yến Nhi cùng nông dân: 5h sáng, sương, cách hái 1 tôm 2 lá, không khí làng trà", color: "#27ae60" },
  { type: "🍵 Một ngày THỬ HÀNG CHỤC LOẠI TRÀ", desc: "Yến Nhi/Bình thử 12-30 mẫu trà trong 1 buổi: cảm nhận, so sánh, ghi chú gu", color: "#8B6914" },
  { type: "🔬 Quy trình TINH CHỈNH", desc: "Brief khách → chọn nền trà → blend → test → tinh chỉnh → ra sản phẩm cuối", color: "#1a5276" },
  { type: "📋 CASE THỰC TẾ", desc: "Khách cần gì → Bình giải bài toán ra sao → kết quả thật. Có testimonial.", color: "#c0392b" },
  { type: "🎯 GIẢI PHÁP TRÀ", desc: "Cách ủ, cách dùng, cách kết hợp – không phải công thức pha chế. Là tư duy chọn trà.", color: "#7E2D17" },
];

const KEYWORDS = {
  taste: ["trà đậm vị", "trà có cấu trúc vị", "trà thơm", "trà có hậu vị", "trà tròn vị", "trà có đắng chát", "trà ngọt hậu rõ", "trà lên màu tốt", "trà tối ưu cost", "trà cốm sữa", "trà mật ong", "trà rang sâu"],
  core: ["nguyên liệu trà pha chế", "trà sỉ Bảo Lộc", "trà Oolong nguyên liệu", "nhà cung cấp trà", "gia công trà", "trà pha chế F&B", "trà OEM", "cung cấp trà cho quán", "xưởng trà Bảo Lộc"],
  product: ["trà xanh lài pha chế", "hồng trà sỉ", "trà đen CTC", "Oolong pha máy", "trà cold brew", "matcha nguyên liệu", "trà sữa nguyên liệu", "Oolong Kim Tuyên", "Oolong Tứ Quý"],
  brand: ["Trà Trí Việt", "trà Bảo Lộc", "Oolong Việt Nam", "trà cao cấp biếu tặng", "Nghiệp Trà", "A Lan Nhã", "Bảo Lộc Danh Trà"],
  longtail: ["mua trà sỉ ở đâu uy tín", "nguyên liệu trà sữa giá rẻ", "trà pha máy espresso", "cold brew nguyên liệu", "gia công trà thương hiệu riêng", "trà biếu Tết cao cấp", "tối ưu cost quán trà sữa", "trà bị nhạt nguyên nhân", "trà không lên màu"],
};

const MONTHS = [
  {
    id: "t5", month: "Tháng 5", phase: "KHỞI ĐỘNG", color: "#2d5a3f",
    theme: "Setup nền tảng + Pha chế + OEM + Series Tiêu Điểm Trà",
    seasonal: "Pha chế + OEM (quanh năm)",
    goals: ["Setup đồng bộ kênh", "Series Tiêu Điểm Trà ra mắt", "10 leads B2B đầu tiên", "TikTok Shop bắt đầu bán"],
    weeks: [
      {
        week: "Tuần 1 (5–11/5)", theme: "Setup + Tiêu Điểm 1: Trà Xanh Lài L1",
        mainCharacter: "Yến Nhi (3) + Ngọc Ánh (2)",
        tasks: [
          { who: "Bình", task: "Lên kế hoạch tổng T5. Bio chuẩn các kênh. 1 video CHIỀU SÂU: 'Tinh chỉnh trà – tại sao quan trọng hơn nguyên liệu thô?'." },
          { who: "Ngọc Ánh", task: "Audit kênh + setup KPI Sheet. Setup TikTok Shop. NHÂN VẬT CHÍNH 2 video VẤN ĐỀ-GIẢI PHÁP: 'Quán bạn lỗ vì chọn sai trà', 'Hiểu 4 nhóm trà để vận hành quầy bar'." },
          { who: "Lan Anh", task: "Visual identity đa kênh. Template Tiêu Điểm Trà. Avatar/cover thống nhất." },
          { who: "Vỹ", task: "Quay 6 video tuần. Video Tiêu Điểm Trà tuần 1." },
          { who: "Duy", task: "Setup CRM. Audit SEO web. 50 khách B2B tiềm năng. Mở TikTok Shop bán trà thương hiệu." },
          { who: "Yến Nhi", task: "NHÂN VẬT CHÍNH 3 video: 'Một ngày HÁI TRÀ ở Bảo Lộc' (vlog), 'Tôi thử 5 loại trà trong 1 buổi sáng', 'TIÊU ĐIỂM Trà Xanh Lài L1'." },
        ],
        content: [
          { platform: "TikTok", items: [
            "🌟 [TIÊU ĐIỂM TRÀ] Yến Nhi: Trà Xanh Lài L1 – Trà đậm vị + lên màu tốt cho quán mới",
            "Ngọc Ánh HOOK: 'Quán bạn lỗ vì chọn sai trà'",
            "Ngọc Ánh: 'Hiểu 4 nhóm trà để vận hành quầy'",
            "Yến Nhi VLOG: 'Một ngày hái trà ở Bảo Lộc'",
            "Yến Nhi: 'Tôi thử 5 loại trà trong 1 buổi sáng'",
            "Bình CHIỀU SÂU: 'Tinh chỉnh > nguyên liệu thô?'",
          ] },
          { platform: "FB Page", items: [
            "📌 [TIÊU ĐIỂM] Trà Xanh Lài L1 – Profile đầy đủ (làm tài liệu bán hàng)",
            "Bài giới thiệu thương hiệu + album xưởng",
            "Câu chuyện 30 năm – Đài Loan đến Bảo Lộc",
          ] },
          { platform: "Zalo OA", items: ["Setup menu OA", "Voucher chào mừng + Tiêu Điểm Trà series"] },
          { platform: "Web (Duy)", items: ["Audit + tối ưu meta tag, sitemap"] },
        ],
      },
      {
        week: "Tuần 2 (12–18/5)", theme: "Tiêu Điểm 2: Hồng Trà + Pillar TỐI ƯU COST",
        mainCharacter: "Ngọc Ánh (3) + Yến Nhi (2)",
        tasks: [
          { who: "Bình", task: "Duyệt content. Không xuất hiện video tuần này. Review chiến lược TikTok Shop." },
          { who: "Ngọc Ánh", task: "NHÂN VẬT CHÍNH 3 video: 'Sai lầm khiến tốn gấp đôi tiền trà mỗi tháng', 'Cùng trà sữa – tại sao quán này lãi gấp 3?', 'TIÊU ĐIỂM Hồng Trà – tròn vị, hậu ngọt rõ'." },
          { who: "Lan Anh", task: "Bảng so sánh sản phẩm pha chế. Flatlay trà thương hiệu." },
          { who: "Duy", task: "3 bài SEO: 'Tối ưu cost quán trà sữa', 'Cách chọn trà cho quán cà phê', 'So sánh hồng trà và trà đen'. Báo giá 20 khách + sample." },
          { who: "Vỹ", task: "Quay 6 video. Cận cảnh sợi trà, nước, hậu vị." },
          { who: "Yến Nhi", task: "NHÂN VẬT CHÍNH 2 video: 'Tôi thử trà sữa từ Hồng Trà 120k vs Oolong 380k – ai thắng?', 'Một ngày TINH CHỈNH trà – tôi học gì?'." },
        ],
        content: [
          { platform: "TikTok", items: [
            "🌟 [TIÊU ĐIỂM] Ngọc Ánh: Hồng Trà – tròn vị, hậu ngọt rõ",
            "Ngọc Ánh HOOK: 'Sai lầm khiến tốn gấp đôi tiền trà'",
            "Ngọc Ánh: 'Cùng trà sữa – sao quán này lãi gấp 3?'",
            "Yến Nhi: 'Hồng Trà 120k vs Oolong 380k – ai thắng?'",
            "Yến Nhi: 'Một ngày tinh chỉnh trà'",
            "🛒 TikTok Shop: Hồng Trà 120k/500g",
          ] },
          { platform: "FB Page", items: [
            "📌 [TIÊU ĐIỂM] Hồng Trà – Profile sâu (tài liệu bán hàng)",
            "Infographic 9 sản phẩm trà pha chế",
            "Case study: Quán X giảm 25% cost",
          ] },
          { platform: "Web (Duy)", items: ["Blog SEO: Tối ưu cost quán trà sữa", "Landing: Giải pháp trà pha chế"] },
        ],
      },
      {
        week: "Tuần 3 (19–25/5)", theme: "Tiêu Điểm 3: Oolong Sữa + Pillar OEM",
        mainCharacter: "Yến Nhi (3) + Ngọc Ánh (2)",
        tasks: [
          { who: "Bình", task: "1 video CHIỀU SÂU: 'May đo trà riêng cho khách thế nào' – chi phí, MOQ, timeline minh bạch." },
          { who: "Ngọc Ánh", task: "NHÂN VẬT CHÍNH 2 video: 'TIÊU ĐIỂM Oolong Sữa – hương sữa không phụ gia', '3 sai lầm khi bắt đầu thương hiệu trà'. Tracking ads." },
          { who: "Lan Anh", task: "Infographic năng lực Trí Việt. Brochure OEM digital." },
          { who: "Duy", task: "Bài SEO 'Gia công trà – chi phí thực'. Landing OEM. Liên hệ 10 thương hiệu OEM." },
          { who: "Vỹ", task: "Quay 6 video. Cinematic cho video Bình." },
          { who: "Yến Nhi", task: "NHÂN VẬT CHÍNH 3 video: 'Tôi thử 12 loại Oolong trong 1 buổi – cảm nhận', 'CASE THỰC TẾ: Khách cần trà ngọt hậu, Bình giải bài toán', 'Một ngày TINH CHỈNH trà – ngày 2'." },
        ],
        content: [
          { platform: "TikTok", items: [
            "🌟 [TIÊU ĐIỂM] Yến Nhi: Oolong Sữa L1 – cấu trúc vị + hậu sâu",
            "Yến Nhi: 'Tôi thử 12 loại Oolong trong 1 buổi'",
            "Bình CHIỀU SÂU: May đo trà riêng cho khách",
            "Ngọc Ánh: '3 sai lầm khi bắt đầu thương hiệu trà'",
            "Yến Nhi CASE: 'Khách cần trà ngọt hậu, Bình giải thế nào?'",
            "🛒 Shop: Đặt mẫu thử OEM 1kg",
          ] },
          { platform: "FB Page", items: [
            "📌 [TIÊU ĐIỂM] Oolong Sữa – Profile",
            "Infographic năng lực Trí Việt",
            "Brochure OEM + CTA Duy",
          ] },
          { platform: "Web (Duy)", items: ["Trang OEM + form đăng ký", "Blog: Quy trình gia công 7 ngày"] },
        ],
      },
      {
        week: "Tuần 4 (26–31/5)", theme: "Tiêu Điểm 4: Trà Đen CTC + Pillar XỬ LÝ LỖI",
        mainCharacter: "Ngọc Ánh (3) + Yến Nhi (2)",
        tasks: [
          { who: "Bình", task: "Review báo cáo T5. Lên kế hoạch T6 (bắt đầu livestream). Nghe pitch chi tiết từng cá nhân." },
          { who: "Ngọc Ánh", task: "NHÂN VẬT CHÍNH 3 video: 'TIÊU ĐIỂM Trà Đen CTC – đậm vị, lên màu, tối ưu cost', 'Trà bị ĐẮNG GẮT – 3 lý do', 'Vì sao quán bạn pha trà mãi vẫn NHẠT?'." },
          { who: "Lan Anh", task: "Ma trận sản phẩm theo mô hình quán. Visual cho campaign T6." },
          { who: "Duy", task: "Tổng kết doanh thu. SEO: 'trà bị nhạt nguyên nhân', 'trà không lên màu'. Follow up 30 leads." },
          { who: "Vỹ", task: "Quay 6 video. Edit 'Tháng đầu tiên TEA MEDIA'." },
          { who: "Yến Nhi", task: "NHÂN VẬT CHÍNH 2 video: 'Tôi thử pha 5 cách – cách nào trà KHÔNG bị đắng?', 'CASE: Khách quán nói trà nhạt, mình đổi nền trà gì?'." },
        ],
        content: [
          { platform: "TikTok", items: [
            "🌟 [TIÊU ĐIỂM] Ngọc Ánh: Trà Đen CTC – đậm vị, lên màu, tối ưu cost",
            "Ngọc Ánh HOOK: 'Vì sao quán bạn pha trà mãi vẫn NHẠT?'",
            "Ngọc Ánh: 'Trà bị ĐẮNG GẮT – 3 lý do'",
            "Yến Nhi CASE: 'Khách nói trà nhạt – mình đổi gì?'",
            "Yến Nhi: 'Pha 5 cách – cách nào không bị đắng?'",
            "🛒 Shop: Combo Hồng Trà + CTC",
          ] },
          { platform: "FB Page", items: [
            "📌 [TIÊU ĐIỂM] Trà Đen CTC – Profile",
            "Ma trận nguyên liệu theo mô hình quán",
            "Tổng kết tháng 5",
          ] },
        ],
      },
    ],
  },
  {
    id: "t6", month: "Tháng 6", phase: "TĂNG TỐC + LIVE", color: "#1a5276",
    theme: "Pha chế + OEM + 🔴 BẮT ĐẦU LIVESTREAM TIKTOK",
    seasonal: "Pha chế + OEM + Live TikTok",
    goals: ["Live TikTok 2/tuần", "20 leads B2B", "Tiêu Điểm 4 loại mới", "Đơn TikTok Shop tăng 3x"],
    weeks: [
      { week: "Tuần 1-2", theme: "Live TikTok ra mắt + Tiêu Điểm Oolong Tấm + Trà Xanh Sen", mainCharacter: "Yến Nhi & Ánh thay phiên",
        tasks: [
          { who: "Bình", task: "1 video CHIỀU SÂU: 'Hiểu trà để chọn nền tốt – góc nhìn 30 năm'. Tham gia live đầu tiên (giới thiệu + tư vấn)." },
          { who: "Ngọc Ánh", task: "NHÂN VẬT CHÍNH host LIVE TIKTOK 2 buổi/tuần (Tư + Bảy 20h). 4 video VẤN ĐỀ: '90% quán trà sữa đang chọn sai loại trà', 'Tiêu điểm 2 loại mới', 'Trà KHÔNG LÊN MÀU – tại sao?', 'Mùa hè – combo trà nào lãi cao?'." },
          { who: "Vỹ", task: "Quay 8 video. Setup live studio TikTok. Thumbnail/highlight live." },
          { who: "Duy", task: "Push live: comment-to-DM funnel. SEO 'trà đậm vị', 'trà có hậu vị'. Follow up 50 leads." },
          { who: "Lan Anh", task: "Visual live: lower-third, frame, sản phẩm tag giá. Visual 4 Tiêu Điểm." },
          { who: "Yến Nhi", task: "NHÂN VẬT CHÍNH co-host LIVE. 3 video: 'Tôi thử 20 mẫu Cold Brew trong 1 ngày', 'TIÊU ĐIỂM Trà Xanh Sen', 'Một ngày HÁI TRÀ ngày mưa'." },
        ],
        content: [
          { platform: "TikTok", items: [
            "🔴 LIVE TIKTOK 2 buổi (Tư+Bảy 20h): Tư vấn trà + bán Shop",
            "🌟 [TIÊU ĐIỂM] Oolong Tấm Lớn – Cold Brew giá vốn thấp",
            "🌟 [TIÊU ĐIỂM] Trà Xanh Sen L1 – hương sen tự nhiên",
            "Ngọc Ánh HOOK: '90% quán trà sữa chọn sai loại trà'",
            "Ngọc Ánh: 'Trà KHÔNG LÊN MÀU – tại sao?'",
            "Yến Nhi: 'Tôi thử 20 mẫu Cold Brew trong 1 ngày'",
            "Bình CHIỀU SÂU: Hiểu trà để chọn nền tốt",
          ] },
          { platform: "FB Page", items: [
            "📌 [TIÊU ĐIỂM] Oolong Tấm Lớn",
            "📌 [TIÊU ĐIỂM] Trà Xanh Sen L1",
            "Live TikTok recap + sản phẩm bán chạy",
          ] },
          { platform: "Zalo OA", items: ["Broadcast Live TikTok 20h Tư + Bảy"] },
        ],
      },
      { week: "Tuần 3-4", theme: "Tiêu Điểm Oolong Lài + Matcha + 'Hiểu Trà' series", mainCharacter: "Yến Nhi & Ánh",
        tasks: [
          { who: "Bình", task: "QUAY 2 VIDEO HIỂU TRÀ: Ep1 'Trà bắt đầu từ đất', Ep2 'Tinh chỉnh > Trồng'. Live 1 buổi (chuyên sâu Oolong)." },
          { who: "Ngọc Ánh", task: "NHÂN VẬT CHÍNH live + 3 video: 'TIÊU ĐIỂM Oolong Lài', 'Cùng tên Oolong giá chênh 5 lần', 'Trà tròn vị là gì?'." },
          { who: "Vỹ", task: "Cinematic Hiểu Trà. Live 2 buổi/tuần. Edit highlight." },
          { who: "Duy", task: "Push T6: 50 báo giá. SEO 'trà có cấu trúc vị', 'trà ngọt hậu rõ'. Live conversion tracking." },
          { who: "Lan Anh", task: "Visual series Hiểu Trà. Catalog OEM update." },
          { who: "Yến Nhi", task: "NHÂN VẬT CHÍNH co-host live + 3 video: 'TIÊU ĐIỂM Matcha L2 – không phải Nhật', 'Tôi học pha trà từ Bình – tuần 1', 'Một ngày THỬ 30 LOẠI TRÀ'." },
        ],
        content: [
          { platform: "TikTok", items: [
            "🔴 LIVE 2 buổi/tuần",
            "🌟 [TIÊU ĐIỂM] Oolong Lài L1 – Oolong gặp lài",
            "🌟 [TIÊU ĐIỂM] Matcha L2 – không cần Nhật 1.5tr",
            "Bình CHIỀU SÂU Ep1: Trà bắt đầu từ đất",
            "Bình CHIỀU SÂU Ep2: Tinh chỉnh > Trồng",
            "Yến Nhi: 'Tôi thử 30 loại trà trong 1 ngày'",
            "Ngọc Ánh: 'Cùng tên Oolong giá chênh 5 lần'",
          ] },
          { platform: "FB Page", items: [
            "📌 [TIÊU ĐIỂM] Oolong Lài + Matcha L2",
            "Series Hiểu Trà ra mắt – Profile + lý do",
            "Tổng kết T5-T6",
          ] },
        ],
      },
    ],
  },
  {
    id: "t7", month: "Tháng 7", phase: "CHUẨN BỊ TRUNG THU", color: "#922B21",
    theme: "Pha chế mùa hè + 🥮 KHỞI ĐỘNG TRUNG THU (trước 2 tháng)",
    seasonal: "🥮 Trung Thu khởi động + Pha chế",
    goals: ["Cold Brew viral", "Pre-order Trung Thu", "30 leads B2B + 20 doanh nghiệp Trung Thu", "Live 3 buổi/tuần"],
    weeks: [
      { week: "Tuần 1-2", theme: "Tiêu Điểm Oolong Rang + Kim Tuyên + Mùa hè + Teaser Trung Thu", mainCharacter: "Yến Nhi & Ánh",
        tasks: [
          { who: "Bình", task: "1 video CHIỀU SÂU: 'Cold Brew – Vì sao trà ngọt tự nhiên không cần đường?'. Live 1 buổi tư vấn mùa hè." },
          { who: "Ngọc Ánh", task: "NHÂN VẬT CHÍNH host live 3/tuần. 4 video: 'TIÊU ĐIỂM Oolong Rang', 'TIÊU ĐIỂM Kim Tuyên cao cấp', 'Mùa hè bán trà nóng = phá sản', 'Combo Cold Brew lãi cao'." },
          { who: "Vỹ", task: "Time-lapse Cold Brew. Quay teaser Trung Thu cinematic. Live 3 buổi/tuần." },
          { who: "Duy", task: "Tung 'Combo Mùa Hè'. 30 sample Cold Brew. SEO 'Cold Brew nguyên liệu'. 20 doanh nghiệp Trung Thu sớm." },
          { who: "Lan Anh", task: "Poster Mùa Hè. THIẾT KẾ packaging Trung Thu. Menu mùa hè template (thu lead)." },
          { who: "Yến Nhi", task: "NHÂN VẬT CHÍNH co-host live + 3 video: 'Tôi pha Cold Brew với 5 loại trà – cái nào ngon nhất?', 'Một ngày HÁI TRÀ giữa nắng tháng 7', 'Teaser Trung Thu cảm xúc'." },
        ],
        content: [
          { platform: "TikTok", items: [
            "🔴 LIVE 3 buổi/tuần",
            "🌟 [TIÊU ĐIỂM] Oolong Rang – ấm bụng mùa thu",
            "🌟 [TIÊU ĐIỂM] Kim Tuyên cao cấp – Trung Thu mở đầu",
            "Ngọc Ánh HOOK: 'Mùa hè bán trà nóng = phá sản'",
            "Yến Nhi: 'Cold Brew với 5 loại trà'",
            "Bình CHIỀU SÂU: Cold Brew ngọt tự nhiên",
            "Yến Nhi: Teaser Trung Thu cảm xúc",
          ] },
          { platform: "FB Page", items: [
            "📌 [TIÊU ĐIỂM] Oolong Rang + Kim Tuyên",
            "Campaign Mùa Hè – combo ưu đãi",
            "Pre-order Trung Thu – early bird 15%",
          ] },
          { platform: "Zalo OA", items: ["Broadcast Pre-order Trung Thu"] },
        ],
      },
      { week: "Tuần 3-4", theme: "Tiêu Điểm Trà Xanh Gạo Rang + Tứ Quý + Tăng tốc Trung Thu", mainCharacter: "Yến Nhi & Ánh",
        tasks: [
          { who: "Bình", task: "1 video CHIỀU SÂU: 'Nền trà tốt > Công thức pha'. 1 vlog Trung Thu cùng Yến Nhi." },
          { who: "Ngọc Ánh", task: "NHÂN VẬT CHÍNH live 3/tuần. 3 video: 'TIÊU ĐIỂM Trà Xanh Gạo Rang', 'TIÊU ĐIỂM Tứ Quý', 'OEM chi phí thực – công khai'." },
          { who: "Vỹ", task: "TVC Trung Thu 60s. Live Trung Thu pre-order. Edit case study OEM." },
          { who: "Duy", task: "50 doanh nghiệp Trung Thu. Tổng kết Q1. SEO Trung Thu doanh nghiệp." },
          { who: "Lan Anh", task: "Hoàn thiện packaging Trung Thu. Catalog quà Trung Thu." },
          { who: "Yến Nhi", task: "NHÂN VẬT CHÍNH co-host + 3 video: 'Tôi đến nhà Bình tặng quà Trung Thu', 'Mở hộp Bảo Lộc Danh Trà', 'Một ngày TINH CHỈNH Tứ Quý L1'." },
        ],
        content: [
          { platform: "TikTok", items: [
            "🔴 LIVE 3 buổi/tuần (Trung Thu pre-order)",
            "🌟 [TIÊU ĐIỂM] Trà Xanh Gạo Rang",
            "🌟 [TIÊU ĐIỂM] Oolong Tứ Quý",
            "Ngọc Ánh: 'OEM chi phí thực – công khai'",
            "Yến Nhi tặng quà Trung Thu (cảm xúc)",
            "Bình CHIỀU SÂU: Nền trà > công thức",
            "Yến Nhi: Mở hộp Bảo Lộc Danh Trà",
          ] },
          { platform: "FB Page", items: [
            "📌 [TIÊU ĐIỂM] Trà Xanh Gạo Rang + Tứ Quý",
            "Catalog quà Trung Thu doanh nghiệp",
            "Pre-order Trung Thu – early bird",
          ] },
        ],
      },
    ],
  },
  {
    id: "t8", month: "Tháng 8", phase: "PUSH TRUNG THU", color: "#B7472A",
    theme: "🥮 Trung Thu PEAK + Pha chế nền + Live mạnh",
    seasonal: "🥮 Trung Thu PEAK",
    goals: ["Doanh thu Trung Thu 100-200tr", "Đại lý Trung Thu", "Live Trung Thu 4 buổi/tuần"],
    weeks: [
      { week: "Tuần 1-4", theme: "Tiêu Điểm 4 dòng cao cấp Trung Thu + Cảm xúc gia đình", mainCharacter: "Yến Nhi (cảm xúc) & Ánh (sản phẩm)",
        tasks: [
          { who: "Bình", task: "2 video CHIỀU SÂU: 'A Lan Nhã – vì sao đáng biếu?', 'Tứ Quý – vì sao gọi là Tứ Quý?'. 1 video gia đình Trung Thu cùng Yến Nhi. Live tư vấn cao cấp 1 buổi." },
          { who: "Ngọc Ánh", task: "NHÂN VẬT CHÍNH host live 4/tuần. 8 video: TIÊU ĐIỂM A Lan Nhã, Quý Phi, Bảo Lộc Danh Trà, Kim Quan Âm. Mở hộp 7 sản phẩm biếu. Live bán Trung Thu." },
          { who: "Vỹ", task: "TVC Trung Thu 60s. Live 4 buổi. Edit cảm xúc 'Trà & Mẹ'." },
          { who: "Duy", task: "Push doanh nghiệp Trung Thu peak. SEO Trung Thu mạnh + ads quà tặng." },
          { who: "Lan Anh", task: "Visual livestream Trung Thu. Tag giá hấp dẫn. Personalize doanh nghiệp." },
          { who: "Yến Nhi", task: "NHÂN VẬT CHÍNH co-host live + 8 video CẢM XÚC: 'Trà tặng mẹ', 'Trung Thu xa nhà', 'Yến Nhi gói quà', 'Cùng ba pha Bảo Lộc Danh Trà'." },
        ],
        content: [
          { platform: "TikTok", items: [
            "🔴 LIVE 4 buổi/tuần (Trung Thu peak)",
            "🌟 [TIÊU ĐIỂM] A Lan Nhã + Quý Phi + Bảo Lộc Danh Trà + Kim Quan Âm",
            "Yến Nhi: 'Trà tặng mẹ' (cảm xúc)",
            "Yến Nhi: 'Trung Thu xa nhà – gửi trà về'",
            "Ngọc Ánh: Mở hộp 7 bộ biếu tặng",
            "Bình CHIỀU SÂU: A Lan Nhã – vì sao đáng biếu?",
            "🛒 TikTok Shop: Combo Trung Thu",
          ] },
          { platform: "FB Page", items: [
            "📌 [TIÊU ĐIỂM] 4 dòng Oolong cao cấp",
            "Campaign Trung Thu: 'Trà tặng thay lời yêu thương'",
            "TVC 60s 'Trà & Đoàn Viên'",
            "Combo doanh nghiệp 100-500 hộp",
          ] },
          { platform: "Zalo OA", items: ["3 broadcast: Pre-order, Cao điểm, Last call"] },
        ],
      },
    ],
  },
  {
    id: "t9", month: "Tháng 9", phase: "ĐỈNH TRUNG THU", color: "#7E2D17",
    theme: "🥮 Tết Trung Thu (25/9) + Pha chế",
    seasonal: "🥮 Trung Thu ĐỈNH",
    goals: ["Đỉnh doanh thu Trung Thu", "Cuối campaign", "Bắt đầu nghĩ Tết"],
    weeks: [
      { week: "Tuần 1-4", theme: "Trung Thu peak (đến 25/9) → quay về pha chế", mainCharacter: "Yến Nhi & Ánh",
        tasks: [
          { who: "Bình", task: "1 video CHIỀU SÂU sau Trung Thu: 'Sau quà tặng – nghĩ về văn hóa thưởng trà Việt'. Bắt đầu concept Tết." },
          { who: "Ngọc Ánh", task: "NHÂN VẬT CHÍNH last call live Trung Thu (4/tuần). 4 video: TIÊU ĐIỂM Đông Phương Mỹ Nhân, Hộp Tứ Quý, GABA, Hồng Trà Cổ Thụ." },
          { who: "Vỹ", task: "Quay shipping Trung Thu chân thực. Concept TVC Tết." },
          { who: "Duy", task: "Chốt đơn cuối Trung Thu. Tổng kết doanh thu mùa. Outreach quà Tết doanh nghiệp." },
          { who: "Lan Anh", task: "Bắt đầu packaging Tết. Visual cảm ơn 25/9." },
          { who: "Yến Nhi", task: "NHÂN VẬT CHÍNH live + 4 video: 'Yến Nhi gói 100 hộp Trung Thu cuối', 'Phản ứng khách nhận quà', 'Trung Thu này tôi học gì?', 'Một ngày tinh chỉnh sau Trung Thu'." },
        ],
        content: [
          { platform: "TikTok", items: [
            "🔴 LIVE last call Trung Thu",
            "🌟 [TIÊU ĐIỂM] Đông Phương Mỹ Nhân + Hộp Tứ Quý + GABA + Hồng Trà Cổ Thụ",
            "Yến Nhi cảm xúc cuối Trung Thu",
            "Last call Trung Thu (15-22/9)",
            "Bình CHIỀU SÂU: Văn hóa thưởng trà",
            "Yến Nhi: Gói 100 hộp giao khách",
          ] },
          { platform: "FB Page", items: [
            "📌 [TIÊU ĐIỂM] 4 dòng cao cấp đỉnh",
            "Cảm ơn khách Trung Thu + lịch giao",
            "Tổng kết Trung Thu",
          ] },
        ],
      },
    ],
  },
  {
    id: "t10", month: "Tháng 10", phase: "ỔN ĐỊNH", color: "#1B4F72",
    theme: "Pha chế + OEM + Cộng đồng + Teaser Tết",
    seasonal: "Pha chế + OEM + Tiền-Tết",
    goals: ["Củng cố pha chế ổn định", "Cộng đồng 1000 thành viên", "Live đều 3/tuần"],
    weeks: [
      { week: "Tuần 1-4", theme: "Tiêu Điểm Cám Oolong + Đỏ + Lài Đặc Biệt + Shan Tuyết", mainCharacter: "Yến Nhi & Ánh",
        tasks: [
          { who: "Bình", task: "Workshop online 'Hiểu trà 60 phút'. 1 video CHIỀU SÂU: 'Tôi chọn Tứ Quý L1 thế nào?'." },
          { who: "Ngọc Ánh", task: "NHÂN VẬT CHÍNH live + 4 video: TIÊU ĐIỂM Cám Oolong, Oolong Đỏ, Trà Xanh Lài Đặc Biệt, Hồng Trà Shan Tuyết. 'Trà 110k làm gì lãi cao?'." },
          { who: "Vỹ", task: "Quay workshop. Phỏng vấn 5 khách hàng. Bắt đầu TVC Tết." },
          { who: "Duy", task: "Push trà thô sỉ. Outreach 50 doanh nghiệp Tết. SEO 'trà sỉ Bảo Lộc'." },
          { who: "Lan Anh", task: "Visual cộng đồng. Catalog Tết v1." },
          { who: "Yến Nhi", task: "NHÂN VẬT CHÍNH co-host + 4 video: 'Yến Nhi host Q&A', 'Tôi thử trà thô vs trà tinh chỉnh', 'Một ngày HÁI TRÀ tháng 10', 'CASE: Khách hàng kể chuyện'." },
        ],
        content: [
          { platform: "TikTok", items: [
            "🔴 LIVE 3 buổi/tuần",
            "🌟 [TIÊU ĐIỂM] Cám Oolong + Oolong Đỏ + Trà Xanh Lài ĐB + Hồng Trà Shan Tuyết",
            "Yến Nhi Q&A live",
            "Ngọc Ánh: 'Trà 110k làm gì lãi cao?'",
            "Bình CHIỀU SÂU: Cách tôi chọn Tứ Quý L1",
            "Yến Nhi: Trà thô vs trà tinh chỉnh",
          ] },
          { platform: "FB Page", items: [
            "📌 [TIÊU ĐIỂM] 4 loại trà tháng 10",
            "Workshop online miễn phí",
            "Push trà thô sỉ – minh bạch giá",
          ] },
        ],
      },
    ],
  },
  {
    id: "t11", month: "Tháng 11", phase: "KHỞI ĐỘNG TẾT", color: "#7B241C",
    theme: "Pha chế + 🎍 KHỞI ĐỘNG TẾT (trước 2 tháng)",
    seasonal: "🎍 Tết khởi động + Pha chế",
    goals: ["Pre-order Tết: 500 đơn", "30 doanh nghiệp Tết", "Live 4 buổi/tuần"],
    weeks: [
      { week: "Tuần 1-4", theme: "Tiêu Điểm Bạch Diệp Long + Xuân + Lon Kim Tuyên + Hộp Kim Tuyên", mainCharacter: "Yến Nhi (gia đình) & Ánh (sản phẩm)",
        tasks: [
          { who: "Bình", task: "2 video CHIỀU SÂU: 'Trà trong văn hóa Tết Việt – 30 năm tôi thấy gì?', 'Bảo Lộc Danh Trà – quà Tết hoàn hảo?'. 1 video gia đình Tết cùng Yến Nhi." },
          { who: "Ngọc Ánh", task: "NHÂN VẬT CHÍNH live 4/tuần. 6 video: TIÊU ĐIỂM Bạch Diệp Long, Xuân, Lon Kim Tuyên, Hộp Kim Tuyên 300g. Mở hộp 7 bộ biếu. Bảng giá quà Tết doanh nghiệp." },
          { who: "Vỹ", task: "TVC Tết 60s cinematic. Live Tết khởi động." },
          { who: "Duy", task: "Push Tết doanh nghiệp: 100 doanh nghiệp. SEO 'quà Tết doanh nghiệp', 'trà biếu Tết'." },
          { who: "Lan Anh", task: "Hoàn thiện packaging Tết. Personalize doanh nghiệp. Visual social Tết." },
          { who: "Yến Nhi", task: "NHÂN VẬT CHÍNH co-host live + 6 video CẢM XÚC: 'Tết là về nhà', 'Yến Nhi gói quà Tết', 'Bộ trà nào cho ba?', 'Trà Tết tự dùng hay biếu?'." },
        ],
        content: [
          { platform: "TikTok", items: [
            "🔴 LIVE 4 buổi/tuần (Tết khởi động)",
            "🌟 [TIÊU ĐIỂM] Bạch Diệp Long + Oolong Xuân + Lon Kim Tuyên + Hộp Kim Tuyên 300g",
            "Yến Nhi: 'Tết là về nhà'",
            "Ngọc Ánh: Mở 7 bộ biếu tặng cho Tết",
            "Bình CHIỀU SÂU: Trà trong văn hóa Tết",
            "Pre-order Tết – tặng 15% early bird",
          ] },
          { platform: "FB Page", items: [
            "📌 [TIÊU ĐIỂM] 4 dòng Tết",
            "Campaign Tết khởi động",
            "TVC 60s 'Trà & Tết'",
            "Quà Tết doanh nghiệp – báo giá lớn",
          ] },
          { platform: "Zalo OA", items: ["Broadcast Pre-order Tết"] },
        ],
      },
    ],
  },
  {
    id: "t12", month: "Tháng 12", phase: "PUSH TẾT", color: "#A93226",
    theme: "🎍 Tết PEAK + Pha chế nền",
    seasonal: "🎍 Tết PEAK",
    goals: ["Doanh thu Tết 300-500tr", "100 doanh nghiệp Tết", "Live Tết 6 buổi/tuần"],
    weeks: [
      { week: "Tuần 1-4", theme: "Tiêu Điểm Hộp A Lan Nhã + Đỏ L1 + Khói + Quế Hoa", mainCharacter: "Yến Nhi (cảm xúc) & Ánh (sản phẩm)",
        tasks: [
          { who: "Bình", task: "2 video CHIỀU SÂU: 'Quý Phi 280k đáng tiền hơn 280k bia?', 'Trà 30 năm – câu chuyện mẻ trà cuối năm'. 1 video gia đình Tết." },
          { who: "Ngọc Ánh", task: "NHÂN VẬT CHÍNH live 6/tuần. 8 video: TIÊU ĐIỂM Hộp A Lan Nhã 420k, Oolong Đỏ L1, Trà Đen Khói, Oolong Quế Hoa. Mở hộp combo." },
          { who: "Vỹ", task: "Live Tết 6 buổi. Quay shipping Tết. Edit cảm xúc 'Trà & Cha Mẹ'." },
          { who: "Duy", task: "Chốt 100 đơn doanh nghiệp Tết. SEO peak. Remarketing audience 6 tháng." },
          { who: "Lan Anh", task: "Personalize 100 doanh nghiệp. Visual live Tết." },
          { who: "Yến Nhi", task: "NHÂN VẬT CHÍNH co-host live + 8 video CẢM XÚC: 'Tết xa quê – trà gửi về', 'Yến Nhi pha trà cùng bà', 'Tết này tặng ba A Lan Nhã', 'Cùng ba mẹ thưởng Bảo Lộc Danh Trà'." },
        ],
        content: [
          { platform: "TikTok", items: [
            "🔴 LIVE 6 buổi/tuần (Tết PEAK)",
            "🌟 [TIÊU ĐIỂM] Hộp A Lan Nhã 420k + Oolong Đỏ L1 + Trà Đen Khói + Oolong Quế Hoa",
            "Yến Nhi: 'Tết xa quê – trà gửi về'",
            "Ngọc Ánh: Mở hộp Tết cao cấp",
            "Bình CHIỀU SÂU: Câu chuyện mẻ trà cuối năm",
            "Yến Nhi pha trà cùng bà",
          ] },
          { platform: "FB Page", items: [
            "📌 [TIÊU ĐIỂM] 4 dòng Tết peak",
            "Campaign Tết peak",
            "Last call quà Tết doanh nghiệp",
          ] },
        ],
      },
    ],
  },
  {
    id: "t1-2", month: "Tháng 1–2", phase: "ĐỈNH TẾT & TỔNG KẾT", color: "#641E16",
    theme: "🎍 Tết Nguyên Đán (17/2/2027) + Tổng kết",
    seasonal: "🎍 Tết Nguyên Đán + Hậu Tết",
    goals: ["Doanh thu Tết kỷ lục", "Khẳng định #1 nguyên liệu trà VN", "Plan 2027"],
    weeks: [
      { week: "T1 + T2 (Tết)", theme: "Tiêu Điểm Hộp Tứ Quý + Hộp Kim Quan Âm + Sợi + PEKOE", mainCharacter: "Yến Nhi & Ánh + Bình tổng kết",
        tasks: [
          { who: "Bình", task: "3 video CHIỀU SÂU: 'Tổng kết 10 tháng', 'Tầm nhìn 2027', 'Lời cảm ơn'. Live tổng kết 1 buổi." },
          { who: "Ngọc Ánh", task: "NHÂN VẬT CHÍNH live last call Tết. 4 video: TIÊU ĐIỂM Hộp Tứ Quý 300g, Hộp Kim Quan Âm 300g, Oolong Sợi 700k, Trà Đen PEKOE. Tổng hợp báo cáo 10 tháng." },
          { who: "Vỹ", task: "Live Tết liên tục. Edit tổng kết 10 tháng cinematic 3-5p. Concept 2027." },
          { who: "Duy", task: "Đỉnh doanh thu Tết. Tổng kết 10 tháng. Plan 2027 SEO." },
          { who: "Lan Anh", task: "Visual tổng kết. Lì xì digital. Visual 2027." },
          { who: "Yến Nhi", task: "NHÂN VẬT CHÍNH co-host live + 4 video: 'Tết của tôi với Trí Việt', 'Cảm ơn 10 tháng', 'Năm mới với trà Việt', 'Hành trình 10 tháng làm media trà'." },
        ],
        content: [
          { platform: "TikTok", items: [
            "🔴 LIVE Tết liên tục đến 17/2",
            "🌟 [TIÊU ĐIỂM] Hộp Tứ Quý 300g + Kim Quan Âm 300g + Sợi + PEKOE",
            "Yến Nhi: 'Tết của tôi với Trí Việt'",
            "Bình tổng kết 10 tháng",
            "Last call Tết",
            "Lời cảm ơn năm mới",
          ] },
          { platform: "FB Page", items: [
            "📌 [TIÊU ĐIỂM] 4 dòng cuối series",
            "Tổng kết 10 tháng – minh bạch",
            "Tết Nguyên Đán – Trà là văn hóa",
            "Lộ trình 2027",
          ] },
        ],
      },
    ],
  },
];

const SEASONS = [
  { name: "Pha chế & Gia công OEM", icon: "☕", time: "Quanh năm (T5–T2)", color: "#2d5a3f", desc: "Trục doanh thu chính. Đối tượng: chủ quán, chuỗi, thương mại, xuất khẩu." },
  { name: "Trung Thu", icon: "🥮", time: "T7 khởi động → T8 PEAK → T9 ĐỈNH (25/9)", color: "#922B21", desc: "Chạy trước 2 tháng. Đối tượng: doanh nghiệp tặng nhân viên, gia đình biếu ba mẹ." },
  { name: "Tết Nguyên Đán", icon: "🎍", time: "T11 khởi động → T12 PEAK → T1-T2 ĐỈNH (17/2/2027)", color: "#A93226", desc: "Chạy trước 2 tháng. Đối tượng: doanh nghiệp quà Tết, gia đình biếu." },
  { name: "Trà thưởng cá nhân", icon: "🍵", time: "Quanh năm – mạnh hơn T10–T2", color: "#1B4F72", desc: "Người sành trà, dân văn phòng. Dòng cao cấp 45k–280k/100g." },
];

const WORKFLOW = [
  { step: 1, title: "Bình lên kế hoạch tuần", desc: "CN tối, Bình review báo cáo team → kế hoạch chi tiết tuần mới: chủ đề, định hướng, KPI. Gửi group team trước 21h CN.", who: "Bình", color: "#8B6914" },
  { step: 2, title: "Cá nhân nhận task → kế hoạch chi tiết", desc: "Trong 24h (đến hết Thứ 2), mỗi người tự lên kế hoạch CHI TIẾT: timeline, công cụ, sản phẩm, KPI cá nhân. Gửi lại Bình.", who: "Cả team", color: "#27ae60" },
  { step: 3, title: "Bình duyệt kế hoạch cá nhân", desc: "Thứ 2 tối – Thứ 3 sáng, Bình duyệt từng kế hoạch: OK / chỉnh / bổ sung.", who: "Bình", color: "#8B6914" },
  { step: 4, title: "Triển khai từ Thứ 3", desc: "Triển khai theo kế hoạch đã duyệt. Cập nhật tiến độ hàng ngày trên Sheet.", who: "Cả team", color: "#2980b9" },
  { step: 5, title: "Báo cáo tuần (Thứ 6)", desc: "Mỗi người báo cáo template chuẩn. Bot tự pull data + summary cho Bình tối Thứ 6.", who: "Cả team → Bình", color: "#c0392b" },
];

const REPORT_TEMPLATE = [
  { who: "Ngọc Ánh", emoji: "📋", color: "#2980b9", items: ["Số bài đăng/kênh", "Engagement từng bài", "Followers tăng/giảm", "Top 3 bài tốt nhất + lý do", "Chi phí ads + CPM/CPC/CTR", "Số live + viewers + CR", "Insights comment/inbox"] },
  { who: "Duy", emoji: "💰", color: "#27ae60", items: ["Số leads B2B/B2C", "Đơn hàng + doanh thu", "Đơn TikTok Shop", "Pipeline đang chốt", "Khách quay lại", "Top sản phẩm bán", "SEO ranking", "Số bài SEO + traffic web"] },
  { who: "Vỹ", emoji: "🎬", color: "#c0392b", items: ["Số video hoàn thành", "Video pending + lý do", "Total views + engagement", "Video viral nhất", "Số live đã setup", "Ý tưởng quay tuần sau"] },
  { who: "Lan Anh", emoji: "🎨", color: "#8e44ad", items: ["Số design hoàn thành", "Design pending", "Visual cần Bình duyệt", "Stock cần chụp", "Đề xuất cải thiện"] },
  { who: "Yến Nhi", emoji: "🌟", color: "#e67e22", items: ["Số video làm nhân vật chính (~50%)", "Số live đã co-host", "Video viral nhất", "Comment/inbox cá nhân", "Phản hồi followers", "Ý tưởng từ trải nghiệm", "Hỗ trợ quay"] },
];

const TELEGRAM_WF = [
  { time: "6:00", icon: "🌅", title: "Nhắc sáng", desc: "Bot đọc Sheet → gửi Bình: Chủ đề tuần, task hôm nay, tiến độ pending." },
  { time: "9:00", icon: "💡", title: "Gợi ý sáng tạo", desc: "Bot scan trending TikTok + Google Trends ngành trà → top trend, hook mạnh, hashtag hot." },
  { time: "14:00", icon: "📊", title: "Cập nhật real-time", desc: "Bot pull data: views/engagement bài hôm qua, leads Duy, comment chưa trả lời." },
  { time: "20:00", icon: "🌙", title: "Review tối", desc: "Bot tổng hợp ngày: task đã/chưa xong, tiến độ tuần, preview ngày mai." },
  { time: "Thứ 6 21:00", icon: "📋", title: "Báo cáo tuần", desc: "Bot pull báo cáo team → format → gửi Bình. Đề xuất 3 ưu tiên." },
  { time: "CN 9:00", icon: "🎯", title: "Hỗ trợ kế hoạch tuần mới", desc: "Bình gửi note → AI gợi ý chi tiết: themes, content, KPI, dự đoán xu hướng." },
];

function App() {
  const [tab, setTab] = useState("plan");
  const [activeMonth, setActiveMonth] = useState(0);
  const [activeWeek, setActiveWeek] = useState(0);
  const [expandSection, setExpandSection] = useState(null);
  const [expandPillar, setExpandPillar] = useState(null);

  const month = MONTHS[activeMonth];
  const w = month.weeks[activeWeek] || month.weeks[0];

  return (
    <div style={{ fontFamily: "'Noto Serif', Georgia, serif", background: "#FAF8F0", minHeight: "100vh", color: "#2c2c2c" }}>
      <div style={{ background: "linear-gradient(135deg, #1a3c2a 0%, #2d5a3f 50%, #1a5276 100%)", padding: "22px 14px 14px", color: "#FAF8F0" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div style={{ fontSize: 9, letterSpacing: 3, textTransform: "uppercase", opacity: 0.6 }}>TEA MEDIA STRATEGY v3</div>
          <h1 style={{ fontSize: 21, fontWeight: 800, margin: "2px 0", letterSpacing: -0.3 }}>Trà Trí Việt – Kế Hoạch 10 Tháng</h1>
          <div style={{ fontSize: 11, opacity: 0.78 }}>T5/2026 → T2/2027 • Vấn Đề → Giải Pháp • TikTok Shop + DM</div>
          <div style={{ display: "flex", gap: 5, marginTop: 11, overflowX: "auto", paddingBottom: 2 }}>
            {[
              { id: "plan", label: "📋 Kế Hoạch" },
              { id: "spotlight", label: "🌟 Tiêu Điểm Trà" },
              { id: "pillars", label: "🎯 5 Pillars" },
              { id: "hooks", label: "🪝 Hooks" },
              { id: "newcontent", label: "🎬 Content Mới" },
              { id: "team", label: "👥 Team" },
              { id: "seasons", label: "📅 Mùa" },
              { id: "workflow", label: "🔄 WF" },
              { id: "keywords", label: "🔍 Keys" },
              { id: "telegram", label: "🤖 Bot" },
              { id: "report", label: "📊 BC" },
            ].map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                padding: "6px 11px", borderRadius: 18, border: "1px solid rgba(255,255,255,0.25)",
                background: tab === t.id ? "rgba(255,255,255,0.22)" : "transparent",
                color: "#FAF8F0", fontSize: 10, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap",
                fontWeight: tab === t.id ? 700 : 400,
              }}>{t.label}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "14px 14px 60px" }}>

        {/* PLAN */}
        {tab === "plan" && (<>
          <div style={{ display: "flex", gap: 5, overflowX: "auto", marginBottom: 12, paddingBottom: 4 }}>
            {MONTHS.map((m, i) => (
              <button key={i} onClick={() => { setActiveMonth(i); setActiveWeek(0); setExpandSection(null); }} style={{
                padding: "9px 10px", borderRadius: 11, border: activeMonth === i ? `2px solid ${m.color}` : "2px solid transparent",
                background: activeMonth === i ? "#fff" : "rgba(255,255,255,0.55)", cursor: "pointer", fontFamily: "inherit",
                textAlign: "center", minWidth: 78,
              }}>
                <div style={{ fontSize: 8.5, fontWeight: 700, color: m.color, letterSpacing: 0.5 }}>{m.phase}</div>
                <div style={{ fontSize: 11, fontWeight: 600, marginTop: 2 }}>{m.month}</div>
              </button>
            ))}
          </div>

          <div style={{ background: "#fff", borderRadius: 14, padding: 14, marginBottom: 12, borderLeft: `4px solid ${month.color}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
              <div style={{ fontSize: 9, letterSpacing: 1.5, color: month.color, fontWeight: 700, textTransform: "uppercase" }}>{month.phase} • {month.month}</div>
              <span style={{ fontSize: 10, padding: "3px 8px", background: `${month.color}12`, color: month.color, borderRadius: 8, fontWeight: 600 }}>{month.seasonal}</span>
            </div>
            <h2 style={{ fontSize: 16, margin: "5px 0 8px", color: month.color, lineHeight: 1.3 }}>{month.theme}</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
              {month.goals.map((g, i) => (
                <span key={i} style={{ fontSize: 10, background: "#fafaf5", color: "#555", padding: "4px 9px", borderRadius: 8, fontWeight: 500, border: "1px solid #e8e4db" }}>✓ {g}</span>
              ))}
            </div>
          </div>

          {month.weeks.length > 1 && (
            <div style={{ display: "flex", gap: 5, marginBottom: 12, overflowX: "auto" }}>
              {month.weeks.map((wk, i) => (
                <button key={i} onClick={() => { setActiveWeek(i); setExpandSection(null); }} style={{
                  padding: "7px 11px", borderRadius: 9, border: "none", whiteSpace: "nowrap",
                  background: activeWeek === i ? month.color : "rgba(255,255,255,0.7)",
                  color: activeWeek === i ? "#fff" : "#555", fontSize: 10.5, cursor: "pointer", fontFamily: "inherit", fontWeight: 600,
                }}>
                  {wk.week}
                </button>
              ))}
            </div>
          )}

          <div style={{ background: "#fff", borderRadius: 14, padding: 14, marginBottom: 12 }}>
            <h3 style={{ fontSize: 14, margin: "0 0 4px", color: month.color }}>🎯 {w.theme}</h3>
            <div style={{ fontSize: 10, color: "#888", marginBottom: 6 }}>{w.week}</div>
            {w.mainCharacter && (
              <div style={{ fontSize: 10.5, padding: "6px 10px", background: "#fff8e1", border: "1px solid #ffe082", borderRadius: 8, color: "#7d5a00", marginBottom: 12 }}>
                🎬 <strong>Nhân vật chính:</strong> {w.mainCharacter}
              </div>
            )}

            <div style={{ fontSize: 10.5, fontWeight: 700, color: "#444", marginBottom: 8 }}>📌 PHÂN CÔNG</div>
            {w.tasks.map((t, i) => {
              const member = TEAM.find(m => m.name === t.who) || TEAM[0];
              return (
                <div key={i} style={{ display: "flex", gap: 9, marginBottom: 8, padding: "9px 10px", background: "#fafaf5", borderRadius: 9, border: `1px solid ${member.color}20` }}>
                  <div style={{ width: 32, height: 32, borderRadius: 9, background: `${member.color}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>
                    {member.emoji}
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: member.color }}>{member.name}</div>
                    <div style={{ fontSize: 11.5, color: "#444", lineHeight: 1.5, marginTop: 2 }}>{t.task}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ background: "#fff", borderRadius: 14, padding: 14 }}>
            <div style={{ fontSize: 10.5, fontWeight: 700, color: "#444", marginBottom: 10 }}>📅 NỘI DUNG ĐĂNG THEO NỀN TẢNG</div>
            {w.content.map((c, ci) => (
              <div key={ci} style={{ marginBottom: 10 }}>
                <div onClick={() => setExpandSection(expandSection === ci ? null : ci)} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer",
                  padding: "8px 11px", background: expandSection === ci ? `${month.color}08` : "#f8f6ee", borderRadius: 9,
                  border: `1px solid ${expandSection === ci ? month.color + '30' : '#e8e4db'}`,
                }}>
                  <span style={{ fontSize: 11.5, fontWeight: 700, color: "#333" }}>{c.platform}</span>
                  <span style={{ fontSize: 14, color: "#999" }}>{expandSection === ci ? "−" : "+"}</span>
                </div>
                {expandSection === ci && (
                  <div style={{ padding: "8px 10px 2px" }}>
                    {c.items.map((item, ii) => (
                      <div key={ii} style={{ fontSize: 11.5, color: "#555", padding: "5px 0 5px 12px", borderLeft: `2px solid ${month.color}40`, marginBottom: 4, lineHeight: 1.4 }}>
                        {item}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </>)}

        {/* TIÊU ĐIỂM TRÀ */}
        {tab === "spotlight" && (
          <div style={{ marginTop: 14 }}>
            <h2 style={{ fontSize: 17, margin: "0 0 4px", color: "#1a3c2a" }}>🌟 Series Tiêu Điểm Trà</h2>
            <p style={{ fontSize: 11, color: "#666", margin: "0 0 14px" }}>Mỗi tuần 1 video TikTok + 1 bài Page về 1 loại trà cụ thể. Format "giải mã" – dễ hiểu.</p>

            <div style={{ background: "#fff", borderRadius: 12, padding: 13, marginBottom: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#1a3c2a", marginBottom: 9 }}>📐 Cấu trúc video Tiêu Điểm (45-60s)</div>
              {TEA_SPOTLIGHT_TEMPLATE.map((s, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8, padding: 9, background: "#fafaf5", borderRadius: 8 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#1a3c2a", minWidth: 90 }}>{s.part}</div>
                  <div style={{ fontSize: 11, color: "#555", lineHeight: 1.5 }}>{s.desc}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "#fff", borderRadius: 12, padding: 13 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#1a3c2a", marginBottom: 10 }}>📅 Lịch Tiêu Điểm 36 tuần</div>
              {TEA_SPOTLIGHT_SCHEDULE.map((t, i) => (
                <div key={i} style={{ padding: "10px 11px", background: i % 2 === 0 ? "#fafaf5" : "#fff", borderRadius: 8, marginBottom: 5, border: "1px solid #e8e4db" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4, flexWrap: "wrap", gap: 4 }}>
                    <span style={{ fontSize: 9.5, fontWeight: 700, color: "#8B6914", letterSpacing: 0.5 }}>{t.week}</span>
                    <span style={{ fontSize: 9, padding: "2px 7px", background: "#e8f5e9", color: "#2e7d32", borderRadius: 5, fontWeight: 600 }}>{t.group}</span>
                  </div>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: "#2c2c2c", marginBottom: 2 }}>{t.tea}</div>
                  <div style={{ fontSize: 10, color: "#8B6914", fontWeight: 600, marginBottom: 4 }}>{t.price}</div>
                  <div style={{ fontSize: 10.5, color: "#666", lineHeight: 1.5 }}>
                    <strong>Đối tượng:</strong> {t.target}<br/>
                    <strong>Đặc tính/Góc nhìn:</strong> {t.angle}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PILLARS */}
        {tab === "pillars" && (
          <div style={{ marginTop: 14 }}>
            <h2 style={{ fontSize: 17, margin: "0 0 4px", color: "#1a3c2a" }}>🎯 5 Nhóm Nội Dung Chính</h2>
            <p style={{ fontSize: 11, color: "#666", margin: "0 0 14px" }}>Vấn đề → Giải thích → Giải pháp. KHÔNG làm công thức pha chế.</p>

            {CONTENT_PILLARS.map((p, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 12, padding: 12, marginBottom: 8, borderLeft: `4px solid ${p.color}` }}>
                <div onClick={() => setExpandPillar(expandPillar === i ? null : i)} style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: p.color }}>{p.name}</div>
                    <div style={{ fontSize: 10.5, color: "#888", marginTop: 2 }}>{p.angle}</div>
                  </div>
                  <span style={{ fontSize: 16, color: "#999" }}>{expandPillar === i ? "−" : "+"}</span>
                </div>
                {expandPillar === i && (
                  <div style={{ marginTop: 10, paddingTop: 10, borderTop: "1px solid #f0ede5" }}>
                    <div style={{ fontSize: 10.5, fontWeight: 700, color: "#444", marginBottom: 6 }}>🪝 HOOKS MẪU:</div>
                    {p.hooks.map((h, hi) => (
                      <div key={hi} style={{ fontSize: 11, color: "#555", padding: "5px 9px", background: `${p.color}08`, borderRadius: 6, marginBottom: 4, borderLeft: `2px solid ${p.color}40` }}>
                        "{h}"
                      </div>
                    ))}
                    <div style={{ fontSize: 10.5, fontWeight: 700, color: "#444", marginTop: 10, marginBottom: 6 }}>💡 GIẢI PHÁP CÓ THỂ ĐƯA:</div>
                    {p.solutions.map((s, si) => (
                      <div key={si} style={{ fontSize: 11, color: "#666", padding: "3px 0 3px 12px", borderLeft: `2px solid ${p.color}30`, marginBottom: 3 }}>
                        • {s}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div style={{ background: "linear-gradient(135deg, #1a3c2a, #1a5276)", borderRadius: 12, padding: 14, color: "#FAF8F0", marginTop: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>⚠️ Nguyên tắc</div>
              <div style={{ fontSize: 10.5, lineHeight: 1.7, opacity: 0.92 }}>
                <div>• KHÔNG làm công thức pha chế cụ thể</div>
                <div>• Đánh vào: tò mò + cái tôi + giá trị thực tế người xem nhận</div>
                <div>• Mọi video kết bằng CTA: Inbox tư vấn / Mua TikTok Shop / Comment hỏi thêm</div>
                <div>• Lặp lại keys gu vị: đậm vị, thơm, lên màu, hậu vị, tròn vị</div>
              </div>
            </div>
          </div>
        )}

        {/* HOOKS */}
        {tab === "hooks" && (
          <div style={{ marginTop: 14 }}>
            <h2 style={{ fontSize: 17, margin: "0 0 4px", color: "#1a3c2a" }}>🪝 7 Loại Hook Mạnh</h2>
            <p style={{ fontSize: 11, color: "#666", margin: "0 0 14px" }}>Mỗi video TikTok PHẢI có hook trong 3-5s đầu.</p>

            {HOOK_TYPES.map((h, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 11, padding: 13, marginBottom: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#1a3c2a", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700 }}>{i + 1}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#1a3c2a" }}>{h.type}</div>
                </div>
                <div style={{ fontSize: 10.5, color: "#888", marginBottom: 4 }}>Công thức: <span style={{ color: "#555", fontFamily: "monospace" }}>{h.template}</span></div>
                <div style={{ fontSize: 11.5, padding: "8px 11px", background: "#fff8e1", borderRadius: 7, color: "#7d5a00", fontStyle: "italic", border: "1px solid #ffe082" }}>"{h.example}"</div>
              </div>
            ))}
          </div>
        )}

        {/* NEW CONTENT */}
        {tab === "newcontent" && (
          <div style={{ marginTop: 14 }}>
            <h2 style={{ fontSize: 17, margin: "0 0 4px", color: "#1a3c2a" }}>🎬 Content Mới – Thay thế Máy Móc Xưởng</h2>
            <p style={{ fontSize: 11, color: "#666", margin: "0 0 14px" }}>Hạn chế / không làm content máy móc kỹ thuật. Thay bằng:</p>

            {NEW_CONTENT_TYPES.map((n, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 12, padding: 13, marginBottom: 9, borderLeft: `4px solid ${n.color}` }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: n.color, marginBottom: 4 }}>{n.type}</div>
                <div style={{ fontSize: 11, color: "#555", lineHeight: 1.55 }}>{n.desc}</div>
              </div>
            ))}

            <div style={{ background: "#fff8e1", borderRadius: 12, padding: 13, border: "1px solid #ffe082", marginTop: 10 }}>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: "#7d5a00", marginBottom: 5 }}>💡 Tại sao thay đổi?</div>
              <div style={{ fontSize: 10.5, color: "#5d4500", lineHeight: 1.6 }}>
                Content máy móc khô và khó tạo cảm xúc. Người xem muốn thấy CON NGƯỜI – câu chuyện – cảm xúc – giải pháp. Hái trà, thử trà, tinh chỉnh, case khách – đều là những thứ có HÌNH ẢNH ĐỘC ĐÁO mà đối thủ không có.
              </div>
            </div>
          </div>
        )}

        {/* TEAM */}
        {tab === "team" && (
          <div style={{ marginTop: 14 }}>
            <h2 style={{ fontSize: 17, margin: "0 0 14px", color: "#1a3c2a" }}>👥 Tea Media Team</h2>
            <div style={{ background: "#fff8e1", borderRadius: 12, padding: 13, marginBottom: 12, border: "1px solid #ffe082" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#7d5a00", marginBottom: 5 }}>🎬 Quy tắc nhân vật</div>
              <div style={{ fontSize: 11, color: "#5d4500", lineHeight: 1.6 }}>
                • <strong>Yến Nhi & Ngọc Ánh</strong>: thay phiên ~50% video<br/>
                • <strong>Bình</strong>: 1 video/1-2 tuần với CHIỀU SÂU
              </div>
            </div>
            {TEAM.map((m, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 12, padding: 13, marginBottom: 9, borderLeft: `4px solid ${m.color}`, display: "flex", gap: 11 }}>
                <div style={{ width: 42, height: 42, borderRadius: 11, background: `${m.color}12`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{m.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: m.color }}>{m.name}</div>
                  <div style={{ fontSize: 10.5, color: "#666", marginBottom: 4 }}>{m.role}</div>
                  <div style={{ fontSize: 10.5, color: "#888", lineHeight: 1.55 }}>{m.detail}</div>
                </div>
              </div>
            ))}
            <div style={{ background: "#fff", borderRadius: 12, padding: 13, marginTop: 10 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#1a3c2a", marginBottom: 8 }}>📅 Nền tảng & Tần suất</div>
              {PLATFORMS.map((p, i) => (
                <div key={i} style={{ padding: "8px 0", borderBottom: i < PLATFORMS.length - 1 ? "1px solid #f0ede5" : "none" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 4 }}>
                    <span style={{ fontSize: 12, fontWeight: 600 }}>{p.icon} {p.name}</span>
                    <span style={{ fontSize: 9.5, color: "#888", background: "#f5f3eb", padding: "2px 7px", borderRadius: 7 }}>{p.posting}</span>
                  </div>
                  <div style={{ fontSize: 10, color: "#888", marginTop: 2 }}>{p.focus}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SEASONS */}
        {tab === "seasons" && (
          <div style={{ marginTop: 14 }}>
            <h2 style={{ fontSize: 17, margin: "0 0 4px", color: "#1a3c2a" }}>📅 Lịch Mùa Vụ</h2>
            <p style={{ fontSize: 11, color: "#666", margin: "0 0 12px" }}>Chạy đúng thời điểm = thắng lớn.</p>
            {SEASONS.map((s, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 12, padding: 13, marginBottom: 9, borderLeft: `4px solid ${s.color}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 5 }}>
                  <span style={{ fontSize: 22 }}>{s.icon}</span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: s.color }}>{s.name}</div>
                    <div style={{ fontSize: 10, color: "#888" }}>{s.time}</div>
                  </div>
                </div>
                <div style={{ fontSize: 11, color: "#555", lineHeight: 1.55 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        )}

        {/* WORKFLOW */}
        {tab === "workflow" && (
          <div style={{ marginTop: 14 }}>
            <h2 style={{ fontSize: 17, margin: "0 0 4px", color: "#1a3c2a" }}>🔄 Workflow Tuần</h2>
            <p style={{ fontSize: 11, color: "#666", margin: "0 0 12px" }}>Bình → Team → Cá nhân chi tiết → Bình duyệt → Triển khai</p>
            {WORKFLOW.map((wf, i) => (
              <div key={i} style={{ display: "flex", gap: 11, marginBottom: 12 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                  <div style={{ width: 34, height: 34, borderRadius: "50%", background: wf.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700 }}>{wf.step}</div>
                  {i < WORKFLOW.length - 1 && <div style={{ width: 2, flex: 1, background: `${wf.color}40`, marginTop: 4 }} />}
                </div>
                <div style={{ flex: 1, background: "#fff", borderRadius: 11, padding: 11 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 5 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: wf.color }}>{wf.title}</div>
                    <span style={{ fontSize: 9, padding: "3px 7px", background: `${wf.color}12`, color: wf.color, borderRadius: 6, fontWeight: 600 }}>{wf.who}</span>
                  </div>
                  <div style={{ fontSize: 11, color: "#555", lineHeight: 1.55, marginTop: 5 }}>{wf.desc}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* KEYWORDS */}
        {tab === "keywords" && (
          <div style={{ marginTop: 14 }}>
            <h2 style={{ fontSize: 17, margin: "0 0 14px", color: "#1a3c2a" }}>🔍 Keywords</h2>
            {Object.entries(KEYWORDS).map(([cat, kws]) => (
              <div key={cat} style={{ background: "#fff", borderRadius: 12, padding: 12, marginBottom: 8 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#1a3c2a", marginBottom: 7, textTransform: "uppercase", letterSpacing: 1 }}>
                  {cat === "taste" ? "🍵 GU VỊ – Pha Chế (LẶP XUYÊN SUỐT)" : cat === "core" ? "🎯 Cốt Lõi" : cat === "product" ? "🍃 Sản Phẩm" : cat === "brand" ? "🏷️ Thương Hiệu" : "🔎 Long-tail"}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                  {kws.map((kw, i) => (
                    <span key={i} style={{
                      fontSize: 10.5, padding: "4px 9px", borderRadius: 14, fontWeight: 500,
                      background: cat === "taste" ? "#ffecb3" : cat === "core" ? "#e8f5e9" : cat === "product" ? "#fff3e0" : cat === "brand" ? "#e3f2fd" : "#f3e5f5",
                      color: cat === "taste" ? "#7d5a00" : cat === "core" ? "#2e7d32" : cat === "product" ? "#e65100" : cat === "brand" ? "#1565c0" : "#7b1fa2",
                    }}>{kw}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TELEGRAM */}
        {tab === "telegram" && (
          <div style={{ marginTop: 14 }}>
            <h2 style={{ fontSize: 17, margin: "0 0 4px", color: "#1a3c2a" }}>🤖 Telegram Bot</h2>
            <p style={{ fontSize: 11, color: "#666", margin: "0 0 12px" }}>Tự động: nhắc lịch, đọc báo cáo, gợi ý xu hướng, hỗ trợ kế hoạch.</p>
            <div style={{ background: "#fff", borderRadius: 12, padding: 13 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#1a3c2a", marginBottom: 9 }}>⏰ Lịch nhắc tự động</div>
              {TELEGRAM_WF.map((wf, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, padding: 10, background: "#f8f6ee", borderRadius: 8 }}>
                  <div style={{ fontSize: 21, flexShrink: 0 }}>{wf.icon}</div>
                  <div>
                    <div style={{ fontSize: 11.5, fontWeight: 700, color: "#1a3c2a" }}>{wf.time} – {wf.title}</div>
                    <div style={{ fontSize: 10.5, color: "#555", lineHeight: 1.5, marginTop: 2 }}>{wf.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* REPORT */}
        {tab === "report" && (
          <div style={{ marginTop: 14 }}>
            <h2 style={{ fontSize: 17, margin: "0 0 4px", color: "#1a3c2a" }}>📊 Báo Cáo Tuần</h2>
            <p style={{ fontSize: 11, color: "#666", margin: "0 0 12px" }}>Mỗi Thứ 6, ALL team báo cáo. Bot tổng hợp gửi Bình tối Thứ 6.</p>
            {REPORT_TEMPLATE.map((r, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 11, padding: 11, marginBottom: 8, borderLeft: `4px solid ${r.color}` }}>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: r.color, marginBottom: 7 }}>{r.emoji} {r.who}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                  {r.items.map((item, j) => (
                    <span key={j} style={{ fontSize: 10, padding: "3px 8px", background: "#fafaf5", borderRadius: 7, color: "#555", border: "1px solid #e8e4db" }}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
