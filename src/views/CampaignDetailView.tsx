import React from 'react';
import { CampaignDetail, PageId } from '../types';
import { Smartphone, Calendar, ArrowRight, ShieldCheck, Heart } from 'lucide-react';
import CampaignInteractions from '../components/CampaignInteractions';

interface CampaignDetailViewProps {
  campaign: CampaignDetail;
  setCurrentPage: (page: PageId) => void;
}

export default function CampaignDetailView({ campaign, setCurrentPage }: CampaignDetailViewProps) {
  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id={`campaign-detail-${campaign.id}`} className="space-y-24 pb-12 text-slate-900">
      
      {/* 1. Hero Banner */}
      <section className="service-detail-hero mx-4 sm:mx-6 lg:mx-8 mt-6">
        <div className="hero-image-wrap">
          <img
            src={campaign.heroImage}
            alt={campaign.name}
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="hero-content">
          <span className="bg-[#00B1A7] text-white font-mono text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest inline-flex items-center gap-1.5 mb-4">
            🌱 CHIẾN DỊCH KHÁCH HÀNG CHUNG TAY
          </span>
          <h1 className="font-display font-black tracking-tight leading-tight">
            {campaign.name}
          </h1>
          <p className="font-sans leading-relaxed">
            {campaign.tagline}
          </p>
          <div className="pt-4">
            <span className="inline-block bg-slate-100 border border-slate-200 text-[10px] font-mono font-bold text-slate-600 px-4 py-2 rounded-xl">
              Thời gian: {campaign.timeline}
            </span>
          </div>
        </div>
      </section>

      {/* 2. Intro and Rules */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-xs font-mono tracking-widest text-emerald-600 font-bold uppercase">SỨ MỆNH CHIẾN DỊCH</span>
          <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900 tracking-tight">
            Góp Mầm Xanh Cho Trái Đất Của Chúng Ta
          </h2>
          <p className="text-slate-600 text-sm font-light leading-relaxed">
            {campaign.intro}
          </p>
          <div className="flex gap-4 items-center text-xs text-slate-400 pt-2">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4.5 h-4.5 text-emerald-600" />
              <span>Dữ liệu minh bạch</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <Heart className="w-4.5 h-4.5 text-rose-500" />
              <span>Lan tỏa yêu thương</span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm text-slate-850">
          <h3 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
            📋 THỂ LỆ & QUY CHẾ THAM GIA
          </h3>
          <ul className="space-y-3">
            {campaign.rules.map((rule, idx) => (
              <li key={idx} className="text-xs text-slate-600 leading-relaxed font-light flex gap-2.5">
                <span className="font-mono text-emerald-600 font-bold">({idx + 1})</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Interactive Campaign Box */}
      {(campaign.id === 'campaigns-footprint' || campaign.id === 'campaigns-ride-save') && (
        <section className="bg-emerald-50/20 py-20 border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center space-y-2 max-w-2xl mx-auto">
              <span className="text-xs font-mono tracking-widest text-emerald-600 font-bold uppercase">BẢNG ĐIỀU KHIỂN TƯƠNG TÁC</span>
              <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900">Thực Hiện Theo Dõi Riêng</h2>
              <p className="text-slate-500 text-xs font-light">Thử nghiệm các giá trị mô phỏng trực quan để biết được giá trị tích lũy thực tế của hành trình di chuyển.</p>
            </div>

            <CampaignInteractions type={campaign.id === 'campaigns-footprint' ? 'footprint' : 'ridesave'} />
          </div>
        </section>
      )}

      {/* 4. Rewards Gallery list */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono tracking-widest text-emerald-600 font-bold uppercase">QUÀ TẶNG VINH DANH</span>
          <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900">Danh Mục Phần Thưởng Đổi Điểm</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {campaign.rewards.map((rew, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-100 rounded-2xl overflow-hidden p-4 space-y-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                src={rew.image}
                alt={rew.title}
                className="w-full h-40 object-cover rounded-xl"
              />
              <div className="space-y-1.5">
                <h4 className="text-xs font-bold text-slate-800">{rew.title}</h4>
                <div className="flex justify-between items-center text-[10px] text-slate-400">
                  <span>Giá cước quy đổi:</span>
                  <span className="font-mono text-emerald-600 font-bold">{rew.cost}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Related News articles */}
      {campaign.newsRelated.length > 0 && (
        <section className="bg-slate-50 py-16 border-y border-slate-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <h3 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wider text-center">
              📰 TIN TỨC HOẠT ĐỘNG LIÊN QUAN
            </h3>
            
            <div className="space-y-4">
              {campaign.newsRelated.map((art) => (
                <div
                  key={art.id}
                  onClick={() => navigateTo(art.id)}
                  className="bg-white border border-slate-100 p-4 rounded-2xl flex flex-col sm:flex-row gap-4 items-center cursor-pointer hover:border-emerald-600 hover:shadow-xl hover:shadow-emerald-100/40 transition-all text-slate-900"
                >
                  <img
                    src={art.image}
                    alt={art.title}
                    className="w-full sm:w-32 h-24 object-cover rounded-xl shrink-0"
                  />
                  <div className="space-y-2 flex-1 text-center sm:text-left">
                    <h4 className="text-xs font-bold text-slate-900 hover:text-emerald-600 transition-colors">
                      {art.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 font-light line-clamp-2">
                      {art.summary}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                      Đọc tin tức <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. CTA */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="bg-emerald-950 border border-emerald-900 rounded-3xl p-8 sm:p-12 text-center space-y-6 text-white relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl"></div>
          <h3 className="font-display font-black text-xl sm:text-3xl text-white">Sẵn Sàng Đồng Hành Cùng Chúng Tôi?</h3>
          <p className="text-xs text-emerald-100/90 max-w-lg mx-auto font-light leading-relaxed">
            Mở ứng dụng Xanh SM trên điện thoại di động của bạn để tiến hành tích lũy Dấu Chân Xanh, đổi mã voucher và thăng hạng đặc quyền hội viên tối thượng ngay hôm nay.
          </p>
          <button
            onClick={() => navigateTo('download')}
            className="inline-flex items-center gap-2 bg-white hover:bg-emerald-50 text-emerald-900 font-bold px-8 py-3.5 rounded-xl text-xs shadow-lg transition-all cursor-pointer"
          >
            <Smartphone className="w-4.5 h-4.5" /> Tải Ứng Dụng Xanh SM
          </button>
        </div>
      </section>

    </div>
  );
}
