import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, ArrowRight, Zap, Play, Smartphone,
  ChevronLeft, ChevronRight, Sparkles, Phone, Car, Newspaper,
  Briefcase, Plane, Users, Crown, Bike, Package, MapPin,
  Globe, UserCheck, Heart, Building, CheckCircle, Mail, Clock
} from 'lucide-react';
import { PageId } from '../types';
import AnimatedCounter from '../components/AnimatedCounter';
import { newsArticles } from '../data/news';

const heroSlides = [
  {
    id: 'services-taxi',
    tagline: 'XANH SM',
    title: 'V-APP SIÊU ỨNG DỤNG',
    desc: 'Phục vụ đời sống của người Việt',
    image: 'https://lh3.googleusercontent.com/d/1kTVqcDcx-g3-H2TsrR7eJkB--tyObBL2',
    ctaText: 'TẢI APP NGAY',
    badge: 'SIÊU ỨNG DỤNG ĐA DỊCH VỤ',
  },
  {
    id: 'services-luxury',
    tagline: 'XANH SM LUXURY',
    title: 'Đỉnh Cao Trải Nghiệm Thượng Lưu',
    desc: 'Hành trình di chuyển sang trọng vượt tầm đẳng cấp cùng dàn SUV điện VinFast cao cấp cùng tài xế chuẩn 5 sao.',
    image: 'https://lh3.googleusercontent.com/d/1aCLCsW7OKX7aWGtMvUBllqiTdMgCico5',
    ctaText: 'Đăng Ký Đón VIP',
    badge: 'ĐẶC QUYỀN ĐỐI TÁC & DOANH NHÂN',
  },
];

const servicesByUserSegment = {
  user: [
    {
      id: 'services-taxi' as PageId,
      name: 'Green SM Taxi',
      desc: 'Taxi thuần điện chuẩn 5 sao đầu tiên tại Việt Nam, sử dụng 100% dòng xe VinFast VF e34, VF 5 Plus êm ái không mùi.',
      imgSrc: 'https://lh3.googleusercontent.com/d/1Vxc5i3aOOMyeqUw11K77lKHliRP8F3qQ',
    },
    {
      id: 'services-luxury' as PageId,
      name: 'Green SM Premium',
      desc: 'Trải nghiệm di chuyển đẳng cấp thượng lưu cùng SUV điện hạng sang VinFast VF 8 và VF 9 với các tiện nghi VIP chu đáo.',
      imgSrc: 'https://lh3.googleusercontent.com/d/1NR606uf548viHNQOyxteFQaWwzbhEyn1',
    },
    {
      id: 'services-bike' as PageId,
      name: 'Green SM Bike',
      desc: 'Di chuyển nhanh chóng bằng xe máy điện VinFast Feliz S, Evo200 thông hành, nón bảo hiểm 3/4 khử trùng sạch sẽ.',
      imgSrc: 'https://lh3.googleusercontent.com/d/180wm4F31-fs4fCYMG4151l84QTaNWXJQ',
    },
    {
      id: 'services-express' as PageId,
      name: 'Green SM Express',
      desc: 'Dịch vụ giao nhận tài liệu và hàng hóa siêu tốc bằng xe máy điện và ô tô điện Van đa dụng, an toàn, không khói bụi.',
      imgSrc: 'https://lh3.googleusercontent.com/d/1LYSwXxet-iOct7FlXOXKTBGTUfX40jfo',
    }
  ],
  business: [
    {
      id: 'services-corporate' as PageId,
      name: 'Green Corporate',
      desc: 'Giải pháp quản lý di chuyển toàn diện dành riêng cho doanh nghiệp, cắt giảm đến 35% chi phí vận hành xe công.',
      imgSrc: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'services-airport' as PageId,
      name: 'Green Airport',
      desc: 'Đón tiễn sân bay trọn gói đúng giờ, không lo trễ chuyến, xuất hóa đơn VAT điện tử tự động gộp theo tháng.',
      imgSrc: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'services-family' as PageId,
      name: 'Green Family',
      desc: 'Gói di chuyển gia đình an tâm đưa đón con đi học hàng ngày cố định, đưa đón người thân chu đáo.',
      imgSrc: 'https://lh3.googleusercontent.com/d/1HLC6XbSX0dgn0__-MFloSroeF_Z2WKPY',
    }
  ]
};

