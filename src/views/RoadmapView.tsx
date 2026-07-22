import React, { useState } from 'react';
import { PageId } from '../types';
import { Calendar, ArrowRight } from 'lucide-react';

interface RoadmapViewProps {
  setCurrentPage: (page: PageId) => void;
}

interface Milestone {
  year: string;
  quarter: string;
  title: string;
  desc: string;
  image: string;
  status: 'Đã triển khai' | 'Thử nghiệm' | 'Đang phát triển' | 'Lên kế hoạch' | 'Sắp ra mắt';
  link?: PageId;
}

export default function RoadmapView({ setCurrentPage }: RoadmapViewProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'done' | 'next'>('all');

  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const milestones: Milestone[] = [
    {
      year: '2026',
      quarter: 'Quý I',
      title: 'Green Pooling - Đi Ghép Xe AI',
      desc: 'Triển khai thuật toán AI ghép tuyến thông minh tự động kết nối hai hành khách chung lộ trình di chuyển. Thử nghiệm diện rộng thí điểm thành công tại Hà Nội.',
      image: 'https://lh3.googleusercontent.com/d/1CvhmCBoTmKbUaNybuvoNgb3lOqHXNujl',
      status: 'Thử nghiệm',
      link: 'upcoming-pooling',
    },
    {
      year: '2026',
      quarter: 'Quý II',
      title: 'Green To-Go - Thuê Xe Tự Lái',
      desc: 'Bổ sung dịch vụ thuê ô tô điện tự lái theo giờ/ngày thông qua xác thực CCCD và mở khóa xe NFC không chạm cực tiện lợi bằng smartphone.',
      image: 'https://lh3.googleusercontent.com/d/19kipF76dGZuv6uoO1IRjRu9JjWlXkhnO',
      status: 'Đang phát triển',
      link: 'upcoming-togo',
    },
    {
      year: '2026',
      quarter: 'Quý III',
      title: 'Green Campus - Xe Buýt Đưa Đón Học Đường',
      desc: 'Hợp tác liên kết cùng hàng chục trường học quốc tế và chất lượng cao cung cấp tuyến VinBus điện chuyên trách đưa đón học sinh an toàn, quản trị thông qua App.',
      image: 'https://lh3.googleusercontent.com/d/1HLC6XbSX0dgn0__-MFloSroeF_Z2WKPY',
      status: 'Sắp ra mắt',
      link: 'upcoming-campus',
    },
    {
      year: '2026',
      quarter: 'Quý IV',
      title: 'Green Weekend - Tour Nghỉ Dưỡng Cuối Tuần',
      desc: 'Cung cấp các gói tour sinh thái dã ngoại trọn gói cuối tuần đến các resort quanh vùng ngoại ô bằng xe điện thông minh đưa đón gia đình tận cửa.',
      image: 'https://lh3.googleusercontent.com/d/18o_x1-n7b7pX2F9WYvYani-qUDnlXPw9',
      status: 'Đang phát triển',
      link: 'upcoming-weekend',
    },
    {
      year: '2026',
      quarter: 'Quý IV',
      title: 'Green AI Voice Assistant',
      desc: 'Tích hợp mô hình trợ lý ảo AI giọng nói ngôn ngữ tự nhiên thông minh đa vùng miền, giúp hành khách ra lệnh rảnh tay tuyệt đối suốt hành trình.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=500&q=80',
      status: 'Lên kế hoạch',
    }
  ];

  const filteredMilestones = milestones.filter((ms) => {
    if (activeTab === 'done') return ms.status === 'Đã triển khai' || ms.status === 'Thử nghiệm';
    if (activeTab === 'next') return ms.status === 'Đang phát triển' || ms.status === 'Lên kế hoạch' || ms.status === 'Sắp ra mắt';
    return true;
  });

  return (
    <div id="roadmap-view" className="space-y-16 pb-12 text-slate-900">
      
      {/* 1. Header Banner */}
      <section className="relative h-[45vh] flex items-center justify-center overflow-hidden rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-6 bg-emerald-900">
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-emerald-950/80 via-emerald-950/35 to-transparent"></div>
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80"
          alt="Roadmap Banner"
          className="absolute inset-0 w-full h-full object-cover filter brightness-50"
        />
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="text-white font-mono text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest bg-emerald-600">
            KẾ HOẠCH HÀNH TRÌNH KHÁT VỌNG
          </span>
          <h1 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight">
            Lộ Trình Phát Triển 2026
          </h1>
          <p className="font-sans text-emerald-100 text-xs sm:text-sm max-w-xl mx-auto font-light leading-relaxed">
            Nhìn lại những cột mốc đã hoàn thành và đón chờ bức tranh công nghệ giao thông xanh đột phá kế tiếp của Xanh SM trong thời gian tới.
          </p>
        </div>
      </section>

      {/* 2. State Toggles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-slate-100 pb-6">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
              activeTab === 'all'
                ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/10'
                : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            Tất cả cột mốc
          </button>
          <button
            onClick={() => setActiveTab('done')}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
              activeTab === 'done'
                ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/10'
                : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            Đang hoạt động/Thử nghiệm
          </button>
          <button
            onClick={() => setActiveTab('next')}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
              activeTab === 'next'
                ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/10'
                : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            Đang phát triển/Lên kế hoạch
          </button>
        </div>
      </section>

      {/* 3. The Interactive Vertical Timeline */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Center Line */}
        <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-[1px] bg-slate-200 -translate-x-1/2"></div>

        <div className="space-y-12 relative">
          {filteredMilestones.map((ms, index) => {
            const isLeft = index % 2 === 0;

            return (
              <div
                key={index}
                className={`flex flex-col sm:flex-row items-start sm:items-center relative ${
                  isLeft ? 'sm:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline node */}
                <div className="absolute left-6 sm:left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-emerald-600 z-10 flex items-center justify-center shadow-md">
                  <Calendar className="w-4 h-4 text-emerald-600" />
                </div>

                {/* Left empty space for large screens / Content Block */}
                <div className="w-full sm:w-1/2 pl-12 sm:pl-0 sm:px-8">
                  <div className="bg-white border border-slate-100 hover:border-emerald-600 hover:shadow-xl hover:shadow-emerald-100/40 p-6 rounded-2xl space-y-4 shadow-sm transition-all text-slate-900">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-mono text-xs font-bold text-emerald-600 uppercase tracking-widest">
                          {ms.year} • {ms.quarter}
                        </span>
                        <h3 className="font-display font-bold text-sm text-slate-900 mt-1">{ms.title}</h3>
                      </div>
                      
                      {/* Status badge */}
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        ms.status === 'Đã triển khai' || ms.status === 'Thử nghiệm' ? 'bg-emerald-50 text-emerald-800 border border-emerald-250' :
                        ms.status === 'Đang phát triển' || ms.status === 'Sắp ra mắt' ? 'bg-amber-50 text-amber-800 border border-amber-200' :
                        'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}>
                        {ms.status}
                      </span>
                    </div>

                    <img
                      src={ms.image}
                      alt={ms.title}
                      className="w-full h-32 object-cover rounded-xl border border-slate-100"
                    />

                    <p className="text-xs text-slate-500 leading-relaxed font-light">
                      {ms.desc}
                    </p>

                    {ms.link && (
                      <button
                        onClick={() => navigateTo(ms.link!)}
                        className="text-xs font-bold text-emerald-600 hover:text-emerald-700 inline-flex items-center gap-1 group pt-2 border-t border-slate-100 w-full cursor-pointer"
                      >
                        Vào Landing Page dịch vụ này <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="hidden sm:block w-1/2"></div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
