import React from 'react';
import { PageId } from '../types';
import { Compass, Eye, Shield, Trophy, Heart, Leaf } from 'lucide-react';

interface AboutViewProps {
  setCurrentPage: (page: PageId) => void;
}

export default function AboutView({ setCurrentPage }: AboutViewProps) {
  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const coreValues = [
    { title: 'Tiên Phong Gieo Mầm', desc: 'Dẫn đầu làn sóng chuyển đổi năng lượng xanh toàn quốc bằng các giải pháp giao thông sáng tạo vượt trội.', icon: Compass },
    { title: 'Tận Tâm Chu Đáo', desc: 'Cam kết chất lượng 5 sao đồng bộ, coi khách hàng là trọng tâm để phục vụ bằng sự ân cần lịch lãm.', icon: Heart },
    { title: 'Đáng Tin Cậy', desc: 'Công khai, minh bạch mọi thông tin giá cước lộ trình. Đội ngũ tài xế được tuyển chọn huấn luyện nghiêm ngặt.', icon: Shield },
    { title: 'Kiến Tạo Bền Vững', desc: 'Đồng hành chặt chẽ cùng quốc gia thực hiện mục tiêu Net-Zero phát thải ròng bằng không vào năm 2050.', icon: Leaf }
  ];

  const leadership = [
    { name: 'Phạm Thu Hương', role: 'Chủ tịch Hội đồng Quản trị', image: 'https://lh3.googleusercontent.com/d/1QrqzLyja0iBNWr4Q4YKmQwSv-P1dOcvJ' },
    { name: 'Nguyễn Quốc Tuấn', role: 'Tổng Giám Đốc (CEO)', image: 'https://lh3.googleusercontent.com/d/1ulSNd2pzJgq0iPQTSgNQOSBIuxyz8P4o' }
  ];

  const partners = [
    { name: 'VinFast Việt Nam', logoText: 'VINFAST', desc: 'Đối tác chiến lược cung ứng 100% dòng ô tô xe máy điện thông minh hiện đại bậc nhất.' },
    { name: 'Tập đoàn Vingroup', logoText: 'VINGROUP', desc: 'Bảo trợ tài chính, hạ tầng công nghệ và chiến lược quản trị hệ sinh thái thông minh.' },
    { name: 'Thương hiệu VinBus', logoText: 'VINBUS', desc: 'Liên kết vận hành các tuyến buýt học đường Green Campus và trung chuyển nội khu đô thị.' },
    { name: 'Hãng Hàng Không Vietjet', logoText: 'VIETJET AIR', desc: 'Hợp tác chiến lược gói đón tiễn sân bay ưu đãi Green Airport khép kín.' }
  ];

  return (
    <div id="about-us-view" className="space-y-24 pb-12 text-slate-900">
      
      {/* 1. Header Banner */}
      <section className="relative h-[60vh] w-full flex items-center justify-center overflow-hidden bg-emerald-900">
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-emerald-950/80 via-emerald-950/35 to-transparent pointer-events-none"></div>
        <img
          src="https://lh3.googleusercontent.com/d/1i0xt4RlwXm0SLiCJXEiWXDWY5pvbjvJp"
          alt="About Us Banner"
          className="absolute inset-0 w-full h-full object-cover filter brightness-50 scale-[1.05] sm:scale-[1.08]"
        />
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="text-white font-mono text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest bg-emerald-600">
            HỒ SƠ DOANH NGHIỆP
          </span>
          <h1 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight">
            Về Công Ty Cổ Phần GSM
          </h1>
          <p className="font-sans text-emerald-100 text-xs sm:text-sm max-w-xl mx-auto font-light leading-relaxed">
            Hành trình xanh vượt giới hạn kiến tạo giải pháp di chuyển thông minh bảo vệ môi trường hoàn mỹ.
          </p>
        </div>
      </section>

      {/* 2. Storytelling / Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-xs font-mono tracking-widest text-emerald-600 font-bold uppercase">HÀNH TRÌNH KHỞI PHÁT</span>
          <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900">Sắc Xanh Lục Bảo Phủ Sóng Đất Nước</h2>
          <p className="text-slate-600 text-sm font-light leading-relaxed">
            Thành lập vào năm 2023 dưới sự bảo trợ mạnh mẽ của tỷ phú Phạm Nhật Vượng và tập đoàn Vingroup, GSM (Green & Smart Mobility) ra đời với khát vọng thúc đẩy chuyển đổi phương tiện giao thông xanh trên quy mô lịch sử. Chúng tôi là hãng taxi, xe máy điện thuần điện tiên phong cung cấp giải pháp di chuyển đồng bộ trọn gói, bảo vệ bầu không khí quốc gia.
          </p>
          <p className="text-slate-500 text-xs font-light leading-relaxed">
            Mục tiêu của chúng tôi không chỉ dừng lại ở kinh doanh dịch vụ vận tải công nghệ đơn thuần. Xanh SM định vị mình là một "Hệ sinh thái lối sống xanh thông minh" thúc đẩy từng thói quen nhỏ nhất của mọi tầng lớp người dân hướng tới bảo vệ Trái Đất thân yêu, phấn đấu trở thành thương hiệu vận tải xanh toàn cầu có nguồn gốc Việt Nam.
          </p>
        </div>

        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="font-display font-bold text-sm text-emerald-600 flex items-center gap-2">
              <Eye className="w-5 h-5 text-emerald-600" /> TẦM NHÌN CHIẾN LƯỢC
            </h3>
            <p className="text-xs text-slate-500 font-light leading-relaxed mt-2">
              Trở thành biểu tượng di chuyển xanh thông minh hàng đầu khu vực châu Á, kiến tạo phong cách sống văn minh không khói bụi và tiếng ồn.
            </p>
          </div>

          <div>
            <h3 className="font-display font-bold text-sm text-emerald-600 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-emerald-600" /> SỨ MỆNH QUỐC GIA
            </h3>
            <p className="text-xs text-slate-500 font-light leading-relaxed mt-2">
              Cung cấp dịch vụ taxi, bike chất lượng 5 sao đồng bộ, thúc đẩy giảm rác thải carbon, cải thiện trực tiếp mật độ không khí đô thị Việt Nam tốt lành.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Core Values Grid */}
      <section className="bg-slate-50 py-20 border-y border-slate-100 text-center space-y-12">
        <div className="space-y-2">
          <span className="text-xs font-mono tracking-widest text-emerald-600 font-bold uppercase">TIÊU CHUẨN ĐỒNG HÀNH</span>
          <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900">4 Giá Trị Cốt Lõi Vàng</h2>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          {coreValues.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div key={idx} className="bg-white border border-slate-100 p-6 rounded-2xl space-y-4 shadow-sm text-slate-900">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl w-fit">
                  <Icon className="w-5 h-5 text-emerald-600" />
                </div>
                <h4 className="font-display font-bold text-sm text-slate-900">{val.title}</h4>
                <p className="text-xs text-slate-500 font-light leading-relaxed">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Leadership Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono tracking-widest text-emerald-600 font-bold uppercase">BAN ĐIỀU HÀNH</span>
          <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900">Đội Ngũ Ban Lãnh Đạo</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 max-w-4xl mx-auto gap-8">
          {leadership.map((leader, i) => (
            <div key={i} className="bg-white border border-slate-100 rounded-3xl overflow-hidden p-6 text-center space-y-4 shadow-sm text-slate-900 hover:border-emerald-500/30 hover:shadow-md transition-all duration-300">
              <img
                src={leader.image}
                alt={leader.name}
                referrerPolicy="no-referrer"
                className="w-32 h-32 rounded-full border-2 border-emerald-600 object-cover mx-auto shadow-sm"
              />
              <div>
                <h4 className="font-display font-bold text-base text-slate-900">{leader.name}</h4>
                <span className="text-[11px] text-slate-400 font-mono block mt-1 tracking-wider uppercase font-semibold">{leader.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Strategic Partners List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono tracking-widest text-emerald-600 font-bold uppercase">HỢP TÁC TOÀN DIỆN</span>
          <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900">Đối Tác Đồng Hành Tin Cậy</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {partners.map((p, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-100 rounded-2xl p-6 space-y-3 hover:border-emerald-600 hover:shadow-xl hover:shadow-emerald-100/40 transition-all shadow-sm text-slate-900"
            >
              <div className="h-10 border-b border-slate-100 flex items-center pb-2">
                <span className="font-mono font-black text-sm text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-700 tracking-wider">
                  {p.logoText}
                </span>
              </div>
              <h4 className="text-xs font-bold text-slate-900">{p.name}</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed font-light">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
