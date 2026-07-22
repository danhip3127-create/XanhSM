import { UpcomingService } from '../types';

export const upcomingServicesData: UpcomingService[] = [
  {
    id: 'upcoming-pooling',
    name: 'Green Pooling',
    status: 'Dịch vụ thử nghiệm',
    launchDate: 'Quý I, 2026',
    tagline: 'Đi Chung Tiết Kiệm - Ghép Chuyến Thông Minh Bằng Trí Tuệ Nhân Tạo',
    heroImage: 'https://lh3.googleusercontent.com/d/1CvhmCBoTmKbUaNybuvoNgb3lOqHXNujl',
    intro: 'Green Pooling là cuộc cách mạng tối ưu chi phí đi lại hàng ngày. Bằng thuật toán ghép chuyến thông minh AI, hệ thống sẽ kết nối những hành khách có cùng tuyến đường di chuyển lên cùng một chuyến taxi điện, giúp giảm đến 45% chi phí cho mỗi người mà vẫn đảm bảo sự riêng tư và lộ trình êm ái tối đa.',
    features: [
      { title: 'Tối ưu bằng AI', desc: 'Thuật toán tự động tính toán lộ trình đón/trả khách tối ưu sao cho hành trình không bị lệch quá 5 phút so với đi riêng.' },
      { title: 'Tiết kiệm vượt trội', desc: 'Chia sẻ chi phí chuyến đi trực tiếp trên hóa đơn, cước phí giảm tới 45%.' },
      { title: 'An tâm tuyệt đối', desc: 'Chỉ ghép đôi những người dùng đã được xác minh danh tính 100% trên hệ thống Xanh SM.' },
      { title: 'Góp thêm 1 cây xanh', desc: 'Tăng công suất phục vụ của xe, giảm mật độ phương tiện trên đường, bảo vệ khí hậu.' }
    ],
    aiSimulationTitle: 'Mô phỏng Trí Tuệ Nhân Tạo Ghép Chuyến (AI Routing)',
    aiSimulationDesc: 'Trải nghiệm thuật toán AI tự động quét lộ trình, tính toán khoảng cách và đề xuất ghép chuyến tối ưu nhất.',
    faqs: [
      { q: 'Ghép chuyến có làm tôi bị trễ giờ làm không?', a: 'AI chỉ thực hiện ghép chuyến khi điểm đón và trả khách của người đi chung nằm trên trục đường di chuyển chính của bạn. Thời gian di chuyển phát sinh tối đa chỉ từ 3 - 5 phút.' },
      { q: 'Tôi có thể biết trước thông tin người đi chung xe không?', a: 'Để bảo vệ quyền riêng tư, hệ thống chỉ hiển thị tên viết tắt và xếp hạng uy tín của người đi chung. Toàn bộ người dùng đều đã xác thực số điện thoại và căn cước công dân.' }
    ]
  },
  {
    id: 'upcoming-togo',
    name: 'Green To-Go',
    status: 'Dịch vụ thử nghiệm',
    launchDate: 'Quý II, 2026',
    tagline: 'Thuê Xe Tự Lái Linh Hoạt - Mở Khóa Chạm App, Lên Xe Vi Vu',
    heroImage: 'https://lh3.googleusercontent.com/d/19kipF76dGZuv6uoO1IRjRu9JjWlXkhnO',
    intro: 'Green To-Go mang đến giải pháp thuê xe điện tự lái theo giờ hoặc theo ngày siêu linh hoạt. Không cần thủ tục thế chấp rườm rà hay ký giấy tờ phức tạp, bạn chỉ cần tìm trạm xe gần nhất trên bản đồ, nhấn mở khóa bằng app Xanh SM và bắt đầu hành trình của mình.',
    features: [
      { title: 'Không Thế Chấp Tài Sản', desc: 'Xác thực tài khoản qua CCCD và Giấy phép lái xe trực tuyến, nhận xe ngay không cần đặt cọc tài sản lớn.' },
      { title: 'Hệ Thống Trạm Xe Phủ Khắp', desc: 'Đỗ và trả xe linh hoạt tại bất kỳ trạm sạc điện VinFast hay bãi đỗ liên kết nào trên toàn quốc.' },
      { title: 'Trải Nghiệm Công Nghệ Cao', desc: 'Mở khóa xe, kiểm tra lượng pin còn lại, bật điều hòa trước từ xa hoàn toàn qua ứng dụng di động.' }
    ],
    aiSimulationTitle: 'Mô phỏng Mở Khóa Xe Bằng App (Keyless NFC)',
    aiSimulationDesc: 'Trải nghiệm tính năng kết nối NFC bảo mật và mở khóa cửa xe điện thông minh chỉ với 1 lượt chạm trên màn hình điện thoại.',
    faqs: [
      { q: 'Chi phí thuê xe tự lái Green To-Go dự kiến là bao nhiêu?', a: 'Giá thuê dự kiến cực kỳ dễ tiếp cận: chỉ từ 80.000đ/giờ đối với dòng xe VF 5 Plus và từ 150.000đ/giờ đối với dòng xe VF 8 cao cấp.' },
      { q: 'Tôi có phải trả tiền sạc pin trong quá trình thuê xe không?', a: 'Không. Giá thuê xe tự lái đã bao gồm chi phí sạc pin tại tất cả các trạm sạc chính thức của VinFast trên toàn quốc.' }
    ]
  },
  {
    id: 'upcoming-campus',
    name: 'Green Campus',
    status: 'Dịch vụ thử nghiệm',
    launchDate: 'Quý III, 2026',
    tagline: 'Học Đường Xanh - Đưa Đón Học Sinh An Toàn, Phụ Huynh Nhàn Tênh',
    heroImage: 'https://lh3.googleusercontent.com/d/1HLC6XbSX0dgn0__-MFloSroeF_Z2WKPY',
    intro: 'Green Campus là dịch vụ xe buýt điện đưa đón học sinh chuyên biệt dành cho các trường học từ mầm non đến trung học phổ thông. Sử dụng dòng xe VinBus điện thông minh êm ái, yên tĩnh phối hợp cùng hệ thống quản lý định vị thông minh giúp phụ huynh luôn kiểm soát được hành trình của con.',
    features: [
      { title: 'Hành Trình An Toàn Tuyệt Đối', desc: 'Mỗi xe đều có giám sát viên học đường quản lý sĩ số, hỗ trợ các em lên xuống xe an toàn.' },
      { title: 'Quản Lý Thời Gian Thực', desc: 'Phụ huynh nhận cảnh báo tức thì khi con lên xe, khi xe đến trường và khi con đã vào lớp học.' },
      { title: '100% Xe Buýt Điện Hiện Đại', desc: 'Hệ thống VinBus giảm xóc cực êm, trang bị lọc không khí giúp các bé sảng khoái suốt chặng đường.' }
    ],
    faqs: [
      { q: 'Dịch vụ này áp dụng cho các trường học nào?', a: 'Dịch vụ Green Campus đang được liên kết triển khai đầu tiên tại hệ thống trường Vinschool và các trường liên cấp chất lượng cao tại Hà Nội và TP.HCM từ năm học 2026.' },
      { q: 'Mức phí tham khảo của gói đưa đón học sinh?', a: 'Mức phí dự kiến dao động từ 1.200.000đ - 1.800.000đ/tháng tùy theo cự ly đưa đón thực tế của gia đình.' }
    ]
  },
  {
    id: 'upcoming-weekend',
    name: 'Green Weekend',
    status: 'Dịch vụ thử nghiệm',
    launchDate: 'Quý IV, 2026',
    tagline: 'Tour Cuối Tuần Bằng Xe Điện - Khám Phá Ngoại Ô Trọn Gói Tiết Kiệm',
    heroImage: 'https://lh3.googleusercontent.com/d/18o_x1-n7b7pX2F9WYvYani-qUDnlXPw9',
    intro: 'Green Weekend đem tới các gói du lịch, dã ngoại trọn gói cuối tuần bằng xe điện đưa đón tận nhà. Kết nối gia đình bạn tới các điểm cắm trại sinh thái, khu nghỉ dưỡng xanh quanh ngoại ô thành phố, mang lại ngày nghỉ sảng khoái và đong đầy năng lượng.',
    features: [
      { title: 'Lịch Trình Thiết Kế Sẵn', desc: 'Các gợi ý lịch trình dã ngoại phong phú: cắm trại hồ Đồng Đò, trekking Ba Vì, tắm khoáng nóng Kim Bôi.' },
      { title: 'Trọn Gói Ăn Uống & Vé Vào', desc: 'Mức giá đã bao gồm toàn bộ xe đưa đón khứ hồi, vé vào cổng khu nghỉ dưỡng và suất ăn trưa BBQ sinh thái.' },
      { title: 'Tài Xế Đồng Hành Thân Thiện', desc: 'Tài xế kiêm hướng dẫn viên địa phương nhiệt tình hỗ trợ gia đình dựng lều, chụp ảnh kỷ niệm.' }
    ],
    faqs: [
      { q: 'Tôi có thể tự thiết kế lịch trình riêng cho gia đình được không?', a: 'Được chứ. Gói Green Weekend hỗ trợ thiết kế lịch trình cá nhân hóa theo số lượng thành viên và mong muốn trải nghiệm riêng của gia đình bạn.' },
      { q: 'Giá vé trẻ em được tính thế nào?', a: 'Trẻ em dưới 5 tuổi được miễn phí hoàn toàn. Trẻ từ 6 đến 11 tuổi được áp dụng mức giá ưu đãi bằng 70% giá người lớn.' }
    ]
  },
  {
    id: 'upcoming-weather',
    name: 'Green Dự báo thời tiết',
    status: 'Dịch vụ thử nghiệm',
    launchDate: 'Quý III, 2026',
    tagline: 'Dự Báo Thời Tiết Thông Minh - Chủ Động Trước Mọi Hành Trình',
    heroImage: 'https://lh3.googleusercontent.com/d/1LN0fTCIJy4idl7nqCLPMCPQg-W7WP6TG',
    intro: 'Tính năng dự báo thời tiết giúp người dùng chủ động hơn trước mỗi chuyến đi. Hệ thống Xanh SM sẽ là người bạn đồng hành tin cậy, giúp bạn cập nhật chính xác và tức thì các điều kiện khí tượng để chủ động hơn trước mỗi hành trình di chuyển.',
    features: [
      { title: 'Cập nhật đa điểm thời gian thực', desc: 'Cập nhật thời tiết tại vị trí hiện tại, điểm đón và điểm đến của chuyến đi.' },
      { title: 'Chỉ số khí tượng chi tiết', desc: 'Hiển thị chính xác nhiệt độ hiện tại, khả năng mưa và thời gian mưa dự kiến.' },
      { title: 'Cảnh báo thời tiết cực đoan', desc: 'Đưa ra cảnh báo nắng nóng gay gắt hoặc giông bão có thể ảnh hưởng lớn đến việc di chuyển.' },
      { title: 'Đánh giá điều kiện giao thông', desc: 'Cảnh báo các đoạn đường ngập úng, trơn trượt có thể xảy ra và gợi ý loại phương tiện phù hợp.' }
    ],
    aiSimulationTitle: 'Mô phỏng Gợi ý Đặt xe Theo Thời Tiết',
    aiSimulationDesc: 'Ví dụ thông báo thông minh: "Trời có thể mưa trong 20 phút tới. Bạn nên đặt Green SM Car để có chuyến đi thoải mái hơn."',
    faqs: [
      { q: 'Tính năng gợi ý phương tiện hoạt động như thế nào?', a: 'Khi hệ thống phát hiện khả năng mưa cao hoặc chỉ số tia cực tím ngoài trời vượt ngưỡng an toàn, AI sẽ đề xuất bạn đặt dịch vụ ô tô điện (Green SM Car/Luxury) để giữ sức khoẻ tốt nhất.' },
      { q: 'Dữ liệu thời tiết được lấy từ nguồn nào?', a: 'Xanh SM tích hợp các nguồn dữ liệu khí tượng toàn cầu thời gian thực kết hợp cùng định vị chính xác để đưa ra dự báo sát sườn nhất.' }
    ]
  },
  {
    id: 'upcoming-ai-scheduler',
    name: 'Green AI xếp lịch & thông báo',
    status: 'Dịch vụ thử nghiệm',
    launchDate: 'Quý III, 2026',
    tagline: 'Trợ Lý AI Xếp Lịch & Thông Báo Hành Trình',
    heroImage: 'https://lh3.googleusercontent.com/d/1BXlahCYO3ihSJSO5y2HCw55wf_h7fYEb',
    intro: 'Trợ lý AI của Xanh SM giúp người dùng sắp xếp lịch trình, lập kế hoạch di chuyển và nhận thông báo đúng thời điểm. Thay vì chỉ đặt xe khi cần, người dùng có thể nhập lịch học, lịch làm việc, cuộc họp, chuyến bay hoặc các địa điểm cần đến trong ngày để AI chủ động xây dựng kế hoạch phù hợp.',
    features: [
      { title: 'Sắp xếp thứ tự các địa điểm', desc: 'Phân tích và sắp xếp thứ tự các địa điểm cần ghé qua trong ngày một cách thông minh, tối ưu nhất.' },
      { title: 'Tính toán thời gian di chuyển', desc: 'Tính toán thời gian di chuyển dự kiến giữa các địa điểm dựa trên tình hình giao thông và thời tiết thực tế.' },
      { title: 'Đề xuất giờ xuất phát hợp lý', desc: 'Đưa ra gợi ý khung giờ khởi hành tối ưu nhằm đảm bảo bạn luôn đến nơi đúng giờ hẹn.' },
      { title: 'Phát hiện lịch trình chồng chéo', desc: 'Cảnh báo sớm cho người dùng khi có hai lịch trình di chuyển bị trùng lặp hoặc quá sát nhau.' },
      { title: 'Gợi ý loại xe phù hợp', desc: 'Đề xuất loại xe (Xanh Bike, Xanh Car, Xanh Luxury) phù hợp nhất cho từng chặng của hành trình.' },
      { title: 'Nhắc nhở đặt xe đúng giờ', desc: 'Tự động nhắc nhở đặt xe trước giờ xuất phát phù hợp với thói quen di chuyển hàng ngày.' },
      { title: 'Thông tin tài xế đón khách', desc: 'Gửi thông báo tức thì khi tài xế đang di chuyển đến điểm đón hoặc khi đã đỗ tại vị trí của bạn.' },
      { title: 'Cảnh báo thời tiết & giao thông', desc: 'Cảnh báo khẩn cấp khi cung đường di chuyển gặp mưa bão, kẹt xe đột ngột để bạn chủ động thay đổi kế hoạch.' },
      { title: 'Tự động điều chỉnh linh hoạt', desc: 'Tự động tính toán lại lộ trình di chuyển và đề xuất thay đổi giờ đi khi có sự cố giao thông ngoài ý muốn.' },
      { title: 'Nhắc nhở kiểm tra hành lý', desc: 'Gửi thông báo nhắc nhở kiểm tra và mang theo toàn bộ tư trang cá nhân trước khi bước xuống xe.' }
    ],
    aiSimulationTitle: 'Trợ Lý AI Xếp Lịch & Thông Báo Hành Trình',
    aiSimulationDesc: 'Mô phỏng trải nghiệm trợ lý AI lập kế hoạch di chuyển trong ngày và tự động gửi thông báo nhắc nhở thông minh cho bạn.',
    faqs: [
      { q: 'AI có thể đồng bộ với lịch cá nhân không?', a: 'Có, trợ lý AI hỗ trợ đồng bộ hóa trực tiếp với Google Calendar, Outlook và Apple Calendar để tự động chuyển tiếp cuộc hẹn thành kế hoạch di chuyển.' },
      { q: 'Làm thế nào để kích hoạt nhắc lịch đặt xe đi học/đi làm hàng ngày?', a: 'Bạn chỉ cần bật tính năng "Hành trình cố định" trong cài đặt cá nhân trên ứng dụng và điền các mốc giờ di chuyển mong muốn, AI sẽ tự động lo phần còn lại.' },
      { q: 'Tính năng nhắc nhở kiểm tra hành lý hoạt động ra sao?', a: 'Khi xe gần đến điểm trả khách, ứng dụng sẽ phát cảnh báo bằng giọng nói trên xe lẫn thông báo đẩy trên điện thoại để đảm bảo bạn mang đầy đủ đồ đạc cá nhân.' }
    ]
  }
];

