import { NewsArticle } from '../types';

export const newsArticles: NewsArticle[] = [
  {
    id: 'news-detail-1',
    title: 'Ông Nguyễn Văn Thanh thôi làm Tổng giám đốc Green SM',
    category: 'Doanh nghiệp',
    date: '11/10/2024',
    summary: 'Ông Nguyễn Văn Thanh rời vị trí Tổng giám đốc GSM (vận hành thương hiệu Xanh SM) sau hơn hai năm gắn bó từ ngày đầu thành lập. Bà Phạm Thu Hương, phu nhân tỷ phú Phạm Nhật Vượng, sẽ tiếp quản vai trò điều hành.',
    readTime: '3 phút đọc',
    image: 'https://lh3.googleusercontent.com/d/1k7thwuMdfBhoZlWeFrQp6joksZXE1c6s',
    source: 'VnExpress',
    url: 'https://vnexpress.net/ong-nguyen-van-thanh-thoi-lam-tong-giam-doc-green-sm-5086473.html',
    content: [
      'Ông Nguyễn Văn Thanh rời vị trí Tổng giám đốc GSM (vận hành thương hiệu Xanh SM) sau hơn hai năm gắn bó từ ngày đầu thành lập. Bà Phạm Thu Hương, phu nhân tỷ phú Phạm Nhật Vượng, sẽ tiếp quản vai trò điều hành.',
      'Dưới sự điều hành của ông Thanh, GSM đã nhanh chóng phát triển quy mô đội xe, mở rộng dịch vụ ra nhiều tỉnh thành phố lớn và vươn ra thị trường quốc tế như Lào.'
    ]
  },
  {
    id: 'news-detail-2',
    title: 'Xe ôm công nghệ đồng loạt tăng giá',
    category: 'Thị trường',
    date: '15/09/2024',
    summary: 'Nhiều hãng xe ôm công nghệ đồng loạt điều chỉnh tăng giá cước dịch vụ trong bối cảnh giá xăng liên tục biến động và chi phí đầu vào gia tăng.',
    readTime: '3 phút đọc',
    image: 'https://lh3.googleusercontent.com/d/1I08XbVA0L0FfMUMyUcc7iSLdHidlS9Sp',
    source: 'VnExpress',
    url: 'https://vnexpress.net/xe-om-cong-nghe-dong-loat-tang-gia-5070596.html',
    content: [
      'Nhiều hãng xe ôm công nghệ đồng loạt điều chỉnh tăng giá cước dịch vụ trong bối cảnh giá xăng liên tục biến động và chi phí đầu vào gia tăng.',
      'Sự thay đổi này ảnh hưởng lớn tới người tiêu dùng, thúc đẩy xu hướng chuyển sang sử dụng các phương tiện di chuyển xanh thuần điện tiết kiệm và êm ái hơn.'
    ]
  },
  {
    id: 'news-detail-3',
    title: 'Xanh SM đổi tên',
    category: 'Thương hiệu',
    date: '14/04/2026',
    summary: 'Công ty Di chuyển Xanh và Thông minh GSM chính thức công bố thay đổi định vị thương hiệu và đổi tên dịch vụ từ Xanh SM thành Green SM nhằm đẩy mạnh chiến lược vươn ra toàn cầu.',
    readTime: '3 phút đọc',
    image: 'https://lh3.googleusercontent.com/d/1VzvjyMdglQydvwpFk5_fiqweLrYPVXCh',
    source: 'VnExpress',
    url: 'https://vnexpress.net/xanh-sm-doi-ten-5062145.html',
    content: [
      'Công ty Di chuyển Xanh và Thông minh GSM chính thức công bố thay đổi định vị thương hiệu và đổi tên dịch vụ từ Xanh SM thành Green SM nhằm đẩy mạnh chiến lược vươn ra toàn cầu.',
      'Việc đổi tên này định hình chiến lược phát triển toàn cầu của Green SM, đồng bộ hình ảnh và tối ưu nhận thức thương hiệu thân thiện với môi trường.'
    ]
  },
  {
    id: 'news-detail-4',
    title: 'Tỷ phú Phạm Thu Hương làm Chủ tịch GSM',
    category: 'Lãnh đạo',
    date: '05/03/2026',
    summary: 'Bà Phạm Thu Hương, Phó chủ tịch Tập đoàn Vingroup, chính thức đảm nhận vị trí Chủ tịch Hội đồng quản trị Công ty Cổ phần Di chuyển Xanh và Thông minh GSM.',
    readTime: '3 phút đọc',
    image: 'https://lh3.googleusercontent.com/d/1YUO6nyrid9AZ3irOJxb4ntjRuEqXPu7I',
    source: 'VnExpress',
    url: 'https://vnexpress.net/ty-phu-pham-thu-huong-lam-chu-tich-gsm-5046913.html',
    content: [
      'Bà Phạm Thu Hương, Phó chủ tịch Tập đoàn Vingroup, chính thức đảm nhận vị trí Chủ tịch Hội đồng quản trị Công ty Cổ phần Di chuyển Xanh và Thông minh GSM.',
      'Sự tham gia điều hành của bà Phạm Thu Hương được kỳ vọng sẽ giúp GSM củng cố nền tảng tài chính, mở rộng quy mô kinh doanh và bứt phá mạnh mẽ hơn.'
    ]
  }
];

export const galleryData = [
  { id: 1, category: 'taxi', title: 'Đội xe taxi điện VinFast VF 5 Plus diễu hành tại Hà Nội', image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80' },
  { id: 2, category: 'bike', title: 'Tài xế Xanh Bike rạng rỡ đón khách trên phố Sài Gòn', image: 'https://lh3.googleusercontent.com/d/180wm4F31-fs4fCYMG4151l84QTaNWXJQ' },
  { id: 3, category: 'luxury', title: 'Nội thất sang trọng bọc da cao cấp của dòng xe VF 9 Luxury', image: 'https://lh3.googleusercontent.com/d/1NR606uf548viHNQOyxteFQaWwzbhEyn1' },
  { id: 4, category: 'express', title: 'Nhân viên giao hàng Green Express kiểm tra bưu kiện cẩn thận', image: 'https://lh3.googleusercontent.com/d/1LYSwXxet-iOct7FlXOXKTBGTUfX40jfo' },
  { id: 5, category: 'campaign', title: 'Khách hàng hào hứng quy đổi điểm thưởng lấy quà tặng Eco', image: 'https://images.unsplash.com/photo-1601924582970-9238bcb495d9?auto=format&fit=crop&w=800&q=80' },
  { id: 6, category: 'event', title: 'Lễ ra mắt chính thức dịch vụ Xanh SM tại Cần Thơ', image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80' },
  { id: 7, category: 'ev', title: 'Hệ thống trạm sạc xe điện thông minh hiện đại của VinFast', image: 'https://lh3.googleusercontent.com/d/1NR606uf548viHNQOyxteFQaWwzbhEyn1' },
  { id: 8, category: 'customer', title: 'Gia đình nhỏ trải nghiệm chuyến đi êm ái cùng Xanh Family', image: 'https://lh3.googleusercontent.com/d/1HLC6XbSX0dgn0__-MFloSroeF_Z2WKPY' }
];

export const videosData = [
  { id: 1, category: 'tvc', title: 'TVC chính thức Xanh SM - Thế Hệ Di Chuyển Xanh', thumbnail: 'https://img.youtube.com/vi/yPQg2K1s5wg/maxresdefault.jpg', videoUrl: 'https://www.youtube.com/watch?v=yPQg2K1s5wg', duration: '1:30' }
];
