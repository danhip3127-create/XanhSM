import { ServiceDetail } from '../types';

export const servicesData: ServiceDetail[] = [
  {
    id: 'services-taxi',
    name: 'Green SM Taxi',
    tagline: 'Taxi Điện Chuẩn 5 Sao - Êm Ái, Không Mùi, Bảo Vệ Môi Trường',
    heroImage: 'https://lh3.googleusercontent.com/d/1Vxc5i3aOOMyeqUw11K77lKHliRP8F3qQ',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    intro: 'Green SM Taxi là dịch vụ taxi thuần điện đầu tiên tại Việt Nam, sử dụng 100% xe điện thông minh VinFast VF e34, VF 5 Plus. Chúng tôi mang đến trải nghiệm di chuyển êm ái, không mùi xăng dầu, không tiếng ồn động cơ và hoàn toàn không phát thải khí nhà kính ra môi trường.',
    highlights: [
      '100% xe điện thông minh VinFast VF e34, VF 5 Plus đời mới',
      'Đội ngũ tài xế được đào tạo chuẩn mực, thái độ ân cần chuyên nghiệp',
      'Hỗ trợ đặt xe nhanh chóng qua ứng dụng, tổng đài hoặc vẫy trực tiếp',
      'Giá cước minh bạch, không phụ thu vô lý, thanh toán không tiền mặt tiện lợi'
    ],
    features: [
      { title: 'Không Mùi Xăng Dầu', desc: 'Sử dụng xe thuần điện giúp khoang cabin luôn thơm tho, sạch sẽ, giảm say xe tối đa.', icon: 'Wind' },
      { title: 'Di Chuyển Êm Ái', desc: 'Động cơ điện vận hành cực kỳ tĩnh lặng, giúp bạn thư giãn hoặc tập trung làm việc.', icon: 'VolumeX' },
      { title: 'Trợ Lý Ảo Thông Minh', desc: 'Hệ thống điều khiển bằng giọng nói tiếng Việt trên xe đáp ứng mọi nhu cầu giải trí.', icon: 'Mic' },
      { title: 'An Toàn Tuyệt Đối', desc: 'Xe được trang bị hệ thống an toàn đạt chuẩn ASEAN NCAP 5 sao.', icon: 'ShieldCheck' }
    ],
    process: [
      { step: 1, title: 'Tải và Đăng ký Ứng dụng', desc: 'Tải ứng dụng Xanh SM trên App Store hoặc Google Play và kích hoạt tài khoản bằng số điện thoại.' },
      { step: 2, title: 'Nhập Điểm Đi và Điểm Đến', desc: 'Chọn dịch vụ Green SM Taxi, nhập lộ trình để biết trước giá cước chính xác.' },
      { step: 3, title: 'Tài xế Đón và Di chuyển', desc: 'Tài xế sẽ liên hệ đón bạn trong vài phút. Lên xe và tận hưởng chuyến đi 5 sao.' },
      { step: 4, title: 'Thanh toán và Đánh giá', desc: 'Thanh toán tự động qua thẻ, ví điện tử hoặc tiền mặt, sau đó đánh giá chất lượng phục vụ.' }
    ],
    areas: ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Nha Trang', 'Phú Quốc', 'Cần Thơ', 'Bình Dương'],
    pricing: [
      { title: 'Giá mở cửa (0.5 km đầu)', price: '10.000đ', unit: 'chuyến', details: ['Áp dụng cho dòng xe VF 5 Plus', 'Giá cố định bất kể thời điểm'] },
      { title: 'Cước phí tiếp theo (đến km 25)', price: '15.000đ', unit: 'km', details: ['Phù hợp di chuyển nội đô ngắn và trung bình', 'Hệ thống tự động tính lộ trình tối ưu'] },
      { title: 'Cước phí từ km 26 trở đi', price: '12.500đ', unit: 'km', details: ['Ưu đãi giảm giá sâu cho lộ trình dài', 'Hỗ trợ khứ hồi tiết kiệm đến 40%'] }
    ],
    faqs: [
      { q: 'Tôi có thể đặt xe Xanh SM Taxi mà không dùng app được không?', a: 'Có, bạn hoàn toàn có thể vẫy xe trực tiếp trên đường (xe có đèn LED xanh lá), gọi tổng đài toàn quốc 1900 2088 hoặc đón xe tại các điểm đỗ cố định ở trung tâm thương mại, sân bay.' },
      { q: 'Đặt xe điện có đắt hơn taxi truyền thống không?', a: 'Hoàn toàn không. Giá cước của Xanh SM cực kỳ cạnh tranh và luôn ổn định, không tăng giá đột biến khi trời mưa hay giờ cao điểm như các hãng công nghệ khác.' }
    ],
    reviews: [
      { name: 'Nguyễn Văn Nam', rating: 5, comment: 'Xe cực kỳ sạch sẽ, không hề có mùi làm tôi say xe như các loại taxi cũ. Tài xế nói chuyện lịch sự, lái xe rất đằm.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' },
      { name: 'Trần Thị Thuỷ', rating: 5, comment: 'Cực kỳ thích tính năng trợ lý ảo trên xe, bé nhà tôi đi cùng có thể yêu cầu mở nhạc thiếu nhi vui nhộn.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80' }
    ]
  },
  {
    id: 'services-luxury',
    name: 'Green SM Luxury',
    tagline: 'Chuyến Đi Sang Trọng - Trải Nghiệm Thượng Lưu Cùng VinFast VF 8, VF 9',
    heroImage: 'https://lh3.googleusercontent.com/d/1NR606uf548viHNQOyxteFQaWwzbhEyn1',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    intro: 'Green SM Luxury nâng tầm trải nghiệm di chuyển của bạn lên chuẩn mực thượng lưu. Với đội ngũ tài xế được tuyển chọn gắt gao, thông thạo ngoại ngữ cùng dàn xe SUV điện cao cấp VinFast VF 8 và VF 9, chúng tôi cam kết mang lại sự riêng tư, sang trọng và đẳng cấp tối thượng.',
    highlights: [
      'Dòng xe điện cao cấp VinFast VF 8, VF 9 rộng rãi, ghế da sang trọng',
      'Tài xế chuẩn mực "Đại sứ xanh": lịch lãm, giao tiếp tiếng Anh tốt, phục vụ nước uống',
      'Đặc quyền cá nhân hóa cao: điều chỉnh nhiệt độ, mùi hương, nhạc nền theo yêu cầu',
      'Rất phù hợp đưa đón đối tác, doanh nhân, sự kiện trọng đại hoặc lễ cưới'
    ],
    features: [
      { title: 'Đẳng Cấp Thượng Lưu', desc: 'Không gian nội thất bọc da cao cấp, hệ thống ghế massage (áp dụng tùy xe) mang lại sự thư giãn tuyệt đối.', icon: 'Crown' },
      { title: 'Tài Xế "Đại Sứ Xanh"', desc: 'Đội ngũ lái xe được đào tạo khắt khe về nghi thức dịch vụ ngoại giao và kỹ năng lái xe an toàn cao cấp.', icon: 'UserCheck' },
      { title: 'Đầy Đủ Tiện Nghi', desc: 'Nước uống tinh khiết, khăn lạnh, cổng sạc điện thoại siêu tốc và wifi tốc độ cao miễn phí trên xe.', icon: 'Sparkles' },
      { title: 'Tuyệt Đối Riêng Tư', desc: 'Khoang xe cách âm đỉnh cao, lịch trình bảo mật mang lại sự an tâm tuyệt đối cho khách VIP.', icon: 'Lock' }
    ],
    process: [
      { step: 1, title: 'Chọn Xanh Luxury Trên App', desc: 'Mở ứng dụng Xanh SM, gạt chọn biểu tượng Luxury để yêu cầu xe điện hạng sang.' },
      { step: 2, title: 'Lựa Chọn Tiện Ích Cá Nhân', desc: 'Ghi chú các yêu cầu đặc biệt như tài xế giao tiếp tiếng Anh, chuẩn bị hoa, nước uống bổ sung.' },
      { step: 3, title: 'Đón Khách Sang Trọng', desc: 'Tài xế mặc trang phục vest lịch lãm đón khách, chủ động mở cửa xe và sắp xếp hành lý chu đáo.' },
      { step: 4, title: 'Hành Trình Êm Ái', desc: 'Tận hưởng chuyến đi êm dịu, sảng khoái với các dịch vụ giải trí đa phương tiện chất lượng cao.' }
    ],
    areas: ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng'],
    pricing: [
      { title: 'Cước phí mở cửa (1.0 km đầu)', price: '21.000đ', unit: 'chuyến', details: ['Áp dụng cho dòng xe VinFast VF 8', 'Bao gồm bảo hiểm hành khách cao cấp'] },
      { title: 'Cước phí tiếp theo (đến km 25)', price: '19.500đ', unit: 'km', details: ['Dành cho các cuộc hẹn kinh doanh quan trọng', 'Đảm bảo thời gian đón chính xác từng giây'] },
      { title: 'Cước phí từ km 26 trở đi', price: '16.500đ', unit: 'km', details: ['Mức giá tiết kiệm khi đi liên tỉnh', 'Thích hợp cho các chuyến công tác xa'] }
    ],
    faqs: [
      { q: 'Tôi muốn đặt xe Xanh Luxury phục vụ đám cưới có được không?', a: 'Hoàn toàn được. Chúng tôi cung cấp gói thuê xe Luxury theo giờ hoặc theo ngày chuyên biệt phục vụ lễ hỏi, đám cưới với hoa trang trí sang trọng và tài xế riêng.' },
      { q: 'Tài xế Luxury có giao tiếp được tiếng Anh không?', a: 'Có, 100% tài xế phân khúc Green SM Luxury đều có khả năng giao tiếp tiếng Anh cơ bản đến lưu loát để đón tiễn khách nước ngoài chuyên nghiệp.' }
    ],
    reviews: [
      { name: 'Lê Minh Trí (CEO TechCorp)', rating: 5, comment: 'Dịch vụ hoàn hảo. Tôi thường xuyên đặt Xanh Luxury để đón đối tác nước ngoài từ sân bay về văn phòng. Họ đánh giá rất cao sự lịch sự của tài xế và chiếc xe VF 9 siêu rộng.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80' },
      { name: 'Phạm Minh Anh', rating: 5, comment: 'Chuyến đi tuyệt vời! Cảm giác như ngồi trên xe gia đình hạng sang. Ghế ngồi cực kỳ êm, thơm mùi nước hoa nhẹ nhàng, tài xế cư xử rất nhã nhặn.', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80' }
    ]
  },
  {
    id: 'services-bike',
    name: 'Green SM Bike',
    tagline: 'Xe Ôm Công Nghệ Điện - Di Chuyển Nhanh Chóng, Thân Thiện Với Đô Thị',
    heroImage: 'https://lh3.googleusercontent.com/d/180wm4F31-fs4fCYMG4151l84QTaNWXJQ',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    intro: 'Green SM Bike là dịch vụ di chuyển bằng xe máy điện thông minh VinFast Feliz S, Evo200. Giúp bạn len lỏi nhanh chóng qua những con phố đông đúc của Việt Nam một cách êm ái, an toàn, đồng thời góp phần giữ gìn bầu không khí trong lành của đô thị.',
    highlights: [
      'Sử dụng xe máy điện VinFast thông minh Feliz S, Evo200 vận hành êm ái',
      'Nón bảo hiểm chất lượng cao 3/4 ôm đầu, luôn được khử khuẩn sạch sẽ',
      'Đội ngũ tài xế thân thiện, mang áo khoác xanh ngọc đặc trưng rất dễ nhận diện',
      'Chi phí siêu tiết kiệm, phù hợp cho học sinh, sinh viên và nhân viên văn phòng'
    ],
    features: [
      { title: 'Nón Bảo Hiểm Khử Trùng', desc: 'Nón bảo hiểm của khách luôn được xịt khử trùng định kỳ, đảm bảo vệ sinh da đầu tối đa.', icon: 'Smile' },
      { title: 'Vận Hành Êm Ái', desc: 'Không tiếng ồn pô xe, không xả khói bụi khét lẹt khi dừng đèn đỏ.', icon: 'Leaf' },
      { title: 'Mục Tiêu Xanh', desc: 'Mỗi chuyến đi 5km của bạn cùng Xanh Bike giảm thiểu lượng CO2 tương đương 1 cây xanh hấp thụ trong 3 ngày.', icon: 'TreePine' },
      { title: 'Tài Xế Thân Thiện', desc: 'Bác tài sẵn sàng hỗ trợ che ô khi trời mưa nhẹ, thái độ vui vẻ mến khách.', icon: 'Heart' }
    ],
    process: [
      { step: 1, title: 'Chọn Xanh Bike Trên App', desc: 'Mở app, chọn tab Bike, nhập địa điểm để nhận ngay giá cước cực hời.' },
      { step: 2, title: 'Nhận Diện Tài Xế', desc: 'Tài xế trong trang phục xanh lục bảo nổi bật sẽ đến đón bạn trong vòng 2-3 phút.' },
      { step: 3, title: 'Đội Nón Và Khởi Hành', desc: 'Đội nón bảo hiểm sạch sẽ đã được chuẩn bị sẵn và đồng hành êm ái cùng bác tài.' },
      { step: 4, title: 'Thanh Toán Siêu Tốc', desc: 'Xác nhận hoàn thành chuyến đi và thanh toán nhanh qua ví điện tử liên kết.' }
    ],
    areas: ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Bình Dương', 'Đồng Nai', 'Cần Thơ', 'Nha Trang'],
    pricing: [
      { title: 'Cước phí mở cửa (2 km đầu)', price: '12.000đ', unit: 'chuyến', details: ['Giá cạnh tranh nhất phân khúc xe máy công nghệ', 'Bao gồm nón bảo hiểm chuẩn chất lượng'] },
      { title: 'Cước phí tiếp theo', price: '4.500đ', unit: 'km', details: ['Cực kỳ tiết kiệm khi đi làm, đi học hàng ngày', 'Có nhiều mã giảm giá cho khung giờ vàng'] }
    ],
    faqs: [
      { q: 'Khi trời mưa tôi đặt Xanh Bike có được cung cấp áo mưa không?', a: 'Chắc chắn có. Tài xế Xanh Bike luôn trang bị sẵn áo mưa cánh dơi hoặc áo mưa bộ cao cấp màu xanh lá để bảo vệ bạn tối đa khỏi mưa ướt.' },
      { q: 'Xe Feliz S đi có an toàn không?', a: 'Xe máy điện VinFast Feliz S được thiết kế tối ưu cho thể trạng người Việt, phanh đĩa an toàn, gia tốc êm ái không giật cục nên cực kỳ an toàn.' }
    ],
    reviews: [
      { name: 'Nguyễn Thảo Vy', rating: 5, comment: 'Rất ưng dịch vụ Xanh Bike! Mấy anh tài xế lịch sự dã mạn, luôn hỏi mình đi đường này có được không, nón bảo hiểm lại siêu thơm tho.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80' },
      { name: 'Lê Hoàng Hải', rating: 5, comment: 'Lướt phố êm ru, đi xe điện này không lo bị bỏng bô xe máy truyền thống. Giá cước lại rẻ, tôi đi làm mỗi ngày chỉ mất tầm 20 ngàn.', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80' }
    ]
  },
  {
    id: 'services-express',
    name: 'Green Express',
    tagline: 'Giao Hàng Siêu Tốc - An Toàn, Tiết Kiệm, Không Khói Bụi',
    heroImage: 'https://lh3.googleusercontent.com/d/1LYSwXxet-iOct7FlXOXKTBGTUfX40jfo',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    intro: 'Green Express mang tới giải pháp giao nhận tài liệu, hàng hóa siêu tốc bằng xe điện 2 bánh và 4 bánh. Chúng tôi tối ưu hóa lộ trình bằng thuật toán AI giúp đơn hàng đi nhanh nhất, bảo quản an toàn tuyệt đối và đặc biệt là không tạo ra khói bụi gây ô nhiễm môi trường.',
    highlights: [
      'Giao nhận siêu tốc trong vòng 30 - 60 phút nội đô',
      'Đội ngũ shipper chuyên nghiệp, đồng phục lịch sự, trung thực',
      'Hỗ trợ giao hàng cồng kềnh bằng ô tô điện Green Express Van',
      'Hệ thống theo dõi lộ trình đơn hàng thời gian thực (Real-time Tracking) cực chuẩn'
    ],
    features: [
      { title: 'Giao Hàng Siêu Tốc', desc: 'Nhận hàng sau 10 phút đặt, giao ngay lập tức đến tay người nhận không qua lưu kho.', icon: 'Zap' },
      { title: 'Bảo Đảm An Toàn', desc: 'Hàng hóa được đặt trong thùng hàng chuyên dụng chống nước, chống va đập hiệu quả.', icon: 'Box' },
      { title: 'Đa Dạng Phương Tiện', desc: 'Linh hoạt lựa chọn giao bằng xe máy điện Feliz S hoặc xe bán tải ô tô điện đa dụng.', icon: 'Truck' },
      { title: 'Theo Dõi Lộ Trình', desc: 'Bản đồ số định vị chính xác vị trí shipper giúp bạn hoàn toàn chủ động nhận hàng.', icon: 'MapPin' }
    ],
    process: [
      { step: 1, title: 'Tạo Đơn Trên App', desc: 'Mở app, chọn mục Giao Hàng, điền thông tin người gửi, người nhận và số điện thoại liên hệ.' },
      { step: 2, title: 'Giao Hàng Cho Shipper', desc: 'Shipper Xanh SM sẽ đến tận nhà nhận gói hàng, dán mã niêm phong bảo mật.' },
      { step: 3, title: 'Giao Nhận Siêu Tốc', desc: 'Shipper di chuyển theo lộ trình ngắn nhất được định vị bằng AI để đưa hàng đến tay người nhận.' },
      { step: 4, title: 'Xác Nhận Kèm Hình Ảnh', desc: 'Người nhận ký nhận, shipper chụp ảnh xác minh hoàn thành đơn hàng và gửi báo cáo về app.' }
    ],
    areas: ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Nha Trang'],
    pricing: [
      { title: 'Giao hàng bằng xe máy (dưới 2km)', price: '15.000đ', unit: 'đơn', details: ['Áp dụng cho gói tài liệu, đồ ăn nhẹ dưới 5kg', 'Giao ngay không ghép đơn'] },
      { title: 'Mỗi km tiếp theo', price: '5.000đ', unit: 'km', details: ['Giá cước siêu hạt dẻ cho các shop bán hàng online', 'Giảm thêm khi đặt giao hàng loạt'] },
      { title: 'Giao hàng bằng ô tô điện (Van/Tải)', price: '80.000đ', unit: 'đơn', details: ['Dành cho hàng hóa cồng kềnh dưới 500kg', 'Hỗ trợ bốc xếp cơ bản tận tình'] }
    ],
    faqs: [
      { q: 'Hãng có hỗ trợ ứng tiền thu hộ (COD) không?', a: 'Có. Green Express hỗ trợ dịch vụ thu hộ COD lên tới 2.000.000đ với mức phí cực thấp, đối soát chuyển khoản nhanh chóng trong ngày.' },
      { q: 'Hàng hóa bị thất lạc hoặc hỏng hóc có được đền bù không?', a: 'Chúng tôi cam kết đền bù 100% giá trị khai báo của hàng hóa (lên đến 10.000.000đ) nếu lỗi thuộc về tài xế vận chuyển của Green Express.' }
    ],
    reviews: [
      { name: 'Nguyễn Bích Phương (Chủ shop quần áo)', rating: 5, comment: 'Từ ngày chuyển sang giao hàng bằng Green Express, khách hàng khen shipper lịch sự hẳn, đồ nhận được thơm tho sạch sẽ không ám mùi khói xe máy.', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80' },
      { name: 'Hoàng Anh Tuấn', rating: 5, comment: 'Gửi giấy tờ gấp từ Quận 1 sang Quận 7 mà chỉ mất có 25 phút. Shipper lịch sự, gọi điện xác nhận rõ ràng, rất tin tưởng.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' }
    ]
  },
  {
    id: 'services-airport',
    name: 'Green Airport',
    tagline: 'Đón Tiễn Sân Bay Trọn Gói - Đúng Giờ, Không Lo Trễ Chuyến',
    heroImage: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    intro: 'Green Airport cung cấp giải pháp di chuyển đón tiễn tại các sân bay lớn như Nội Bài, Tân Sơn Nhất, Đà Nẵng với mức giá trọn gói cực kỳ ưu đãi. Chúng tôi theo dõi sát sao lịch trình bay của bạn để điều phối xe chính xác, đảm bảo không bao giờ trễ giờ.',
    highlights: [
      'Giá trọn gói cố định đã bao gồm vé cầu đường, không phụ thu phát sinh',
      'Theo dõi số hiệu chuyến bay để tự động lùi giờ đón nếu máy bay bị delay',
      'Khoang hành lý rộng rãi của VF e34, VF 8 chứa được nhiều vali lớn',
      'Đặt trước dễ dàng lên đến 30 ngày, cam kết có xe đón 100%'
    ],
    features: [
      { title: 'Tự Động Theo Dõi Delay', desc: 'Hệ thống liên kết dữ liệu bay thời gian thực, tài xế chủ động điều chỉnh giờ đón nếu chuyến bay bị trễ.', icon: 'Clock' },
      { title: 'Giá Trọn Gói Tiết Kiệm', desc: 'Không phát sinh thêm bất cứ chi phí ẩn nào, cam kết hiển thị giá cuối cùng trước khi đặt.', icon: 'DollarSign' },
      { title: 'Hỗ Trợ Hành Lý', desc: 'Tài xế chu đáo giúp bốc xếp vali nặng lên xe và hạ xuống sảnh sân bay một cách cẩn thận.', icon: 'Briefcase' },
      { title: 'Hủy Chuyến Miễn Phí', desc: 'Hỗ trợ hủy lịch trình miễn phí trước giờ bay 2 tiếng nếu kế hoạch của bạn thay đổi.', icon: 'XCircle' }
    ],
    process: [
      { step: 1, title: 'Nhập Số Hiệu Chuyến Bay', desc: 'Khi đặt xe Airport trên ứng dụng, vui lòng điền mã chuyến bay (ví dụ VN213) để chúng tôi theo dõi.' },
      { step: 2, title: 'Nhận Thông Tin Tài Xế', desc: 'Trước giờ hạ cánh/khởi hành 1 tiếng, hệ thống sẽ gửi thông tin tài xế và biển số xe cụ thể.' },
      { step: 3, title: 'Đón Tại Sảnh Sân Bay', desc: 'Tài xế đợi sẵn tại điểm hẹn của ga đến hoặc ga đi, hỗ trợ xếp hành lý chu đáo.' },
      { step: 4, title: 'Di Chuyển Thư Giãn', desc: 'Nghỉ ngơi êm ái trong cabin mát mẻ sau chuyến bay dài mệt mỏi.' }
    ],
    areas: ['Sân bay Nội Bài (Hà Nội)', 'Sân bay Tân Sơn Nhất (TP.HCM)', 'Sân bay Đà Nẵng', 'Sân bay Cam Ranh (Nha Trang)', 'Sân bay Phú Quốc'],
    pricing: [
      { title: 'Hà Nội - Nội Bài (Trọn gói dưới 30km)', price: '250.000đ', unit: 'chuyến', details: ['Áp dụng xe VF 5/e34', 'Đã bao gồm phí BOT cầu đường'] },
      { title: 'Trung tâm TP.HCM - Tân Sơn Nhất', price: '120.000đ', unit: 'chuyến', details: ['Mức giá tiết kiệm di chuyển nhanh chóng', 'Hỗ trợ các khung giờ sáng sớm, đêm muộn'] },
      { title: 'Đà Nẵng - Sân bay Đà Nẵng', price: '80.000đ', unit: 'chuyến', details: ['Đón tiễn siêu tốc, tận tình chu đáo'] }
    ],
    faqs: [
      { q: 'Nếu máy bay của tôi bị hoãn chuyến (delay) 2 tiếng thì tài xế có đợi không?', a: 'Hoàn toàn có. Hệ thống tự động theo dõi số hiệu chuyến bay của bạn. Tài xế sẽ chỉ đến sân bay khi máy bay chuẩn bị hạ cánh thực tế, bạn không lo phát sinh phí chờ.' },
      { q: 'Tôi có thể đặt xe đón lúc 2 giờ sáng không?', a: 'Được. Dịch vụ Green Airport hoạt động 24/7. Bạn chỉ cần đặt trước trên ứng dụng ít nhất 4 tiếng để đảm bảo có xe phục vụ chu đáo.' }
    ],
    reviews: [
      { name: 'Nguyễn Hồng Đào', rating: 5, comment: 'Tôi cực kỳ an tâm khi dùng dịch vụ đón sân bay của Xanh SM. Đi công tác về trễ lúc nửa đêm mà tài xế vẫn đón đúng giờ, thái độ rất ân cần giúp xách vali.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80' },
      { name: 'Trần Vũ Hoàng', rating: 5, comment: 'Chuyến bay từ Hà Nội bị chậm 1 tiếng nhưng bác tài vẫn vui vẻ nhắn tin bảo anh cứ thong thả lấy hành lý em đang đợi ngoài sảnh. Rất tuyệt vời!', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80' }
    ]
  },
  {
    id: 'services-corporate',
    name: 'Green Corporate',
    tagline: 'Giải Pháp Di Chuyển Doanh Nghiệp - Tối Ưu Chi Phí, Nâng Tầm Vị Thế Xanh',
    heroImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    intro: 'Green Corporate mang tới giải pháp quản lý di chuyển toàn diện dành riêng cho các doanh nghiệp, tổ chức. Chúng tôi giúp doanh nghiệp cắt giảm đến 35% chi phí vận hành xe công, quản lý hóa đơn VAT tự động trên một trang quản trị tập trung, đồng thời kiến tạo hình ảnh thương hiệu phát triển bền vững.',
    highlights: [
      'Cung cấp hạn mức di chuyển linh hoạt cho cán bộ nhân viên hàng tháng',
      'Hệ thống quản trị thông minh Portal hỗ trợ xuất hóa đơn, báo cáo chi tiết theo thời gian thực',
      'Nâng cao điểm số ESG (Môi trường - Xã hội - Quản trị) của doanh nghiệp nhờ chứng nhận giảm phát thải',
      'Hỗ trợ chiết khấu thương mại hấp dẫn khi ký hợp đồng dài hạn'
    ],
    features: [
      { title: 'Quản Lý Tập Trung', desc: 'Portal quản trị trực tuyến giúp kiểm soát mọi lộ trình đi lại của nhân viên một cách minh bạch.', icon: 'Layout' },
      { title: 'Tối Ưu Thuế VAT', desc: 'Xuất hóa đơn điện tử tự động gộp theo tháng, loại bỏ hoàn toàn việc thu thập cuống vé giấy phức tạp.', icon: 'Receipt' },
      { title: 'Chứng Nhận Phát Thải', desc: 'Cung cấp báo cáo chính xác số lượng CO2 đã cắt giảm để doanh nghiệp hoàn thiện hồ sơ phát triển bền vững.', icon: 'Award' },
      { title: 'Hạn Mức Linh Hoạt', desc: 'Phân quyền hạn mức chi tiêu cho từng phòng ban, cá nhân trực tiếp từ hệ thống tổng.', icon: 'Sliders' }
    ],
    process: [
      { step: 1, title: 'Đăng Ký Tư Vấn', desc: 'Doanh nghiệp gửi thông tin đăng ký thông qua website hoặc tổng đài khách hàng doanh nghiệp.' },
      { step: 2, title: 'Ký Kết Hợp Đồng', desc: 'Chuyên viên Xanh SM tư vấn gói cước phù hợp, ký hợp đồng và cấp tài khoản Portal quản trị.' },
      { step: 3, title: 'Phân Quyền Nhân Viên', desc: 'Admin của doanh nghiệp thêm số điện thoại nhân viên vào hệ thống và đặt hạn mức sử dụng hàng tháng.' },
      { step: 4, title: 'Di Chuyển Không Tiền Mặt', desc: 'Nhân viên đặt xe Xanh SM trên ứng dụng cá nhân, chọn phương thức thanh toán là tài khoản Doanh nghiệp.' }
    ],
    areas: ['Toàn quốc (mọi tỉnh thành có sự diện diện của Xanh SM)'],
    pricing: [
      { title: 'Gói Tiêu Chuẩn (SME)', price: 'Liên hệ', unit: 'tháng', details: ['Phù hợp doanh nghiệp dưới 50 nhân viên', 'Chiết khấu cước di chuyển lên tới 10%', 'Sử dụng hệ thống Portal quản lý cơ bản'] },
      { title: 'Gói Nâng Cao (Enterprise)', price: 'Liên hệ', unit: 'tháng', details: ['Dành cho tập đoàn lớn, nhu cầu đi lại cao', 'Ưu tiên điều xe giờ cao điểm', 'Chiết khấu thương mại đặc biệt lên tới 20%', 'Báo cáo ESG chuyên sâu hàng tháng'] }
    ],
    faqs: [
      { q: 'Doanh nghiệp có cần đặt cọc trước tiền khi ký hợp đồng không?', a: 'Tùy thuộc vào gói dịch vụ lựa chọn. Với gói trả sau, chúng tôi sẽ đánh giá tín nhiệm doanh nghiệp để cấp hạn mức chi tiêu mà không cần ký quỹ đặt cọc.' },
      { q: 'Nhân viên có thể dùng tài khoản doanh nghiệp đi việc cá nhân không?', a: 'Không thể, trừ khi được Admin cho phép. Hệ thống Portal cho phép thiết lập khung giờ được phép di chuyển hợp lệ (ví dụ 8:00 - 18:00 từ Thứ 2 đến Thứ 6) để tránh thất thoát.' }
    ],
    reviews: [
      { name: 'Lê Hoài Nam (HR Director Vingroup)', rating: 5, comment: 'Từ khi chuyển đổi sang Green Corporate, bộ phận hành chính của chúng tôi nhàn hơn hẳn vì không còn phải đối soát hàng nghìn hóa đơn giấy mỗi tháng. Nhân viên đi xe điện rất thích vì xe sạch và sang.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' }
    ]
  },
  {
    id: 'services-family',
    name: 'Green Family',
    tagline: 'Gói Di Chuyển Gia Đình - An Tâm Cho Con Đi Học, Đưa Đón Người Thân Chu Đáo',
    heroImage: 'https://lh3.googleusercontent.com/d/1HLC6XbSX0dgn0__-MFloSroeF_Z2WKPY',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    intro: 'Green Family đem tới giải pháp di chuyển kết nối yêu thương cho gia đình bạn. Từ việc thiết lập hành trình đưa đón con đi học hàng ngày cố định, đưa đón cha mẹ lớn tuổi đi khám bệnh định kỳ cho tới các chuyến dã ngoại cuối tuần của cả gia đình, chúng tôi cam kết an toàn, tin cậy và chăm sóc tận tâm nhất.',
    highlights: [
      'Cố định một tài xế quen thuộc, lịch lãm, đáng tin cậy suốt hành trình dài',
      'Camera hành trình trực tiếp giúp cha mẹ theo dõi hành trình của con trên xe',
      'Trang bị sẵn ghế an toàn cho trẻ em (Baby Seat) miễn phí khi yêu cầu',
      'Gói thanh toán gia đình chung tiện lợi, tiết kiệm đến 25% so với đặt lẻ'
    ],
    features: [
      { title: 'Giám Sát Trực Tiếp', desc: 'Cha mẹ có thể xem vị trí xe thời gian thực và nhận thông báo ngay khi con đến trường an toàn.', icon: 'Eye' },
      { title: 'Tài Xế Thân Quen', desc: 'Gia đình được quyền chọn và duy trì một tài xế cố định thân quen chuyên nghiệp đón đưa hàng ngày.', icon: 'UserHeart' },
      { title: 'Trang Bị Trẻ Em', desc: 'Hỗ trợ ghế ngồi chuyên dụng cho trẻ nhỏ đạt tiêu chuẩn an toàn châu Âu.', icon: 'Baby' },
      { title: 'Thanh Toán Gia Đình', desc: 'Một tài khoản thanh toán duy nhất cho cả gia đình, dễ dàng quản lý chi tiêu đi lại của các thành viên.', icon: 'Wallet' }
    ],
    process: [
      { step: 1, title: 'Đăng Ký Thành Viên Gia Đình', desc: 'Trên app Xanh SM, chọn mục Green Family và tạo nhóm gia đình với số điện thoại của người thân.' },
      { step: 2, title: 'Lên Lịch Trình Cố Định', desc: 'Nhập thời gian và địa điểm đón đưa cố định hàng tuần (ví dụ đưa con đi học lúc 7:00 từ Thứ 2 - Thứ 6).' },
      { step: 3, title: 'Xác Nhận Tài Xế Cố Định', desc: 'Hệ thống ghép nối tài xế chuyên trách cố định cho hành trình của gia đình bạn.' },
      { step: 4, title: 'An Tâm Theo Dõi', desc: 'Nhận thông báo cập nhật liên tục về hành trình của người thân ngay trên màn hình điện thoại.' }
    ],
    areas: ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng'],
    pricing: [
      { title: 'Gói Đưa Đón Bé Đi Học (Tháng)', price: '2.400.000đ', unit: 'tháng', details: ['Đưa đón 2 chiều từ Thứ 2 - Thứ 6', 'Quãng đường tối đa 10km/ngày', 'Tài xế cố định quen thuộc', 'Hệ thống camera giám sát thông minh'] },
      { title: 'Gói Chăm Sóc Người Thân (Tháng)', price: '1.200.000đ', unit: 'tháng', details: ['Hỗ trợ 8 chuyến đi khứ hồi tự chọn trong tháng', 'Ưu tiên đưa đón y tế, đi chợ, thăm hỏi', 'Tài xế hỗ trợ dìu đỡ người lớn tuổi tận tình'] }
    ],
    faqs: [
      { q: 'Tài xế đón bé đi học có vào tận cổng trường giao cho giáo viên không?', a: 'Có. Theo quy trình chuẩn của Green Family, tài xế có trách nhiệm dắt bé xuống xe, đưa bé vào tận cổng trường và bàn giao cho giáo viên chủ nhiệm hoặc bảo vệ trường mới được hoàn thành chuyến.' },
      { q: 'Nếu hôm đó bé nghỉ học đột xuất tôi có được bảo lưu chuyến không?', a: 'Có. Bạn chỉ cần thông báo cho tài xế hoặc tổng đài trước giờ đón 2 tiếng. Chuyến đi đó sẽ được bảo lưu và bù vào ngày tiếp theo hoặc trừ vào tiền cước tháng sau.' }
    ],
    reviews: [
      { name: 'Nguyễn Thanh Hằng', rating: 5, comment: 'Vợ chồng tôi đi làm xa bận rộn nên gói Green Family đưa đón con đi học là vị cứu tinh. Tài xế rất đúng giờ, chu đáo, đưa bé vào tận tay cô giáo nên tôi cực kỳ yên tâm công tác.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80' }
    ]
  }
];
