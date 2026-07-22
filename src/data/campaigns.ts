import { CampaignDetail } from '../types';

export const campaignsData: CampaignDetail[] = [
  {
    id: 'campaigns-footprint',
    name: 'Green Footprint',
    tagline: 'Dấu Chân Xanh - Tích Lũy Điểm Thưởng, Đổi Quà Vì Trái Đất',
    heroImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
    intro: 'Chiến dịch "Green Footprint" là chương trình độc quyền của Xanh SM nhằm định lượng và vinh danh những đóng góp bảo vệ môi trường của từng khách hàng. Mỗi km bạn di chuyển bằng xe điện Xanh SM sẽ được hệ thống tính toán chính xác lượng CO2 giảm phát thải so với xe xăng truyền thống. Số điểm này có thể quy đổi sang hàng ngàn voucher hấp dẫn hoặc đóng góp trực tiếp vào quỹ trồng rừng Việt Nam.',
    timeline: 'Diễn ra liên tục từ 01/01/2026 đến 31/12/2026',
    rules: [
      'Áp dụng cho mọi khách hàng thực hiện chuyến đi Xanh SM Taxi, Luxury, Bike hoặc Express.',
      'Cứ mỗi 1 km di chuyển bằng Ô tô điện (Taxi/Luxury), bạn tích lũy được 100g CO2 cắt giảm (tương đương 10 điểm Xanh).',
      'Cứ mỗi 1 km di chuyển bằng Xe máy điện (Bike/Express), bạn tích lũy được 50g CO2 cắt giảm (tương đương 5 điểm Xanh).',
      'Điểm Xanh tích lũy có giá trị quy đổi quà tặng trong vòng 90 ngày kể từ ngày tích lũy.'
    ],
    rewards: [
      { title: 'Voucher Giảm 20.000đ Taxi', cost: '500 điểm Xanh', image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=150&q=80' },
      { title: 'Voucher Giảm 10.000đ Bike', cost: '250 điểm Xanh', image: 'https://images.unsplash.com/photo-1620428268482-cf1851a36764?auto=format&fit=crop&w=150&q=80' },
      { title: 'Trồng 01 Cây Xanh Tại Vườn Quốc Gia Cúc Phương', cost: '1500 điểm Xanh', image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=150&q=80' },
      { title: 'Ly Tre Eco Thân Thiện Môi Trường', cost: '2000 điểm Xanh', image: 'https://images.unsplash.com/photo-1601924582970-9238bcb495d9?auto=format&fit=crop&w=150&q=80' }
    ],
    newsRelated: [
      { id: 'news-detail-1', title: 'Xanh SM vượt mốc 10 triệu km di chuyển xanh, giảm 1.000 tấn CO2', summary: 'Cột mốc lịch sử khẳng định đóng góp to lớn của cộng đồng Xanh SM vào công cuộc bảo vệ bầu không khí quốc gia.', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=300&q=80' }
    ]
  },
  {
    id: 'campaigns-ride-save',
    name: 'Ride More Save More',
    tagline: 'Đi Càng Nhiều - Ưu Đãi Càng Phiêu, Càng Đi Càng Rẻ',
    heroImage: 'https://images.unsplash.com/photo-1559526324-c1f275fbfa32?auto=format&fit=crop&w=1200&q=80',
    intro: 'Nhằm khuyến khích thói quen di chuyển xanh hàng ngày, chiến dịch "Ride More Save More" mang đến cơ chế thăng hạng thành viên độc đáo. Đi càng nhiều chuyến xe trong tháng, hạng thành viên của bạn càng cao (Đồng, Bạc, Vàng, Bạch Kim), mở khóa các đặc quyền giảm giá trực tiếp lên tới 25% cước phí chuyến đi và ưu tiên ghép xe siêu tốc.',
    timeline: 'Áp dụng định kỳ hàng tháng từ ngày 01 đến ngày cuối tháng',
    rules: [
      'Hạng Đồng: Đạt từ 1 - 5 chuyến đi/tháng. Nhận ưu đãi cơ bản.',
      'Hạng Bạc: Đạt từ 6 - 15 chuyến đi/tháng. Giảm trực tiếp 5% cho tất cả các chuyến đi tiếp theo.',
      'Hạng Vàng: Đạt từ 16 - 30 chuyến đi/tháng. Giảm trực tiếp 10% và miễn phí 2 chuyến Airport dưới 20km.',
      'Hạng Bạch Kim: Đạt trên 30 chuyến đi/tháng. Giảm 15% tất cả chuyến đi, ưu tiên ghép xe trong 30 giây kể cả giờ cao điểm, tặng voucher sinh nhật trị giá 200.000đ.'
    ],
    rewards: [
      { title: 'Thẻ Hạng Bạc (Silver Card)', cost: 'Đạt 6 chuyến đi', image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=150&q=80' },
      { title: 'Thẻ Hạng Vàng (Gold Card)', cost: 'Đạt 16 chuyến đi', image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=150&q=80' },
      { title: 'Thẻ Hạng Bạch Kim (Platinum Card)', cost: 'Đạt 31 chuyến đi', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=150&q=80' }
    ],
    newsRelated: [
      { id: 'news-detail-3', title: 'Chương trình tri ân Đại sứ xanh: Vinh danh những khách hàng đi nhiều nhất', summary: 'Trao tặng hàng trăm phần quà giá trị cho những "Đại sứ xanh" có tần suất di chuyển ấn tượng trong quý.', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' }
    ]
  },
  {
    id: 'campaigns-earth-day',
    name: 'Green Earth Day',
    tagline: 'Ngày Trái Đất Xanh - Chung Tay Trồng Rừng, Làm Sạch Không Khí',
    heroImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    intro: 'Hưởng ứng Ngày Trái Đất toàn cầu, Xanh SM phối hợp cùng Bộ Tài nguyên và Môi trường tổ chức chuỗi sự kiện "Green Earth Day". Với mỗi chuyến xe khách hàng thực hiện trong ngày này, Xanh SM trích 1.000đ vào quỹ trồng 100.000 cây xanh tại các dải rừng ngập mặn miền Tây và phủ xanh đất trống đồi trọc tại miền Trung.',
    timeline: 'Sự kiện thường niên diễn ra vào ngày 22 tháng 4 năm 2026',
    rules: [
      'Áp dụng tự động cho toàn bộ các chuyến xe hoàn thành trong ngày 22/04/2026 trên toàn lãnh thổ Việt Nam.',
      'Khách hàng không phải trả thêm bất kỳ chi phí nào. Số tiền đóng góp do Xanh SM trích trực tiếp từ doanh thu.',
      'Thông tin số lượng cây xanh quy đổi được cập nhật minh bạch trực tiếp trên website doanh nghiệp.'
    ],
    rewards: [
      { title: 'Huy Hiệu "Tráng Sĩ Xanh" Trên Ứng Dụng', cost: 'Hoàn thành 1 chuyến đi', image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=150&q=80' },
      { title: 'Giấy chứng nhận điện tử Đồng hành trồng rừng', cost: 'Hoàn thành 3 chuyến đi', image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=150&q=80' }
    ],
    newsRelated: [
      { id: 'news-detail-4', title: 'Xanh SM bàn giao 50.000 cây đước trồng rừng phòng hộ ngập mặn Sóc Trăng', summary: 'Hoạt động thiết thực bảo vệ đê biển quốc gia khỏi sạt lở và kiến tạo lá phổi xanh cho khu vực Tây Nam Bộ.', image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=300&q=80' }
    ]
  },
  {
    id: 'campaigns-student',
    name: 'Green Student',
    tagline: 'Xanh Đi Chờ Chi - Ưu Đãi Giảm 20% Cố Định Cho Học Sinh, Sinh Viên',
    heroImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    intro: 'Đồng hành cùng thế hệ trẻ kiến tạo lối sống xanh bền vững, Xanh SM mang đến đặc quyền "Green Student". Toàn bộ học sinh, sinh viên khi đăng ký xác thực thẻ học sinh/thẻ sinh viên thành công trên ứng dụng Xanh SM sẽ được nhận ngay mã ưu đãi giảm 20% cố định cho toàn bộ các chuyến đi Xanh Bike và Xanh Taxi suốt cả năm học.',
    timeline: 'Áp dụng suốt năm học 2026 (01/01/2026 - 31/12/2026)',
    rules: [
      'Đối tượng: Học sinh, sinh viên các trường THCS, THPT, Đại học, Cao đẳng trên toàn quốc.',
      'Cách thức đăng ký: Tải ảnh chụp Thẻ học sinh/sinh viên còn hạn sử dụng lên mục "Xác thực đối tượng ưu tiên" trên ứng dụng Xanh SM.',
      'Thời gian duyệt hồ sơ: Từ 24 - 48 giờ làm việc.',
      'Ưu đãi: Giảm 20% tối đa 15.000đ cho mỗi chuyến xe (giới hạn 30 chuyến/tháng).'
    ],
    rewards: [
      { title: 'Đặc Quyền Giảm 20% Xe Máy Điện', cost: 'Xác thực thẻ thành công', image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=150&q=80' },
      { title: 'Ưu Đãi Đồng Hành Đồng Giá 12K Đi Học', cost: 'Xác thực thẻ thành công', image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=150&q=80' }
    ],
    newsRelated: [
      { id: 'news-detail-2', title: 'Hàng vạn sinh viên hào hứng trải nghiệm xe ôm điện an toàn tiết kiệm Xanh Bike', summary: 'Cơn sốt di chuyển xanh lan tỏa mạnh mẽ trong các khu đô thị đại học Thủ Đức, Bách Khoa Hà Nội.', image: 'https://images.unsplash.com/photo-1620428268482-cf1851a36764?auto=format&fit=crop&w=300&q=80' }
    ]
  }
];

export const mockLeaderboard = [
  { rank: 1, name: 'Phạm Minh Quân', co2Reduced: '245.8 kg', trips: 142, points: 24580, reward: 'Voucher 1.000.000đ' },
  { rank: 2, name: 'Lê Thu Hương', co2Reduced: '210.3 kg', trips: 121, points: 21030, reward: 'Voucher 500.000đ' },
  { rank: 3, name: 'Nguyễn Tiến Đạt', co2Reduced: '195.4 kg', trips: 110, points: 19540, reward: 'Voucher 300.000đ' },
  { rank: 4, name: 'Trần Quỳnh Trang', co2Reduced: '180.2 kg', trips: 98, points: 18020, reward: 'Voucher 200.000đ' },
  { rank: 5, name: 'Vũ Hoàng Nam', co2Reduced: '165.7 kg', trips: 89, points: 16570, reward: 'Voucher 200.000đ' }
];
