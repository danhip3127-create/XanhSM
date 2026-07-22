import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown, Leaf, Info, Smartphone, ArrowRight, Sparkles } from 'lucide-react';
import { PageId } from '../types';
import { getStickerById } from '../components/ServiceStickers';

interface HeaderProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
}

export default function Header({ currentPage, setCurrentPage }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeMobileSubmenu, setActiveMobileSubmenu] = useState<string | null>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setActiveDropdown('categories');
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150); // 150ms delay to prevent flickering
  };

  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    setIsOpen(false);
    setActiveDropdown(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToContact = () => {
    setIsOpen(false);
    setActiveDropdown(null);
    setCurrentPage('contact' as any); // Type cast for 'contact' since it might not be in PageId
    
    // Allow React to re-render to HomeView (if we were on another page) before scrolling
    setTimeout(() => {
      const contactSection = document.getElementById('contact-section');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        const footerElement = document.getElementById('corporate-footer');
        if (footerElement) {
          footerElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, 150);
  };

  const servicesList = [
    { id: 'services-taxi', name: 'Green SM Taxi', desc: 'Hành trình êm ái, 100% xe ô tô điện VinFast 5 sao.', customImage: 'https://lh3.googleusercontent.com/d/1AUXoiTS1CPOUhyx3Y9ni90aU5yXiqj3l' },
    { id: 'services-luxury', name: 'Green SM Luxury', desc: 'Trải nghiệm thượng lưu cùng SUV điện VF 8, VF 9.', customImage: 'https://lh3.googleusercontent.com/d/10OQWKHULaSixwUIysjAbiilCgk7fRoDe' },
    { id: 'services-bike', name: 'Green SM Bike', desc: 'Di chuyển linh hoạt bằng xe máy điện Feliz S thông minh.', customImage: 'https://lh3.googleusercontent.com/d/1mqua5bZkvwDTKFVn2QD-4xoNbH1v6Tav' },
    { id: 'services-express', name: 'Green Express', desc: 'Giao hàng siêu tốc bằng Feliz S hoặc xe bán tải điện.', customImage: 'https://lh3.googleusercontent.com/d/1Ieccvx5lYLaDUZfoVrtrRK9j7FaH9mz2' },
  ] as const;

  const upcomingList = [
    { id: 'upcoming-pooling', name: 'Green Pooling', desc: 'Ghép chuyến taxi điện thông minh tối ưu bằng AI, tiết kiệm 45%.', status: 'Dịch vụ thử nghiệm', customImage: 'https://lh3.googleusercontent.com/d/1kemcZCp9PLk92GWarqzK7TZPF0Oe6-b9' },
    { id: 'upcoming-togo', name: 'Green To-Go', desc: 'Thuê xe điện tự lái linh hoạt qua ứng dụng di động.', status: 'Dịch vụ thử nghiệm', customImage: 'https://lh3.googleusercontent.com/d/13DCHpnVotaTNK8I9Owj0iP5uUB1sBgVa' },
    { id: 'upcoming-campus', name: 'Green Campus', desc: 'Học đường xanh đưa đón học sinh bằng xe VinBus điện an toàn.', status: 'Dịch vụ thử nghiệm', customImage: 'https://lh3.googleusercontent.com/d/1Q8kUo5X0EzmpWUfrHP_3rf6YusiKpeqc' },
    { id: 'upcoming-weekend', name: 'Green Weekend', desc: 'Tour dã ngoại ngoại ô trọn gói cuối tuần cho cả gia đình.', status: 'Dịch vụ thử nghiệm', customImage: 'https://lh3.googleusercontent.com/d/10AqgyBvcXY77_9YGotaoVfQQvHVtTjOA' },
    { id: 'upcoming-weather', name: 'Green Dự báo thời tiết', desc: 'Tính năng dự báo thời tiết giúp người dùng chủ động hơn trước mỗi chuyến đi.', status: 'Dịch vụ thử nghiệm', customImage: 'https://lh3.googleusercontent.com/d/1MsMZ98G4r5FvCX3vQZek-vzF2vudXvvH' },
    { id: 'upcoming-ai-scheduler', name: 'Green AI xếp lịch & thông báo', desc: 'Trợ lý AI giúp sắp xếp lịch trình, lên kế hoạch di chuyển và thông báo nhắc nhở.', status: 'Dịch vụ thử nghiệm', customImage: 'https://lh3.googleusercontent.com/d/1rVu3L1UDSkAcdJIwk8llSS00G24qYplj' },
  ] as const;

  const isCategoryActive = [
    'services-taxi', 'services-luxury', 'services-bike', 'services-express',
    'upcoming-pooling', 'upcoming-togo', 'upcoming-campus', 'upcoming-weekend',
    'upcoming-weather', 'upcoming-ai-scheduler', 'roadmap'
  ].includes(currentPage);

  return (
    <header
      id="header-navigation"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 text-slate-900 backdrop-blur-md border-b border-slate-200/60 shadow-md py-3'
          : 'bg-white/80 text-slate-900 backdrop-blur-sm border-b border-slate-100 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center gap-4">
        {/* Brand Logo - Designed as Xanh SM wing/V emblem (180px–220px) */}
        <div
          id="brand-logo"
          onClick={() => navigateTo('home')}
          className="flex-shrink-0 flex items-center cursor-pointer group transition-all duration-300 w-[180px] sm:w-[210px] logo-shine px-2 py-1"
        >
          <svg
            viewBox="0 0 210 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto select-none"
          >
            {/* Minimalist Wing / "V" Emblem */}
            <path
              d="M 6 10 L 22 36 L 38 10"
              stroke="#00B1A7"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="group-hover:-translate-y-[1px] transition-transform duration-300"
            />
            <path
              d="M 14 16 L 22 29 L 30 16"
              stroke="#FBCD48"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="group-hover:translate-y-[1px] transition-transform duration-300"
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

        {/* Desktop Navigation - Centered dynamically */}
        <nav id="desktop-nav" className="hidden lg:flex flex-1 justify-center items-center gap-6 xl:gap-8">
          <button
            onClick={() => navigateTo('home')}
            className={`relative font-sans text-sm font-semibold transition-all duration-200 cursor-pointer py-1.5 active:scale-95 ${
              currentPage === 'home' 
                ? 'text-[#00B1A7] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#00B1A7]' 
                : 'text-slate-600 hover:text-[#00B1A7] after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[2px] after:bg-[#00B1A7]/50 after:transition-all after:duration-300'
            }`}
          >
            Trang Chủ
          </button>

          {/* Unified Danh mục Mega Menu */}
          <div
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button
              className={`relative flex items-center gap-1 font-sans text-sm font-semibold transition-all duration-200 cursor-pointer py-1.5 active:scale-95 ${
                isCategoryActive || activeDropdown === 'categories' 
                  ? 'text-[#00B1A7] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#00B1A7]' 
                  : 'text-slate-600 hover:text-[#00B1A7] after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[2px] after:bg-[#00B1A7]/50 after:transition-all after:duration-300'
              }`}
            >
              Dịch Vụ <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'categories' ? 'rotate-180' : ''}`} />
            </button>

            {/* Mega Menu Dropdown */}
            {activeDropdown === 'categories' && (
              <div
                className="absolute top-full left-1/2 -translate-x-1/2 w-[85vw] max-w-6xl bg-white/98 border border-slate-200/70 rounded-[24px] shadow-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-top-4 duration-300 mt-1.5 z-50 text-slate-800 backdrop-blur-md"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                {/* Column 1: Dịch vụ hiện tại */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 pb-2">
                    <span className="w-10 h-10 flex items-center justify-center rounded-[12px] bg-[#EAF8F6] text-[#00B1A7]">
                      <Sparkles className="w-5 h-5" />
                    </span>
                    <h3 className="font-sans font-extrabold text-[14px] text-slate-900 tracking-widest uppercase">
                      Dịch vụ hiện tại
                    </h3>
                  </div>
                  <div className="grid grid-cols-2 gap-2 max-h-[360px] overflow-y-auto pr-1 scrollbar-thin">
                    {servicesList.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => navigateTo(item.id)}
                        className="group/item flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-all cursor-pointer active:scale-95 h-[76px]"
                      >
                        <div className={`w-10 h-10 shrink-0 flex items-center justify-center transition-all ${('customImage' in item && item.customImage) ? 'bg-transparent overflow-visible' : 'bg-transparent overflow-visible'}`}>
                          {('customImage' in item && item.customImage) ? (
                            <img src={item.customImage} alt={item.name} className="w-full h-full object-cover scale-[1.35] rounded-xl" />
                          ) : ('hasNoImage' in item && item.hasNoImage) ? (
                            <div className="image-placeholder !w-full !h-full !border-dashed !border-slate-300 !bg-slate-100 !rounded-md"></div>
                          ) : (
                            <div className="w-[80px] h-[80px] origin-center scale-[0.5] flex-shrink-0 flex items-center justify-center">
                              {getStickerById(item.id, "w-full h-full pointer-events-none")}
                            </div>
                          )}
                        </div>
                        <div className="space-y-0.5 min-w-0 flex-1">
                          <h4 className="font-sans font-bold text-xs text-slate-950 group-hover/item:text-[#00B1A7] transition-colors truncate">
                            {item.name}
                          </h4>
                          <p className="font-sans text-[10px] text-slate-400 line-clamp-1 group-hover/item:text-slate-500 leading-normal">
                            {item.desc}
                          </p>
                          <span className="inline-flex items-center gap-0.5 text-[9px] text-[#00B1A7] font-bold opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-0.5 transition-all duration-200">
                            Xem chi tiết <ArrowRight className="w-2.5 h-2.5" />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Column 2: Dịch vụ thử nghiệm */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 pb-2">
                    <span className="w-10 h-10 flex items-center justify-center rounded-[12px] bg-[#EAF8F6] text-[#00B1A7]">
                      <Leaf className="w-5 h-5" />
                    </span>
                    <h3 className="font-sans font-extrabold text-[14px] text-slate-900 tracking-widest uppercase">
                      Dịch vụ thử nghiệm
                    </h3>
                  </div>
                  <div className="grid grid-cols-2 gap-2 max-h-[360px] overflow-y-auto pr-1 scrollbar-thin">
                    {upcomingList.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => navigateTo(item.id)}
                        className="group/item flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-all cursor-pointer active:scale-95 h-[76px]"
                      >
                        <div className={`w-10 h-10 shrink-0 flex items-center justify-center transition-all ${('customImage' in item && item.customImage) ? 'bg-transparent overflow-visible' : 'bg-transparent overflow-visible'}`}>
                          {('customImage' in item && item.customImage) ? (
                            <img src={item.customImage} alt={item.name} className={`w-full h-full object-cover ${['upcoming-weather', 'upcoming-ai-scheduler'].includes(item.id) ? 'scale-[1.22] rounded-[10px] shadow-sm' : 'scale-[1.65] rounded-xl'}`} />
                          ) : ('hasNoImage' in item && item.hasNoImage) ? (
                            <div className="image-placeholder !w-full !h-full !border-dashed !border-slate-300 !bg-slate-100 !rounded-md"></div>
                          ) : (
                            <div className="w-[80px] h-[80px] origin-center scale-[0.5] flex-shrink-0 flex items-center justify-center">
                              {getStickerById(item.id, "w-full h-full pointer-events-none")}
                            </div>
                          )}
                        </div>
                        <div className="space-y-0.5 min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 justify-between">
                            <h4 className="font-sans font-bold text-xs text-slate-950 group-hover/item:text-[#00B1A7] transition-colors truncate">
                              {item.name}
                            </h4>
                            <span className="text-[8px] font-mono font-bold px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200/60 shrink-0 transform scale-90">
                              Thử nghiệm
                            </span>
                          </div>
                          <p className="font-sans text-[10px] text-slate-400 line-clamp-1 group-hover/item:text-slate-500 leading-normal">
                            {item.desc}
                          </p>
                          <div className="flex items-center justify-between pt-0.5">
                            <span className="text-[8px] font-mono text-slate-400 font-medium">{item.status}</span>
                            <span className="inline-flex items-center gap-0.5 text-[9px] text-[#00B1A7] font-bold opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-0.5 transition-all duration-200">
                              Tìm hiểu <ArrowRight className="w-2.5 h-2.5" />
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => navigateTo('news')}
            className={`relative font-sans text-sm font-semibold transition-all duration-200 cursor-pointer py-1.5 active:scale-95 ${
              ['news', 'gallery', 'video'].includes(currentPage) || currentPage.startsWith('news-') 
                ? 'text-[#00B1A7] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#00B1A7]' 
                : 'text-slate-600 hover:text-[#00B1A7] after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[2px] after:bg-[#00B1A7]/50 after:transition-all after:duration-300'
            }`}
          >
            Tin Tức
          </button>

          <button
            onClick={() => navigateTo('about')}
            className={`relative font-sans text-sm font-semibold transition-all duration-200 cursor-pointer py-1.5 active:scale-95 ${
              currentPage === 'about' 
                ? 'text-[#00B1A7] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#00B1A7]' 
                : 'text-slate-600 hover:text-[#00B1A7] after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[2px] after:bg-[#00B1A7]/50 after:transition-all after:duration-300'
            }`}
          >
            Giới Thiệu
          </button>

          <button
            onClick={scrollToContact}
            className={`relative font-sans text-sm font-semibold transition-all duration-200 cursor-pointer py-1.5 active:scale-95 ${
              currentPage === 'contact' 
                ? 'text-[#00B1A7] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#00B1A7]' 
                : 'text-slate-600 hover:text-[#00B1A7] after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[2px] after:bg-[#00B1A7]/50 after:transition-all after:duration-300'
            }`}
          >
            Liên Hệ
          </button>
        </nav>

        {/* Empty Spacer to balance the layout and keep navigation centered */}
        <div className="hidden lg:block flex-shrink-0 w-[180px] sm:w-[210px]"></div>

        {/* Mobile Menu Button */}
        <button
          id="mobile-menu-btn"
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-slate-600 hover:text-slate-900 p-2"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Accordion */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 px-4 py-6 max-h-[85vh] overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-4">
            <button
              onClick={() => navigateTo('home')}
              className={`text-left font-sans text-base font-semibold py-2 px-3 rounded-xl transition-all duration-200 active:scale-95 active:bg-[#00B1A7]/5 ${
                currentPage === 'home' ? 'text-[#00B1A7] bg-[#00B1A7]/5' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Trang Chủ
            </button>

            {/* Mobile "Danh mục" Collapsible Accordion */}
            <div>
              <button
                onClick={() => setActiveMobileSubmenu(activeMobileSubmenu === 'categories' ? null : 'categories')}
                className={`w-full flex items-center justify-between text-left font-sans text-base font-semibold py-2 px-3 rounded-xl transition-all duration-200 active:scale-95 active:bg-[#00B1A7]/5 ${
                  isCategoryActive ? 'text-[#00B1A7] bg-[#00B1A7]/5' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>Dịch Vụ</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeMobileSubmenu === 'categories' ? 'rotate-180' : ''}`} />
              </button>

              {activeMobileSubmenu === 'categories' && (
                <div className="pl-3 border-l-2 border-[#00B1A7]/20 flex flex-col gap-4 mt-2 py-1 bg-slate-50/50 rounded-r-xl p-3">
                  {/* Nhóm 1: Dịch vụ hiện tại */}
                  <div>
                    <p className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-2">Dịch vụ hiện tại</p>
                    <div className="flex flex-col gap-2">
                      {servicesList.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => navigateTo(item.id)}
                          className={`text-left text-xs py-1.5 px-2 rounded-lg font-medium flex items-center gap-2 active:scale-95 transition-transform ${
                            currentPage === item.id ? 'text-[#00B1A7] bg-slate-100/50' : 'text-slate-600 hover:bg-slate-100/50'
                          }`}
                        >
                          <span className={`w-5 h-5 flex items-center justify-center ${('customImage' in item && item.customImage) ? 'bg-transparent overflow-visible' : 'bg-transparent overflow-visible'}`}>
                            {('customImage' in item && item.customImage) ? (
                              <img src={item.customImage} alt={item.name} className="w-full h-full object-cover scale-[1.35] rounded-md" />
                            ) : ('hasNoImage' in item && item.hasNoImage) ? (
                              <div className="image-placeholder !w-full !h-full !border-dashed !border-slate-300 !bg-slate-100 !rounded"></div>
                            ) : (
                              <div className="w-[40px] h-[40px] origin-center scale-[0.5] flex-shrink-0 flex items-center justify-center">
                                {getStickerById(item.id, "w-full h-full pointer-events-none")}
                              </div>
                            )}
                          </span>
                          <span>{item.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Nhóm 2: Dịch vụ thử nghiệm */}
                  <div>
                    <p className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-2">Dịch vụ thử nghiệm</p>
                    <div className="flex flex-col gap-2">
                      {upcomingList.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => navigateTo(item.id)}
                          className={`text-left text-xs py-1.5 px-2 rounded-lg font-medium flex items-center justify-between gap-2 active:scale-95 transition-transform ${
                            currentPage === item.id ? 'text-[#00B1A7] bg-slate-100/50' : 'text-slate-600 hover:bg-slate-100/50'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className={`w-5 h-5 flex items-center justify-center ${('customImage' in item && item.customImage) ? 'bg-transparent overflow-visible' : 'bg-transparent overflow-visible'}`}>
                              {('customImage' in item && item.customImage) ? (
                                <img src={item.customImage} alt={item.name} className={`w-full h-full object-cover ${['upcoming-weather', 'upcoming-ai-scheduler'].includes(item.id) ? 'scale-[1.22] rounded-[6px] shadow-sm' : 'scale-[1.65] rounded-md'}`} />
                              ) : ('hasNoImage' in item && item.hasNoImage) ? (
                                <div className="image-placeholder !w-full !h-full !border-dashed !border-slate-300 !bg-slate-100 !rounded"></div>
                              ) : (
                                <div className="w-[40px] h-[40px] origin-center scale-[0.5] flex-shrink-0 flex items-center justify-center">
                                  {getStickerById(item.id, "w-full h-full pointer-events-none")}
                                </div>
                              )}
                            </span>
                            <span>{item.name}</span>
                          </div>
                          <span className="text-[8px] font-mono font-bold px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 scale-90">
                            {item.status}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => navigateTo('news')}
              className={`text-left font-sans text-base font-semibold py-2 px-3 rounded-xl transition-all duration-200 active:scale-95 active:bg-[#00B1A7]/5 ${
                ['news', 'gallery', 'video'].includes(currentPage) ? 'text-[#00B1A7] bg-[#00B1A7]/5' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Tin Tức
            </button>

            <button
              onClick={() => navigateTo('about')}
              className={`text-left font-sans text-base font-semibold py-2 px-3 rounded-xl transition-all duration-200 active:scale-95 active:bg-[#00B1A7]/5 ${
                currentPage === 'about' ? 'text-[#00B1A7] bg-[#00B1A7]/5' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Giới Thiệu Doanh Nghiệp
            </button>

            <button
              onClick={scrollToContact}
              className={`text-left font-sans text-base font-semibold py-2 px-3 rounded-xl transition-all duration-200 active:scale-95 active:bg-[#00B1A7]/5 ${
                currentPage === 'contact' ? 'text-[#00B1A7] bg-[#00B1A7]/5' : 'text-slate-700 hover:text-[#00B1A7] hover:bg-slate-50'
              }`}
            >
              Liên Hệ
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
