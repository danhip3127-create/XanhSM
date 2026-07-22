import React, { useState } from 'react';
import { UpcomingService, PageId } from '../types';
import { Smartphone, Info, Calendar, ShieldAlert, ChevronDown, ChevronUp, Clock, BookOpen, MapPin, Sun, Bell, Sparkles } from 'lucide-react';
import UpcomingSimulator from '../components/UpcomingSimulator';
import { developmentLogs, rentStations } from '../data/upcoming';

interface UpcomingDetailViewProps {
  service: UpcomingService;
  setCurrentPage: (page: PageId) => void;
}

export default function UpcomingDetailView({ service, setCurrentPage }: UpcomingDetailViewProps) {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [expandedFeature, setExpandedFeature] = useState<number | null>(0);
  const [notified, setNotified] = useState(false);
  const [email, setEmail] = useState('');

  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setNotified(true);
    setEmail('');
  };

  return (
    <div id={`upcoming-detail-${service.id}`} className="space-y-24 pb-12 text-slate-900">
      
      {/* 1. Hero Banner */}
      <section className="service-detail-hero mx-4 sm:mx-6 lg:mx-8 mt-6">
        <div className="hero-image-wrap">
          <img
            src={service.heroImage}
            alt={service.name}
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="hero-content">
          <span className="bg-[#00B1A7] text-white font-mono text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest inline-flex items-center gap-1.5 mb-4">
            <Clock className="w-3.5 h-3.5" /> DỰ ÁN ĐANG PHÁT TRIỂN • {service.status}
          </span>
          <h1 className="font-display font-black tracking-tight leading-tight">
            {service.name}
          </h1>
          <p className="font-sans leading-relaxed">
            {service.tagline}
          </p>
          <div className="pt-4">
            <span className="inline-block bg-slate-100 border border-slate-200 text-[10px] font-mono font-bold text-slate-600 px-4 py-2 rounded-xl">
              Dự Kiến Ra Mắt: {service.launchDate}
            </span>
          </div>
        </div>
      </section>

      {/* 2. Intro and Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-xs font-mono tracking-widest text-emerald-600 font-bold uppercase">Ý TƯỞNG SÁNG TẠO</span>
          <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900 tracking-tight">
            Nâng Tầm Giải Pháp Đô Thị Thông Minh
          </h2>
          <p className="text-slate-600 text-sm font-light leading-relaxed">
            {service.intro}
          </p>

          {/* Custom Feature Display for Weather, AI Scheduler */}
          {['upcoming-weather', 'upcoming-ai-scheduler'].includes(service.id) ? (
            <div className="space-y-4 pt-2 text-slate-900">
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Dịch vụ thử nghiệm
                </span>
                {service.id === 'upcoming-ai-scheduler' && (
                  <>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-cyan-50 text-cyan-700 border border-cyan-200">
                      AI Trợ Lý
                    </span>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                      Cá nhân hóa & Thông báo
                    </span>
                  </>
                )}
                {['upcoming-weather', 'upcoming-ai-scheduler'].includes(service.id) && (
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                    Thông minh
                  </span>
                )}
              </div>
              
              <div className="grid grid-cols-1 gap-3">
                {service.features.map((feat, i) => {
                  const isExpanded = expandedFeature === i;
                  return (
                    <div 
                      key={i} 
                      className={`bg-white border transition-all duration-300 rounded-2xl overflow-hidden ${
                        isExpanded ? 'border-emerald-500 shadow-md ring-1 ring-emerald-500/20' : 'border-slate-100 hover:border-slate-200 shadow-sm'
                      }`}
                    >
                      <button
                        onClick={() => setExpandedFeature(isExpanded ? null : i)}
                        className="w-full flex items-center justify-between p-4 sm:p-5 text-left focus:outline-none cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                            isExpanded ? 'bg-[#00B1A7] text-white' : 'bg-slate-50 text-slate-700'
                          }`}>
                            {service.id === 'upcoming-weather' ? (
                              <Sun className="w-4 h-4" />
                            ) : (
                              <Sparkles className="w-4 h-4" />
                            )}
                          </div>
                          <div>
                            <h4 className="text-xs font-extrabold text-slate-900">{feat.title}</h4>
                            <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5 font-light">{feat.desc}</p>
                          </div>
                        </div>
                        <div>
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-slate-400" />
                          )}
                        </div>
                      </button>
                      
                      {isExpanded && (
                        <div className="px-5 pb-5 pt-1 text-[11px] text-slate-600 leading-relaxed font-light border-t border-slate-50 bg-slate-50/40">
                          {feat.desc}
                          <div className="mt-3 flex items-center gap-1.5 text-[10px] text-emerald-700 font-bold">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Đang chạy thử nghiệm Closed Beta
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {service.features.map((feat, i) => (
                <div key={i} className="bg-white border border-slate-100 p-4 rounded-xl space-y-1.5 shadow-sm">
                  <h4 className="text-xs font-bold text-slate-800 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span> {feat.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 font-light leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Development Roadmap logs specific to the sub-division */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
          <h3 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3 flex items-center gap-2">
            <BookOpen className="w-4.5 h-4.5 text-emerald-600" /> NHẬT KÝ PHÁT TRIỂN (DEV LOGS)
          </h3>
          <div className="space-y-4">
            {developmentLogs.map((log, idx) => (
              <div key={idx} className="flex gap-4 items-start text-xs border-l border-slate-100 pl-4 relative">
                <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-white border border-emerald-600"></div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold text-emerald-600">{log.date}</span>
                    <span className="bg-slate-100 px-2 py-0.5 rounded text-[9px] font-bold text-slate-500">{log.status}</span>
                  </div>
                  <p className="text-slate-600 font-light text-[11px] leading-relaxed">{log.task}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Technology Simulator Section */}
      {(service.id === 'upcoming-pooling' || service.id === 'upcoming-togo' || service.id === 'upcoming-ai-scheduler' || service.id === 'upcoming-weather') && (
        <section className="bg-emerald-50/20 py-20 border-y border-slate-100 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center space-y-2 max-w-2xl mx-auto">
              <span className="text-xs font-mono tracking-widest text-emerald-600 font-bold uppercase">TRẢI NGHIỆM THỬ NGHIỆM</span>
              <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900">{service.aiSimulationTitle}</h2>
              <p className="text-slate-500 text-xs font-light">{service.aiSimulationDesc}</p>
            </div>

            <UpcomingSimulator type={service.id === 'upcoming-pooling' ? 'pooling' : service.id === 'upcoming-togo' ? 'togo' : service.id === 'upcoming-ai-scheduler' ? 'ai-scheduler' : 'weather'} />

            {/* If Togo, show some station location list */}
            {service.id === 'upcoming-togo' && (
              <div className="max-w-4xl mx-auto mt-12 bg-white border border-slate-100 p-6 sm:p-8 rounded-3xl space-y-4 shadow-sm">
                <h4 className="font-display font-bold text-sm text-slate-900">📍 Hệ Thống Trạm Giao Nhận Xe Đăng Ký Thử Nghiệm</h4>
                <p className="text-xs text-slate-500 font-light">Thành phố thử nghiệm đầu tiên: <b>TP. Hồ Chí Minh</b>. Dưới đây là danh sách 5 trạm sạc trung tâm thí điểm.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {rentStations.map((st, i) => (
                    <div key={i} className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1">
                      <h5 className="text-xs font-bold text-slate-800">{st.name}</h5>
                      <p className="text-[10px] text-slate-500 leading-none">{st.address}</p>
                      <span className="inline-block text-[9px] text-emerald-700 font-mono bg-emerald-50 px-2 py-0.5 rounded mt-2">
                        {st.slots}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 4. Campus specific concept mockup or Tour routing if Campus/Weekend */}
      {service.id === 'upcoming-campus' && (
        <section className="bg-emerald-50/20 py-20 border-y border-slate-100 text-center">
          <div className="max-w-4xl mx-auto px-4 space-y-6">
            <span className="text-xs font-mono tracking-widest text-emerald-600 font-bold uppercase">MÔ PHỎNG QUẢN LÝ APP</span>
            <h3 className="font-display font-black text-2xl sm:text-4xl text-slate-900">Tính Năng Giám Sát Phụ Huynh</h3>
            <p className="text-slate-500 text-sm max-w-2xl mx-auto font-light leading-relaxed">
              Phụ huynh dễ dàng thiết lập lộ trình đón con tại nhà, nhận thông báo vị trí VinBus đưa đón theo thời gian thực và xác thực nhận dạng khuôn mặt học sinh lúc xuống xe để tuyệt đối bảo đảm an toàn.
            </p>
            <div className="bg-white border border-slate-100 p-6 rounded-3xl grid grid-cols-1 sm:grid-cols-3 gap-6 text-left shadow-sm">
              <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-100">
                <span className="text-emerald-600 font-mono text-xs font-black">01 • ĐÓN BÉ THÀNH CÔNG</span>
                <p className="text-[11px] text-slate-600 leading-relaxed">Lúc 06:45, Xe buýt điện tuyến VINS-04 đã đón bé Nguyễn Minh Khang tại điểm sảnh R1.</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-100">
                <span className="text-emerald-600 font-mono text-xs font-black">02 • ĐANG TRÊN ĐƯỜNG</span>
                <p className="text-[11px] text-slate-600 leading-relaxed">Lộ trình di chuyển trơn tru, tốc độ xe ổn định 38 km/h. Dự kiến đến trường sau 12 phút.</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-100">
                <span className="text-amber-600 font-mono text-xs font-black">03 • BÀN GIAO CHO GIÁO VIÊN</span>
                <p className="text-[11px] text-slate-600 leading-relaxed">Lúc 07:15, Giám sát viên đã bàn giao bé Khang cho giáo viên chủ nhiệm tại sảnh trường.</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {service.id === 'upcoming-weekend' && (
        <section className="bg-slate-50 py-20 border-y border-slate-100">
          <div className="max-w-5xl mx-auto px-4 space-y-12 text-center">
            <div className="space-y-3">
              <span className="text-xs font-mono tracking-widest text-emerald-600 font-bold uppercase">GỢI Ý LỊCH TRÌNH DÃ NGOẠI</span>
              <h3 className="font-display font-black text-2xl sm:text-4xl text-slate-900">Chuyến Đi Nghỉ Dưỡng Xanh Cuối Tuần</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=500&q=80"
                  alt="Ba Vi Camp"
                  className="w-full h-44 object-cover"
                />
                <div className="p-6 space-y-3">
                  <span className="text-[9px] font-mono bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded font-bold">TRỌN GÓI 1 NGÀY • TỪ 350K/NGƯỜI</span>
                  <h4 className="font-display font-bold text-sm text-slate-900">Chuyến Đi Trekking Rừng Quốc Gia Ba Vì</h4>
                  <p className="text-xs text-slate-500 font-light leading-relaxed">Xe điện VF e34 đón gia đình tận nhà lúc 7h sáng, khám phá đồi thông Ba Việc, cắm trại và dã ngoại trong bầu không khí trong trẻo mát rượi.</p>
                </div>
              </div>

              <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=500&q=80"
                  alt="Kim Boi Mineral"
                  className="w-full h-44 object-cover"
                />
                <div className="p-6 space-y-3">
                  <span className="text-[9px] font-mono bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded font-bold">TRỌN GÓI 2N1Đ • TỪ 850K/NGƯỜI</span>
                  <h4 className="font-display font-bold text-sm text-slate-900">Nghỉ Dưỡng Khoáng Nóng Serena Kim Bôi</h4>
                  <p className="text-xs text-slate-500 font-light leading-relaxed">Lộ trình đưa đón an toàn bằng SUV điện VF 8, ngâm mình suối nước khoáng tự nhiên, thưởng thức đặc sản cơm lam thịt nướng Tây Bắc mộc mạc.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. FAQs Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono tracking-widest text-emerald-600 font-bold uppercase">GIẢI ĐÁP CÔNG NGHỆ</span>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-slate-900">Hỏi Đáp Dự Án</h2>
        </div>

        <div className="space-y-4">
          {service.faqs.map((faq, i) => (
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

      {/* 6. Register CTA Form */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-emerald-950 border border-emerald-900 p-8 sm:p-12 rounded-3xl text-center space-y-6 relative overflow-hidden text-white shadow-xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl"></div>
          
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-900/90 text-emerald-300 border border-emerald-800 text-[9px] font-mono rounded-full uppercase">
            <Smartphone className="w-3.5 h-3.5" /> NHẬN THÔNG BÁO THỬ NGHIỆM SỚM
          </span>
          <h3 className="font-display font-black text-xl sm:text-3xl text-white">Đăng Ký Làm Người Trải Nghiệm Tiên Phong</h3>
          <p className="text-xs text-emerald-100/90 max-w-lg mx-auto font-light leading-relaxed">
            Nhập email của bạn để gia nhập danh sách khách hàng VIP được ưu tiên cấp mã mời thử nghiệm Closed Beta dịch vụ ngay khi ra mắt tại khu vực của bạn.
          </p>

          {notified ? (
            <div className="bg-emerald-900/60 border border-emerald-800 px-6 py-4 rounded-xl text-xs font-bold text-emerald-200 max-w-md mx-auto animate-in zoom-in-95">
              🎉 Cảm ơn bạn! Đăng ký thành công. Chúng tôi sẽ gửi thông tin cập nhật lộ trình Closed Beta sớm nhất.
            </div>
          ) : (
            <form onSubmit={handleNotifySubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Nhập địa chỉ email của bạn..."
                className="flex-1 bg-emerald-900/40 border border-emerald-800 focus:border-emerald-400 px-4 py-3 rounded-xl text-xs text-white placeholder-emerald-750 focus:outline-none font-sans"
              />
              <button
                type="submit"
                className="bg-white hover:bg-emerald-50 text-emerald-900 font-bold px-6 py-3 rounded-xl text-xs shrink-0 transition-colors cursor-pointer"
              >
                Nhận Thông Báo
              </button>
            </form>
          )}
        </div>
      </section>

    </div>
  );
}