const getServiceIcon = (id: string) => {
  switch (id) {
    case 'services-taxi':
      return <Car className="w-5 h-5 sm:w-6 sm:h-6 text-white" />;
    case 'services-luxury':
      return <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />;
    case 'services-bike':
      return <Bike className="w-5 h-5 sm:w-6 sm:h-6 text-white" />;
    case 'services-express':
      return <Package className="w-5 h-5 sm:w-6 sm:h-6 text-white" />;
    case 'services-corporate':
      return <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 text-white" />;
    case 'services-airport':
      return <Plane className="w-5 h-5 sm:w-6 sm:h-6 text-white" />;
    case 'services-family':
      return <Users className="w-5 h-5 sm:w-6 sm:h-6 text-white" />;
    default:
      return <Car className="w-5 h-5 sm:w-6 sm:h-6 text-white" />;
  }
};

const corporatePartners = [
  "XANH SM CORPORATE",
  "VINFAST",
  "VINGROUP",
  "VINHOMES",
  "BE GROUP",
  "MASTERISE",
  "SUN GROUP",
  "TECHCOMBANK",
  "FPT SOFTWARE",
  "VIETJET AIR"
];

interface HomeViewProps {
  setCurrentPage: (page: PageId) => void;
}

export default function HomeView({ setCurrentPage }: HomeViewProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div id="home-view" className="space-y-20 pb-12 text-slate-900 bg-white">
      
      {/* 1. Masonry Hero Dashboard Section */}
      <section id="hero-dashboard" className="mx-4 sm:mx-6 lg:mx-8 mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-5 lg:gap-6">
          
          {/* COLUMN 1: LEFT SIDE - Col Span 7 (70% Width) */}
          <div className="lg:col-span-7 flex flex-col gap-5 lg:gap-6">
            
            {/* KHỐI 1: AUTOMATIC SLIDER BANNER */}
            <div className="relative w-full overflow-hidden rounded-[24px] lg:rounded-[32px] bg-transparent group shadow-lg shadow-[#00B1A7]/5">
              
              {/* Invisible placeholder image to dictate parent height exactly based on the image's natural aspect ratio */}
              <img
                src={heroSlides[currentSlide].image}
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-auto opacity-0 pointer-events-none block"
              />

              {/* Slides background transition */}
              <div className="absolute inset-0 w-full h-full">
                <AnimatePresence>
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <img
                      src={heroSlides[currentSlide].image}
                      alt={heroSlides[currentSlide].title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain select-none z-10"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Slider Controls overlay */}
              <div className="absolute inset-x-0 bottom-0 z-20 p-4 sm:p-6 lg:p-8 pointer-events-none bg-gradient-to-t from-black/50 via-black/10 to-transparent">
                
                {/* Dots indicator Pagination & Next/Prev buttons - Positioned elegantly at the bottom */}
                <div className="flex items-center justify-between pt-2 border-t border-white/10 pointer-events-auto">
                  <div className="flex gap-2">
                    {heroSlides.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-6 bg-[#4DD8D0]' : 'w-1.5 bg-white/40 hover:bg-white/70'}`}
                        aria-label={`Đi tới slide ${idx + 1}`}
                      ></button>
                    ))}
                  </div>

                  <div className="flex gap-1.5">
                    <button
                      onClick={prevSlide}
                      className="p-1.5 rounded-lg bg-black/30 hover:bg-black/50 text-white border border-white/5 transition-all active:scale-90"
                      aria-label="Slide trước"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={nextSlide}
                      className="p-1.5 rounded-lg bg-black/30 hover:bg-black/50 text-white border border-white/5 transition-all active:scale-90"
                      aria-label="Slide tiếp theo"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>

            </div>

            {/* KHỐI 3: BANNER GIỚI THIỆU CÔNG TY (CARD NGANG NHỎ TRẮNG KIỂU HÌNH 2) */}
            <div 
              onClick={() => navigateTo('about')}
              className="w-full min-h-[130px] sm:min-h-[140px] bg-white border border-[#E5E7EB] rounded-[22px] overflow-hidden shadow-[0_8px_24px_rgba(15,23,42,0.06)] flex items-center group cursor-pointer transition-all duration-300 hover:translate-y-[-3px] hover:shadow-[0_12px_32px_rgba(15,23,42,0.1)]"
            >
              {/* Left Image - 35% width, cover */}
              <div className="w-[35%] h-[130px] sm:h-[140px] shrink-0 overflow-hidden relative">
                <img
                  src="https://lh3.googleusercontent.com/d/145WlaqVetC1durBWEq3KxRVPkHBTLWb3"
                  alt="Hệ Sinh Thái Di Chuyển Xanh Toàn Diện"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                {/* Elegant soft gradient fade to white to blend seamlessly into the content bg */}
                <div 
                  className="absolute inset-y-0 right-0 w-[50%] pointer-events-none z-10"
                  style={{
                    background: 'linear-gradient(to right, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.75) 55%, rgba(255, 255, 255, 1) 100%)'
                  }}
                />
              </div>

              {/* Middle Content */}
              <div className="flex-1 px-4 sm:px-6 py-3 flex flex-col justify-center min-w-0">
                <h3 className="font-sans font-extrabold text-base sm:text-lg lg:text-xl text-[#111827] tracking-tight leading-snug group-hover:text-[#00B1A7] transition-colors line-clamp-2">
                  Hệ Sinh Thái Di Chuyển Xanh Toàn Diện
                </h3>
                <p className="font-sans text-[11px] sm:text-xs text-[#6B7280] leading-relaxed mt-1 line-clamp-2">
                  Green SM tiên phong cung cấp giải pháp di chuyển thuần điện 100%, kết hợp công nghệ hiện đại và dịch vụ chuẩn 5 sao để kiến tạo tương lai xanh bền vững.
                </p>
              </div>

              {/* Right Arrow */}
              <div className="w-10 h-10 sm:w-11 sm:h-11 mr-4 sm:mr-5 rounded-full border border-[#E5E7EB] text-[#6B7280] flex items-center justify-center transform group-hover:translate-x-1 group-hover:text-[#00B1A7] group-hover:border-[#00B1A7]/30 transition-all duration-300 bg-white shadow-sm shrink-0">
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
            </div>

          </div>

          {/* COLUMN 2: RIGHT SIDE - Col Span 3 (30% Width) */}
          <div className="lg:col-span-3 flex flex-col gap-5 lg:gap-6">
            
            {/* KHỐI 2: LIÊN HỆ TỔNG ĐÀI (Mini Card) */}
            <a 
              href="tel:1555"
              className="w-full min-h-[78px] p-4 sm:p-[18px] rounded-[16px] bg-white border border-[#00B1A7]/20 flex items-center gap-[14px] shadow-[0_0_20px_rgba(0,177,167,0.08)] hover:translate-y-[-2px] hover:shadow-[0_8px_25px_rgba(0,177,167,0.15)] hover:border-[#00B1A7]/40 transition-all duration-300 group cursor-pointer text-decoration-none"
            >
              <div className="relative shrink-0 flex items-center justify-center ml-1">
                <div className="absolute inset-0 rounded-[12px] bg-[#00B1A7] animate-halo-ping" style={{ animationDuration: '2s' }}></div>
                <div className="absolute inset-0 rounded-[12px] bg-[#00B1A7] opacity-20 ring-4 ring-[#00B1A7]/10"></div>
                <div className="relative w-[40px] h-[40px] rounded-[12px] bg-gradient-to-br from-[#4CD6C4] to-[#00B1A7] flex items-center justify-center text-white shrink-0 shadow-[0_4px_12px_rgba(0,177,167,0.3)] animate-shake-ring">
                  <Phone className="w-5 h-5" />
                </div>
              </div>

              <div className="flex-1 min-w-0 pl-1.5">
                <h3 className="m-0 font-sans font-extrabold text-[15px] text-[#005F56] leading-tight group-hover:text-[#00B1A7] transition-colors">
                  Tổng đài 1555
                </h3>
                <p className="m-0 mt-0.5 font-sans text-xs text-[#8D9FA7] leading-snug">
                  Hỗ trợ nhanh 24/7
                </p>
              </div>

              <div className="text-[22px] text-[#6BCEC1] group-hover:text-[#00B1A7] group-hover:translate-x-[3px] transition-all duration-300 shrink-0">
                →
              </div>
            </a>

            {/* KHỐI 4: CHIẾN DỊCH XANH MÙA CƯỚI */}
            <div 
              onClick={() => navigateTo('campaigns-footprint')}
              className="flex-1 min-h-[360px] relative overflow-hidden rounded-[24px] lg:rounded-[32px] bg-gradient-to-br from-[#F0FDFA] via-[#F6FEFB] to-white text-slate-800 p-6 sm:p-7 flex flex-col justify-between group cursor-pointer shadow-[0_12px_32px_rgba(0,177,167,0.04)] hover:shadow-[0_20px_45px_rgba(0,177,167,0.08)] hover:-translate-y-1 transition-all duration-300 border border-[#CCFBF1]"
            >
              <div className="space-y-3 z-20">
                <span className="text-[10px] font-mono tracking-widest text-[#009189] font-extrabold uppercase px-2.5 py-1 rounded-full bg-[#E6FBF7] border border-[#00B1A7]/15 inline-block">
                  CHIẾN DỊCH XANH MÙA CƯỚI
                </span>
                <h3 className="font-sans font-black text-xl lg:text-2xl leading-tight text-[#0D5C57] group-hover:text-[#00B1A7] transition-colors">
                  Chiến Dịch<br />Xanh Mùa Cưới
                </h3>
                <p className="font-sans text-[11px] sm:text-xs text-slate-600 leading-relaxed font-light">
                  Mỗi hành trình di chuyển góp phần đồng hành cùng hạnh phúc trăm năm và lan tỏa phong cách sống xanh bền vững.
                </p>
              </div>

              {/* Vùng chứa ảnh tỉ lệ 1:1 */}
              <div className="w-full aspect-square rounded-[20px] overflow-hidden border border-[#E6FBF7] bg-white flex items-center justify-center shadow-sm my-4">
                <img
                  src="https://lh3.googleusercontent.com/d/1DZ3OH8rLruNDkjBD-9ni3vrWo0YU6uIG"
                  alt="Pacific Dental Services"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain object-center block rounded-[20px] transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>

              <div className="z-20 pt-1">
                <div className="flex items-center gap-1.5 text-xs text-[#00B1A7] font-bold group-hover:text-[#009189] transition-colors">
                  <span>Trải nghiệm đang thử nghiệm đổi quà</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 1.5. Corporate Partners Marquee Section */}
      <section className="w-full overflow-hidden bg-white py-10 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
          <p className="text-xs font-mono font-bold text-slate-400 uppercase tracking-[0.15em]">Đối tác & Khách hàng doanh nghiệp tin cậy</p>
        </div>
        <div className="relative flex overflow-hidden w-full group">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
          
          <div className="animate-marquee flex items-center gap-14 sm:gap-20 px-10">
            {/* Duplicate array for seamless infinite scroll */}
            {[...corporatePartners, ...corporatePartners, ...corporatePartners].map((partner, idx) => {
              const isXanhSM = partner === "XANH SM CORPORATE";
              return (
                <div 
                  key={idx} 
                  className={`flex items-center gap-3 transition-all duration-300 cursor-pointer shrink-0 py-2 px-1 ${
                    isXanhSM 
                      ? 'logo-shine scale-110 mx-2' 
                      : 'grayscale hover:grayscale-0 opacity-50 hover:opacity-100'
                  }`}
                >
                  {isXanhSM ? (
                    <div className="flex items-center gap-2.5">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 19L2 5h4.5l5.5 8 5.5-8H22L12 19z" fill="#00B1A7"/>
                        <path d="M12 15L6.5 7h3.5l2 3 2-3h3.5L12 15z" fill="#FBCD48"/>
                      </svg>
                      <div className="flex flex-col">
                        <span className="font-extrabold text-[15px] leading-tight text-[#111827] tracking-tight">XANH SM</span>
                        <span className="font-extrabold text-[10px] leading-none text-[#00B1A7] tracking-widest uppercase">CORPORATE</span>
                      </div>
                    </div>
                  ) : (
                    <span className="font-extrabold text-xl text-slate-800 tracking-tight">{partner}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Eco-System Services Section - Moved directly below Company section */}
      <section id="services-ecosystem" className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: About 58% (7 cols out of 12) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono tracking-widest text-[#00B1A7] font-bold uppercase block">
                KHÁM PHÁ
              </span>
              <h2 className="font-sans font-black text-3xl sm:text-4.5xl lg:text-5xl text-slate-900 tracking-tight leading-none">
                Hệ sinh thái dịch vụ 5 sao
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm font-light leading-relaxed max-w-xl pt-1">
                Kiến tạo bộ giải pháp công nghệ vận chuyển thuần điện đồng bộ từ cá nhân đến hàng hóa vì một tương lai bền vững.
              </p>
            </div>

            {/* Service Grid directly listing User Services */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[28px] pt-4 items-start">
              {servicesByUserSegment.user.map((srv) => {
                return (
                  <div
                    key={srv.id}
                    onClick={() => navigateTo(srv.id)}
                    className="group flex flex-col bg-[#F5FCFA] border border-[#00B1A7]/10 rounded-[24px] overflow-hidden shadow-[0_8px_24px_rgba(15,23,42,0.03)] hover:border-[#00B1A7]/30 hover:shadow-[0_16px_36px_rgba(0,177,167,0.08)] cursor-pointer transition-all duration-300 text-left h-full sm:col-span-1"
                  >
                    {/* Image Area */}
                    <div className="w-full aspect-[16/9] overflow-hidden bg-[#EAF7F4] flex items-center justify-center p-0 relative border-b border-[#00B1A7]/10 transition-colors duration-300 group-hover:bg-[#E2F8F3]">
                      <img
                        src={srv.imgSrc}
                        alt={srv.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    
                    {/* Text Content */}
                    <div className="p-6 sm:p-7 flex flex-col flex-grow justify-between min-h-[160px] sm:min-h-[180px]">
                      <div className="space-y-2.5">
                        <h3 className="font-sans font-extrabold text-xl text-[#113C46] group-hover:text-[#008f86] transition-colors duration-300">
                          {srv.name}
                        </h3>
                        <p className="text-xs sm:text-[14px] md:text-[15px] text-[#667580] leading-relaxed font-light line-clamp-3">
                          {srv.desc}
                        </p>
                      </div>
                      
                      <div className="pt-4 sm:pt-6">
                        <span className="inline-flex items-center gap-1.5 text-[#00A99D] font-extrabold text-sm transition-all duration-300 group-hover:text-[#008f86] group-hover:translate-x-1">
                          Xem chi tiết <span className="text-lg leading-none">→</span>
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: About 42% (5 cols out of 12) - Premium Vertical Gallery */}
          <div className="lg:col-span-5 flex items-center justify-center w-full">
            {/* Gallery Container - Styled for auto height and clean fit, larger size as requested */}
            <div className="w-full max-w-[680px] h-auto p-0 rounded-[28px] overflow-hidden bg-transparent shadow-[0_18px_45px_rgba(15,23,42,0.10)] relative group flex items-center justify-center">
              <img
                src="https://lh3.googleusercontent.com/d/1INH6Q-vrl69bqUhIHhS0dTGr0_YJfzLF"
                alt="Pacific Dental Services"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-auto block object-contain object-center rounded-[28px] transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </div>

        </div>
      </section>

      {/* 4. Full-Width Campaign Banner Section */}
      <section className="w-full my-12 sm:my-20 bg-white py-12 sm:py-20">
        <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[20px] sm:rounded-[28px] overflow-hidden">
            <img
              src="https://lh3.googleusercontent.com/d/1IEIAmROEZv5IJNkWPLB_lC4YFE9pXKuU"
              alt="Hành trình Xanh SM"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-auto block object-contain object-center mix-blend-darken transition-all duration-500"
              style={{ filter: 'brightness(1.06) contrast(1.02)' }}
            />
          </div>
        </div>
      </section>

      {/* 5. Video Intro Segment */}
      <section id="corporate-video" className="bg-slate-50 py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-mono tracking-widest text-[#00B1A7] font-bold uppercase">HÀNH TRÌNH PHÁT TRIỂN</span>
            <h2 className="font-sans font-black text-3xl sm:text-5xl text-slate-900 leading-tight">
              Lá Phổi Xanh Của Các Đô Thị Việt Nam
            </h2>
            <p className="text-slate-600 text-sm font-light leading-relaxed">
              Hãy cùng đồng hành cùng chúng tôi nhìn lại chặng đường phủ sắc xanh lục bảo của Xanh SM khắp đất nước Việt Nam. Từ những ngày đầu tiên rục rịch ra mắt đến việc trở thành biểu tượng giao thông tương lai hiện đại và văn minh.
            </p>
            <div className="pt-2">
              <button
                onClick={() => navigateTo('about')}
                className="bg-white hover:bg-slate-50 text-slate-800 font-bold px-6 py-3 rounded-[16px] text-xs border border-slate-200 transition-colors shadow-sm cursor-pointer"
              >
                Về doanh nghiệp chúng tôi
              </button>
            </div>
          </div>

          <div className="relative group rounded-[24px] overflow-hidden border border-slate-100 aspect-video shadow-2xl bg-black">
            {isPlayingVideo ? (
              <div className="absolute inset-0 w-full h-full">
                <iframe
                  src="https://www.youtube.com/embed/yPQg2K1s5wg?autoplay=1"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
                <button
                  onClick={() => setIsPlayingVideo(false)}
                  className="absolute top-4 right-4 z-30 p-2 px-3 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white transition-all shadow-md active:scale-95 text-xs font-bold font-mono border border-white/10 flex items-center justify-center gap-1 cursor-pointer"
                >
                  ✕ Đóng Video
                </button>
              </div>
            ) : (
              <>
                <img
                  src="https://img.youtube.com/vi/yPQg2K1s5wg/maxresdefault.jpg"
                  alt="Video thumbnail"
                  className="w-full h-full object-cover filter brightness-75 group-hover:scale-102 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-950/10 flex items-center justify-center">
                  <button
                    onClick={() => setIsPlayingVideo(true)}
                    className="w-16 h-16 rounded-full bg-[#00B1A7] hover:bg-[#009189] text-white flex items-center justify-center shadow-lg shadow-[#00B1A7]/30 animate-pulse transition-transform active:scale-95 cursor-pointer"
                  >
                    <Play className="w-6 h-6 fill-current pl-1" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 6. News Highlights */}
      <section id="news-highlights" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12 bg-transparent">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-100 pb-6">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono tracking-widest text-[#00B1A7] font-bold uppercase">TIN TỨC SỰ KIỆN</span>
            <h2 className="font-sans font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Tin tức mới nhất
            </h2>
            <p className="text-sm sm:text-base text-slate-500 font-light leading-relaxed">
              Cập nhật các thông tin mới nhất về Green SM, thị trường di chuyển xanh và hệ sinh thái dịch vụ.
            </p>
          </div>
          <a
            href="https://vnexpress.net"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-extrabold text-[#00B1A7] hover:text-[#009189] inline-flex items-center gap-1.5 group cursor-pointer transition-colors shrink-0"
          >
            Xem thêm trên VnExpress <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[28px]">
          {newsArticles.map((art) => (
            <div
              key={art.id}
              onClick={() => {
                if (art.url) {
                  window.open(art.url, '_blank', 'noopener,noreferrer');
                } else {
                  navigateTo(art.id);
                }
              }}
              className="group bg-white border border-[#E5E7EB] rounded-[24px] overflow-hidden shadow-[0_10px_28px_rgba(15,23,42,0.05)] transition-all duration-300 flex flex-col h-full hover:translate-y-[-6px] hover:shadow-[0_18px_42px_rgba(15,23,42,0.1)] hover:border-[#00B1A7]/35 cursor-pointer text-slate-900"
            >
              <div className="flex flex-col h-full justify-between">
                <div>
                  {/* Image Section */}
                  <div className="w-full aspect-[16/9] overflow-hidden bg-[#EFFFF6] relative rounded-t-[24px]">
                    <span className="absolute top-[14px] left-[14px] px-3 py-1.5 rounded-full bg-[#00B1A7] text-white text-[11px] font-extrabold tracking-[0.06em] uppercase z-10 shadow-sm">
                      {art.category}
                    </span>
                    <img
                      src={art.image}
                      alt={art.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                    />
                  </div>

                  {/* Content Section */}
                  <div className="p-[22px] flex flex-col text-left">
                    <div className="flex gap-3.5 items-center mb-3 text-[13px] text-[#6B7280]">
                      <span className="text-[#00B1A7] font-extrabold">{art.source || 'VnExpress'}</span>
                      <span>•</span>
                      <span>{art.date}</span>
                      <span>•</span>
                      <span>{art.readTime || '3 phút đọc'}</span>
                    </div>
                    <h3 className="text-[19px] font-extrabold leading-[1.35] text-[#111827] mb-3 line-clamp-2 group-hover:text-[#00B1A7] transition-colors duration-300">
                      {art.title}
                    </h3>
                    <p className="text-[15px] leading-[1.65] text-[#6B7280] line-clamp-3">
                      {art.summary}
                    </p>
                  </div>
                </div>

                {/* Action Link Footer */}
                <div className="px-[22px] pb-[22px] pt-4 bg-white flex justify-start">
                  <span className="text-[#00B1A7] text-[15px] font-extrabold inline-flex items-center gap-2 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#008F86]">
                    Đọc bài viết →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Download Application Call to Action - Replaced with a single image as requested */}
      <section id="cta-download" className="w-full max-w-[1280px] mx-auto my-12 sm:my-20 px-4 sm:px-6 lg:px-8 bg-transparent">
        <button
          className="w-full text-left p-0 border-0 bg-transparent block cursor-pointer transition-transform duration-300 hover:scale-[1.01] active:scale-95 focus:outline-none"
          aria-label="Tải ứng dụng Xanh SM"
        >
          <img
            src="https://lh3.googleusercontent.com/d/13uuAqxYkdEpSIjhnnHuAtGlSdskSqDtk"
            alt="Tải ứng dụng Xanh SM"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-auto block aspect-[16/9] object-contain object-center rounded-[20px] sm:rounded-[32px] shadow-[0_18px_45px_rgba(15,23,42,0.08)]"
          />
        </button>
      </section>

      {/* 8. Contact Section */}
      <section id="contact-section" className="w-full max-w-[1280px] mx-auto mb-16 sm:mb-24 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[32px] p-8 sm:p-12 shadow-[0_12px_40px_rgba(15,23,42,0.06)] border border-[#F3F4F6] relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#00B1A7]/10 to-transparent rounded-bl-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-[#00B1A7]/5 to-transparent rounded-tr-full pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 relative z-10">
            {/* Contact Info */}
            <div>
              <h2 className="text-[28px] sm:text-[36px] font-extrabold text-[#111827] mb-4 leading-tight">
                Liên Hệ Với Chúng Tôi
              </h2>
              <p className="text-[16px] sm:text-[18px] text-[#6B7280] mb-10 leading-relaxed max-w-lg">
                Xanh SM luôn sẵn sàng lắng nghe và hỗ trợ bạn 24/7. Hãy liên hệ với chúng tôi để được tư vấn và giải đáp mọi thắc mắc.
              </p>
              
              <div className="space-y-6">
                {/* Address Card */}
                <div className="flex gap-5 items-start">
                  <div className="w-12 h-12 rounded-full bg-[#E6FFFB] text-[#00B1A7] flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-bold text-[#111827] mb-2">Trụ sở chính</h3>
                    <p className="text-[15px] text-[#6B7280] leading-relaxed">
                      Số 7, đường Bằng Lăng 1, Khu đô thị sinh thái Vinhomes Riverside, Phường Việt Hưng, Quận Long Biên, Thành phố Hà Nội, Việt Nam.
                    </p>
                  </div>
                </div>

                {/* Phone Card */}
                <div className="flex gap-5 items-start">
                  <div className="w-12 h-12 rounded-full bg-[#E6FFFB] text-[#00B1A7] flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-bold text-[#111827] mb-2">Đường dây nóng</h3>
                    <a href="tel:19002088" className="text-[16px] font-medium text-[#00B1A7] hover:underline">
                      1900 2088
                    </a>
                    <p className="text-[14px] text-[#6B7280] mt-1">Hỗ trợ 24/7, kể cả ngày lễ</p>
                  </div>
                </div>

                {/* Email Card */}
                <div className="flex gap-5 items-start">
                  <div className="w-12 h-12 rounded-full bg-[#E6FFFB] text-[#00B1A7] flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-bold text-[#111827] mb-2">Email</h3>
                    <a href="mailto:cskh@xanhsm.com" className="text-[16px] font-medium text-[#00B1A7] hover:underline">
                      cskh@xanhsm.com
                    </a>
                    <p className="text-[14px] text-[#6B7280] mt-1">Gửi mọi yêu cầu hỗ trợ qua email</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-[#F9FAFB] rounded-[24px] p-6 sm:p-8 border border-[#E5E7EB] relative overflow-hidden">
               <h3 className="text-[20px] font-bold text-[#111827] mb-6">Gửi yêu cầu cho chúng tôi</h3>

               <form 
                 className="space-y-5" 
                 action="https://formspree.io/f/xkoljvol" 
                 method="POST"
                 target="_blank"
                 onSubmit={(e) => {
                   // Let the form submit natively to the new tab, but reset it in this tab
                   const form = e.currentTarget;
                   setTimeout(() => form.reset(), 100);
                 }}
               >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fullName" className="block text-[14px] font-semibold text-[#374151] mb-2">Họ và tên</label>
                      <input type="text" id="fullName" name="name" className="w-full px-4 py-3 rounded-xl border border-[#D1D5DB] focus:outline-none focus:ring-2 focus:ring-[#00B1A7]/50 focus:border-[#00B1A7] transition-all bg-white" placeholder="Nguyễn Văn A" required />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-[14px] font-semibold text-[#374151] mb-2">Số điện thoại</label>
                      <input type="tel" id="phone" name="phone" className="w-full px-4 py-3 rounded-xl border border-[#D1D5DB] focus:outline-none focus:ring-2 focus:ring-[#00B1A7]/50 focus:border-[#00B1A7] transition-all bg-white" placeholder="0901234567" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-[14px] font-semibold text-[#374151] mb-2">Email</label>
                    <input type="email" id="email" name="email" className="w-full px-4 py-3 rounded-xl border border-[#D1D5DB] focus:outline-none focus:ring-2 focus:ring-[#00B1A7]/50 focus:border-[#00B1A7] transition-all bg-white" placeholder="email@example.com" required />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-[14px] font-semibold text-[#374151] mb-2">Nội dung</label>
                    <textarea id="message" name="message" rows={4} className="w-full px-4 py-3 rounded-xl border border-[#D1D5DB] focus:outline-none focus:ring-2 focus:ring-[#00B1A7]/50 focus:border-[#00B1A7] transition-all resize-none bg-white" placeholder="Nhập nội dung cần hỗ trợ..." required></textarea>
                  </div>
                  <button 
                    type="submit" 
                    className="w-full py-3.5 bg-[#00B1A7] text-white rounded-xl font-bold text-[16px] hover:bg-[#009f96] hover:shadow-lg hover:shadow-[#00B1A7]/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                  >
                    Gửi Thông Điệp
                  </button>
               </form>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
