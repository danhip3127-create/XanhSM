import React, { useState } from 'react';
import { PageId } from '../types';
import { Smartphone, Download, ChevronDown, ChevronUp, AppWindow } from 'lucide-react';

interface DownloadViewProps {
  setCurrentPage: (page: PageId) => void;
}

export default function DownloadView({ setCurrentPage }: DownloadViewProps) {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const appFaqs = [
    { q: 'Hệ điều hành nào được ứng dụng hỗ trợ?', a: 'Ứng dụng Xanh SM hỗ trợ đầy đủ thiết bị sử dụng hệ điều hành iOS (từ phiên bản 12.0 trở lên) và hệ điều hành Android (từ phiên bản 6.0 trở lên). Bạn chỉ cần mở App Store hoặc Google Play để tiến hành tải về.' },
    { q: 'Tôi có thể liên kết các hình thức thanh toán nào?', a: 'Bạn có thể thanh toán cước phí bằng Tiền mặt, Thẻ tín dụng/Thẻ ghi nợ (Visa, Mastercard, JCB), liên kết ví điện tử MoMo, VNPAY, hoặc trừ trực tiếp trong quỹ ưu đãi khuyến mại thăng hạng thành viên.' },
    { q: 'Hủy chuyến xe điện có mất phí hủy không?', a: 'Xanh SM cam kết không thu bất kỳ phí hủy chuyến nào từ khách hàng trước khi tài xế di chuyển đến điểm đón. Nếu có vấn đề phát sinh, xin vui lòng gọi Tổng đài CSKH 1900 2088 để được hỗ trợ tức thì.' },
    { q: 'Làm thế nào để tích lũy điểm thưởng đổi voucher?', a: 'Mỗi km di chuyển trên các chuyến xe Taxi, Luxury, Bike, Airport sẽ tự động được ghi nhận và tích lũy vào tài khoản hội viên của bạn dưới dạng điểm thưởng GSM. Khi đạt số lượng điểm yêu cầu, bạn có thể đổi trực tiếp mã giảm giá ngay trong mục "Ưu Đãi" của ứng dụng.' }
  ];

  return (
    <div id="download-hub-view" className="space-y-24 pb-12 text-slate-900">
      
      {/* 1. Header Banner */}
      <section className="relative h-[65vh] flex items-center justify-center overflow-hidden rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-6 bg-emerald-900">
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-emerald-950/80 via-emerald-950/35 to-transparent"></div>
        <img
          src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80"
          alt="App Download Banner"
          className="absolute inset-0 w-full h-full object-cover filter brightness-50"
        />
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-emerald-600 text-white font-mono text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest inline-flex items-center gap-1">
            <AppWindow className="w-3.5 h-3.5" /> ỨNG DỤNG DI ĐỘNG CHÍNH THỨC
          </span>
          <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
            Một Lần Chạm • Vạn Hành Trình Xanh
          </h1>
          <p className="font-sans text-emerald-100 text-sm sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Sở hữu ứng dụng đặt xe điện thông minh hàng đầu Việt Nam để tận hưởng chất lượng dịch vụ chuẩn 5 sao trọn vẹn, thanh toán bảo mật cực nhanh và tham gia bảo vệ bầu không khí xanh tươi đô thị.
          </p>
        </div>
      </section>

      {/* 2. Download Grid with QR and links */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Mock Phone Design */}
        <div className="relative flex justify-center">
          <div className="w-72 h-[550px] bg-slate-950 border-4 border-slate-900 rounded-[3rem] p-3 shadow-2xl relative overflow-hidden flex flex-col justify-between">
            {/* Camera notch */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-xl z-20"></div>
            
            {/* App download poster image inside phone mock */}
            <div className="absolute inset-0 pt-10 pb-4 px-1.5 z-10 overflow-hidden rounded-[2.8rem]">
              <img
                src="https://lh3.googleusercontent.com/d/1ojvJlBLlbZdCZ3p6prLufflsC1YG7ts7"
                alt="Xanh SM App QR Download"
                className="w-full h-full object-cover rounded-[2.5rem]"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Bottom Indicator */}
            <div className="pb-1 text-center z-20 relative">
              <div className="w-24 h-1 bg-white/60 rounded-full mx-auto"></div>
            </div>
          </div>
        </div>

        {/* Right Side: Downloads info */}
        <div className="space-y-8 text-slate-900">
          <span className="text-xs font-mono tracking-widest text-emerald-600 font-bold uppercase">TẬN HƯỞNG CHẤT LƯỢNG 5 SAO</span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-slate-900 tracking-tight">
            Hỗ Trợ Nền Tảng Đa Dạng Quốc Gia
          </h2>
          <p className="text-slate-650 text-sm font-light leading-relaxed">
            Chúng tôi xây dựng hệ thống đặt xe đa nền tảng tối ưu tốt nhất. Dung lượng gọn nhẹ, tốc độ phản hồi cực nhanh, liên tục bảo mật mã hóa thông tin thanh toán cá nhân đầu cuối.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white border border-slate-100 p-6 rounded-3xl shadow-sm text-slate-900">
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">🍏 PHIÊN BẢN CHO APPLE IOS</h4>
              <p className="text-[11px] text-slate-500 font-light leading-relaxed">Phù hợp mọi dòng iPhone, tối ưu hóa giao diện phẳng Widget cực chất.</p>
              <a
                href="#appstore"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors w-fit shadow-md shadow-emerald-600/10"
              >
                <Download className="w-4 h-4 text-white" /> Tải về App Store
              </a>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">🤖 PHIÊN BẢN CHO ANDROID</h4>
              <p className="text-[11px] text-slate-500 font-light leading-relaxed">Tương thích các dòng Samsung, Oppo, Xiaomi mượt mà, định vị GPS chính xác.</p>
              <a
                href="#googleplay"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors w-fit shadow-md shadow-emerald-600/10"
              >
                <Download className="w-4 h-4 text-white" /> Tải về Google Play
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Guide installation steps */}
      <section className="bg-slate-50 py-20 border-y border-slate-100 text-center space-y-12">
        <div className="space-y-2">
          <span className="text-xs font-mono tracking-widest text-emerald-600 font-bold uppercase">HÀNH TRÌNH BẮT ĐẦU</span>
          <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900">3 Bước Cài Đặt Gọi Xe Nhanh</h2>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-8 text-left">
          <div className="space-y-2">
            <span className="text-2xl">📥</span>
            <h4 className="font-display font-bold text-slate-900 text-sm">Bước 1: Tải ứng dụng</h4>
            <p className="text-xs text-slate-500 font-light leading-relaxed">Tìm kiếm từ khóa "Xanh SM" trên App Store hoặc Google Play để tiến hành tải về điện thoại.</p>
          </div>
          <div className="space-y-2">
            <span className="text-2xl">📱</span>
            <h4 className="font-display font-bold text-slate-900 text-sm">Bước 2: Đăng ký kích hoạt</h4>
            <p className="text-xs text-slate-500 font-light leading-relaxed">Sử dụng Số điện thoại di động của bạn để nhận mã xác thực OTP, tiến hành cập nhật thông tin cá nhân cơ bản.</p>
          </div>
          <div className="space-y-2">
            <span className="text-2xl">🚗</span>
            <h4 className="font-display font-bold text-slate-900 text-sm">Bước 3: Chọn dịch vụ & Đi thôi</h4>
            <p className="text-xs text-slate-500 font-light leading-relaxed">Nhập điểm xuất phát và điểm đến, lựa chọn phương thức di chuyển yêu thích (Taxi/Bike/Luxury) để gọi xe tức thì.</p>
          </div>
        </div>
      </section>

      {/* 4. Core App FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono tracking-widest text-emerald-600 font-bold uppercase">HỖ TRỢ SỬ DỤNG</span>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-slate-900">Câu Hỏi Thường Gặp Về Ứng Dụng</h2>
        </div>

        <div className="space-y-4">
          {appFaqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                className="w-full flex justify-between items-center px-6 py-4 text-left hover:bg-slate-50 transition-colors focus:outline-none cursor-pointer"
              >
                <span className="text-xs font-semibold text-slate-800">{faq.q}</span>
                {expandedFaq === i ? (
                  <ChevronUp className="w-4 h-4 text-emerald-600" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-emerald-600" />
                )}
              </button>
              {expandedFaq === i && (
                <div className="px-6 pb-4 pt-1 text-xs text-slate-500 leading-relaxed font-light border-t border-slate-100 bg-slate-50/50">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
