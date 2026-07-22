import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { ServiceDetail, PageId } from '../types';
import { Smartphone, CheckCircle, ChevronDown, ChevronUp, Star, MapPin } from 'lucide-react';

interface ServiceDetailViewProps {
  service: ServiceDetail;
  setCurrentPage: (page: PageId) => void;
}

export default function ServiceDetailView({ service, setCurrentPage }: ServiceDetailViewProps) {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Helper to dynamically render lucide icons by name
  const renderIcon = (iconName: string) => {
    const LucideIcon = (Icons as any)[iconName];
    if (LucideIcon) {
      return <LucideIcon className="w-6 h-6 text-emerald-600" />;
    }
    return <Icons.HelpCircle className="w-6 h-6 text-emerald-600" />;
  };

  return (
    <div id={`service-detail-${service.id}`} className="space-y-24 pb-12 text-slate-900">
      
      {/* 1. Hero Banner Section */}
      <section className="service-detail-hero mx-4 sm:mx-6 lg:mx-8 mt-6">
        <div className="hero-image-wrap">
          <img
            src={service.heroImage}
            alt={service.name}
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="hero-content">
          <span className="bg-[#00B1A7] text-white font-mono text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest mb-4">
            HỆ SINH THÁI DỊCH VỤ
          </span>
          <h1 className="font-display font-black tracking-tight leading-tight">
            {service.name}
          </h1>
          <p className="font-sans leading-relaxed">
            {service.tagline}
          </p>
        </div>
      </section>

      {/* 2. Intro and Highlights Grid */}
      
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-mono tracking-widest text-emerald-600 font-bold uppercase">GIỚI THIỆU CHUNG</span>
            <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900 tracking-tight">
              Chuẩn Mực Di Chuyển 5 Sao Mới
            </h2>
            <p className="text-slate-600 text-sm font-light leading-relaxed">
              {service.intro}
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigateTo('download')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/10 cursor-pointer"
              >
                <Smartphone className="w-4.5 h-4.5" /> Tải Ứng Dụng Gọi Xe
              </button>
              <button
                onClick={() => navigateTo('news')}
                className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-semibold px-6 py-3.5 rounded-xl text-xs transition-colors cursor-pointer"
              >
                Ưu Đãi Đang Diễn Ra
              </button>
            </div>
          </div>

          <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm">
            <h3 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3 flex items-center gap-2">
              ⭐ ƯU ĐIỂM VƯỢT TRỘI
            </h3>
            <ul className="space-y-3">
              {service.highlights.map((hl, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-600 leading-relaxed font-light">{hl}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

      {/* 3. Service Features Grid */}
      
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono tracking-widest text-emerald-600 font-bold uppercase">ĐẶC TRƯNG CHẤT LƯỢNG</span>
            <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900">Tính Năng Điểm Nhấn</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.features.map((feat, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-100 hover:border-emerald-600 hover:shadow-xl hover:shadow-emerald-100/40 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-start"
              >
                <div className="p-3 bg-emerald-50 rounded-xl w-fit mb-4">
                  {renderIcon(feat.icon)}
                </div>
                <h4 className="font-display font-bold text-sm text-slate-900">{feat.title}</h4>
                <p className="text-xs text-slate-500 mt-2 font-light leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </section>

      {/* 4. Booking and Operation Process */}
      <section className="bg-slate-50 py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono tracking-widest text-emerald-600 font-bold uppercase">HƯỚNG DẪN TRẢI NGHIỆM</span>
            <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900">Quy Trình 4 Bước Đơn Giản</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.process.map((step) => (
              <div key={step.step} className="relative space-y-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-emerald-600 text-white font-mono font-black text-sm shadow-md">
                  0{step.step}
                </span>
                <h4 className="font-display font-bold text-sm text-slate-900 pt-2">{step.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-light">{step.desc}</p>
                {step.step < 4 && (
                  <div className="hidden lg:block absolute top-5 left-12 w-full h-[1px] bg-slate-200 -z-10"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Areas and Pricing Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Left Column - Areas of Operations */}
        <div className="lg:col-span-1 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 space-y-6 flex flex-col justify-between shadow-sm">
          <div className="space-y-4">
            <span className="text-[10px] font-mono text-emerald-600 font-bold uppercase tracking-widest block">KHU VỰC HOẠT ĐỘNG</span>
            <h3 className="font-display font-bold text-xl text-slate-900">Thành Phố Triển Khai</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-light">
              Dịch vụ đã được triển khai chính thức tại các thành phố du lịch, đô thị trung tâm lớn hàng đầu Việt Nam. Liên tục bổ sung trạm mới hàng tháng.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2 pt-4">
            {service.areas.map((area, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-1 bg-emerald-50 border border-emerald-100 text-[10px] text-emerald-800 font-mono font-bold px-3 py-1.5 rounded-full"
              >
                <MapPin className="w-3 h-3 text-emerald-600 shrink-0" /> {area}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column - Pricing details */}
        <div className="lg:col-span-2 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex justify-between items-end border-b border-slate-100 pb-4">
            <div>
              <span className="text-[10px] font-mono text-emerald-600 font-bold uppercase tracking-widest block">BẢNG GIÁ THAM KHẢO</span>
              <h3 className="font-display font-bold text-xl text-slate-900">Giá Cước Chi Tiết</h3>
            </div>
            <span className="text-[10px] text-slate-400 italic">*Giá chưa bao gồm mã khuyến mãi giảm thêm</span>
          </div>

          <div className="divide-y divide-slate-100">
            {service.pricing.map((price, i) => (
              <div key={i} className="py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-slate-800">{price.title}</h4>
                  <ul className="text-[10px] text-slate-500 list-disc list-inside space-y-0.5">
                    {price.details.map((dt, idx) => (
                      <li key={idx}>{dt}</li>
                    ))}
                  </ul>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-mono text-xl font-black text-emerald-600">{price.price}</span>
                  <span className="text-[10px] text-slate-400 block">/ {price.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Accordion FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono tracking-widest text-emerald-600 font-bold uppercase">GIẢI ĐÁP THẮC MẮC</span>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-slate-900">Câu Hỏi Thường Gặp (FAQs)</h2>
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

      {/* 7. Customer Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono tracking-widest text-emerald-600 font-bold uppercase">Ý KIẾN KHÁCH HÀNG</span>
          <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900">Đánh Giá Phản Hồi</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {service.reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-100 p-6 rounded-2xl space-y-4 shadow-sm shadow-slate-100/50"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-10 h-10 rounded-full border border-slate-100 object-cover"
                  />
                  <div>
                    <h5 className="text-xs font-bold text-slate-800">{rev.name}</h5>
                    <span className="text-[9px] text-slate-400 font-mono">Khách hàng Xanh SM</span>
                  </div>
                </div>
                <div className="flex items-center gap-0.5">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-amber-500 fill-current" />
                  ))}
                </div>
              </div>

              <p className="text-xs text-slate-600 font-light leading-relaxed italic">
                "{rev.comment}"
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