export const developmentLogs = [
  { date: '15/05/2026', task: 'Hoàn tất kiểm thử thuật toán AI ghép tuyến Green Pooling trên mô phỏng 10.000 chuyến đi thực tế.', status: 'Hoàn thành' },
  { date: '01/06/2026', task: 'Ký kết hợp tác chiến lược phủ sóng 500 trạm sạc Green To-Go tự lái tại các khu đô thị lớn.', status: 'Hoàn thành' },
  { date: '20/06/2026', task: 'Chạy thử nghiệm nội bộ app mở khóa xe tự lái qua kết nối NFC một chạm bảo mật.', status: 'Đang thử nghiệm' },
  { date: '05/07/2026', task: 'Lập trình tính năng nhận diện khuôn mặt tài xế đón bé học đường Green Campus.', status: 'Đang phát triển' },
  { date: 'Tương lai', task: 'Tích hợp Trợ lý ảo AI đàm thoại giọng nói tự nhiên đặt tour tự động Green Weekend.', status: 'Lên kế hoạch' }
];

export const rentStations = [
  { name: 'Trạm Sạc Vincom Mega Mall Thảo Điền', address: '161 Xa lộ Hà Nội, Thảo Điền, Quận 2, TP.HCM', slots: '12 xe trống', coords: { x: 45, y: 55 } },
  { name: 'Trạm Sạc Landmark 81', address: '720A Điện Biên Phủ, Phường 22, Bình Thạnh, TP.HCM', slots: '8 xe trống', coords: { x: 50, y: 65 } },
  { name: 'Trạm Sạc Vincom Đồng Khởi', address: '72 Lê Thánh Tôn, Bến Nghé, Quận 1, TP.HCM', slots: '5 xe trống', coords: { x: 38, y: 72 } },
  { name: 'Trạm Sạc Sala Thủ Thiêm', address: '10 Mai Chí Thọ, Thủ Thiêm, Quận 2, TP.HCM', slots: '15 xe trống', coords: { x: 55, y: 60 } },
  { name: 'Trạm Sạc Vinhomes Grand Park', address: 'Nguyễn Xiển, Long Thạnh Mỹ, Quận 9, TP.HCM', slots: '20 xe trống', coords: { x: 80, y: 30 } }
];
