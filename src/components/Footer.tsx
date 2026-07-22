import React from 'react';
import { Mail, Phone, MapPin, Facebook, Youtube, Linkedin, Globe, Leaf } from 'lucide-react';
import { PageId } from '../types';

interface FooterProps {
  setCurrentPage: (page: PageId) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="corporate-footer" className="bg-white border-t border-slate-100 text-slate-600 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 pb-12 border-b border-slate-100">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2 cursor-pointer transition-all duration-300 hover:opacity-90" onClick={() => navigateTo('home')}>
              <svg
                viewBox="0 0 210 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-48 h-auto select-none"
              >
                {/* Minimalist Wing / "V" Emblem */}
                <path
                  d="M 6 10 L 22 36 L 38 10"
                  stroke="#00B1A7"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 14 16 L 22 29 L 30 16"
                  stroke="#FBCD48"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Typography */}
                <text
                  x="50"
                  y="28"
                  fill="#111827"
                  fontSize="19"
                  fontWeight="900"
                  fontFamily='system-ui, -apple-system, "Plus Jakarta Sans", sans-serif'
                  letterSpacing="0.5"
                >
                  XANH SM
                </text>
                <text
                  x="50"
                  y="40"
                  fill="#00B1A7"
                  fontSize="8.5"
                  fontWeight="800"
                  fontFamily='system-ui, -apple-system, "Plus Jakarta Sans", sans-serif'
                  letterSpacing="3"
                >
                  CORPORATE
                </text>
              </svg>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm font-light">
              Công ty Cổ phần Di chuyển Xanh và Thông minh GSM là đơn vị cung cấp dịch vụ taxi thuần điện, xe ôm điện công nghệ và giao nhận hàng đầu tiên tại Việt Nam. Tiên phong hành trình kiến tạo lối sống xanh, bền vững cho thế hệ tương lai.
            </p>
            <div className="space-y-3 text-xs text-slate-500">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#00B1A7] shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <strong>Trụ sở chính:</strong> Số 7, đường Bằng Lăng 1, Khu đô thị sinh thái Vinhomes Riverside, Phường Việt Hưng, Quận Long Biên, Thành phố Hà Nội, Việt Nam.
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Globe className="w-4 h-4 text-[#00B1A7] shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <strong>Mã số thuế:</strong> 0110283104
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#00B1A7] shrink-0" />
                <a href="tel:19002088" className="hover:text-[#00B1A7] transition-colors"><strong>Tổng đài CSKH:</strong> 1900 2088 (24/7)</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#00B1A7] shrink-0" />
                <a href="mailto:cskh@xanhsm.com" className="hover:text-[#00B1A7] transition-colors"><strong>Email:</strong> cskh@xanhsm.com</a>
              </div>
            </div>
          </div>

          {/* Sitemap Col 1 - Services */}
          <div>
            <h5 className="font-display font-bold text-xs text-slate-900 uppercase tracking-widest mb-4">Hệ Sinh Thái</h5>
            <ul className="space-y-2.5 text-xs text-slate-500">
              {[
                { id: 'services-taxi', name: 'Green SM Taxi' },
                { id: 'services-luxury', name: 'Green SM Luxury' },
                { id: 'services-bike', name: 'Green SM Bike' },
                { id: 'services-express', name: 'Green Express' },
                { id: 'services-airport', name: 'Green Airport' },
                { id: 'services-corporate', name: 'Green Corporate' },
                { id: 'services-family', name: 'Green Family' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => navigateTo(item.id as PageId)}
                    className="hover:text-[#00B1A7] transition-colors text-left font-medium"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Sitemap Col 2 - Upcoming & Campaigns */}
          <div>
            <h5 className="font-display font-bold text-xs text-slate-900 uppercase tracking-widest mb-4">Dự Án Sắp Ra Mắt</h5>
            <ul className="space-y-2.5 text-xs text-slate-500 mb-6">
              {[
                { id: 'upcoming-pooling', name: 'Green Pooling' },
                { id: 'upcoming-togo', name: 'Green To-Go' },
                { id: 'upcoming-campus', name: 'Green Campus' },
                { id: 'upcoming-weekend', name: 'Green Weekend' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => navigateTo(item.id as PageId)}
                    className="hover:text-[#00B1A7] transition-colors text-left font-medium"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>

            <h5 className="font-display font-bold text-xs text-slate-900 uppercase tracking-widest mb-4">Trung Tâm Chiến Dịch</h5>
            <ul className="space-y-2.5 text-xs text-slate-500">
              {[
                { id: 'campaigns-footprint', name: 'Green Footprint' },
                { id: 'campaigns-ride-save', name: 'Ride More Save More' },
                { id: 'campaigns-earth-day', name: 'Green Earth Day' },
                { id: 'campaigns-student', name: 'Green Student' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => navigateTo(item.id as PageId)}
                    className="hover:text-[#00B1A7] transition-colors text-left font-medium"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Sitemap Col 3 - Corporate info */}
          <div>
            <h5 className="font-display font-bold text-xs text-slate-900 uppercase tracking-widest mb-4">Liên Kết Truyền Thông</h5>
            <ul className="space-y-2.5 text-xs text-slate-500 mb-6">
              <li>
                <button onClick={() => navigateTo('news')} className="hover:text-[#00B1A7] transition-colors text-left font-medium">
                  Trung tâm tin tức
                </button>
              </li>

              <li>
                <button onClick={() => navigateTo('video')} className="hover:text-[#00B1A7] transition-colors text-left font-medium">
                  Trung tâm video
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('roadmap')} className="hover:text-[#00B1A7] transition-colors text-left font-medium">
                  Lộ trình phát triển
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-[#00B1A7] transition-colors text-left font-medium">
                  Giới thiệu doanh nghiệp
                </button>
              </li>
            </ul>

            <h5 className="font-display font-bold text-xs text-slate-900 uppercase tracking-widest mb-4">Kết Nối Với Chúng Tôi</h5>
            <div className="flex items-center gap-3 mt-2">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-[#00B1A7] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-[#00B1A7] transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-[#00B1A7] transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://xanhsm.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-[#00B1A7] transition-colors">
                <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-center gap-4">
          <div className="text-xs text-slate-400 font-mono">
            © 2026 GSM JSC. Bảo lưu mọi quyền thương hiệu. | Mã số doanh nghiệp: 0110254395 cấp bởi Sở KH&ĐT Hà Nội.
          </div>
          <div className="flex gap-4 text-[10px] text-slate-400">
            <a href="#privacy" className="hover:text-[#00B1A7]">Chính sách bảo mật</a>
            <span>•</span>
            <a href="#terms" className="hover:text-[#00B1A7]">Điều khoản sử dụng</a>
            <span>•</span>
            <a href="#safety" className="hover:text-[#00B1A7]">An toàn di chuyển</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
