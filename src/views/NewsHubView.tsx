import React, { useState, useRef } from 'react';
import { PageId } from '../types';
import { newsArticles, videosData } from '../data/news';
import { 
  Search, Clock, Tv, Newspaper, Play, Info
} from 'lucide-react';

interface NewsHubViewProps {
  setCurrentPage: (page: PageId) => void;
  initialTab?: 'news' | 'video';
}

type CategoryFilter = 'Tất cả' | 'Tin nổi bật' | 'Khuyến mãi' | 'Xe điện' | 'Công nghệ' | 'Môi trường' | 'Cộng đồng';

const getYoutubeEmbedUrl = (url: string) => {
  if (!url) return '';
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : url;
};

export default function NewsHubView({ setCurrentPage, initialTab = 'news' }: NewsHubViewProps) {
  // Navigation tabs state linked to global router via setCurrentPage
  const activeTab = initialTab;

  const handleTabChange = (tab: 'news' | 'video') => {
    setCurrentPage(tab as PageId);
    window.scrollTo({ top: 320, behavior: 'smooth' });
  };

  // -------------------------
  // 1. STATE FOR NEWS SECTION
  // -------------------------
  const [selectedNewsCategory, setSelectedNewsCategory] = useState<CategoryFilter>('Tất cả');
  const [newsSearchQuery, setNewsSearchQuery] = useState('');

  const newsCategories: CategoryFilter[] = [
    'Tất cả',
    'Tin nổi bật',
    'Khuyến mãi',
    'Xe điện',
    'Công nghệ',
    'Môi trường',
    'Cộng đồng',
  ];

  const filteredArticles = newsArticles.filter((art) => {
    const matchesCategory = selectedNewsCategory === 'Tất cả' || art.category === selectedNewsCategory;
    const matchesSearch =
      art.title.toLowerCase().includes(newsSearchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(newsSearchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // --------------------------
  // 2. STATE FOR VIDEO SECTION
  // --------------------------
  const [playingVideo] = useState(videosData[0]);
  const videoPlayerRef = useRef<HTMLVideoElement | null>(null);

  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="news-media-unified-hub" className="space-y-12 pb-20 text-slate-900">
      
      {/* 1. Master Header Banner (Impressive & Corporate) */}
      <section className="relative h-[48vh] flex items-center justify-center overflow-hidden rounded-[24px] lg:rounded-[32px] mx-4 sm:mx-6 lg:mx-8 mt-6 bg-gradient-to-br from-[#00B1A7] to-[#128a83]">
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
        <img
          src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1920&q=80"
          alt="News & Media Hub Banner"
          className="absolute inset-0 w-full h-full object-cover filter brightness-[0.4] select-none scale-102"
        />
        
        {/* Floating Ambient Brand Wings */}
        <div className="absolute top-[20%] right-[10%] w-64 h-64 bg-[#4DD8D0]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[10%] left-[5%] w-80 h-80 bg-[#FBCD48]/5 rounded-full blur-3xl animate-pulse"></div>

        <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#00B1A7]/30 text-white border border-white/20 text-[10px] font-mono uppercase tracking-widest">
            XANH SM MEDIA CENTER
          </span>
          <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-none drop-shadow">
            Tin Tức & Truyền Thông
          </h1>
          <p className="font-sans text-slate-200 text-xs sm:text-base max-w-2xl mx-auto font-light leading-relaxed drop-shadow-sm">
            Cổng thông tin chính thức của GSM. Cập nhật kịp thời chiến dịch trồng rừng xanh, các ưu đãi độc quyền, tư liệu hình ảnh chất lượng cao và thước phim TVC sống động.
          </p>
        </div>
      </section>

      {/* 2. Visual Tab Switcher Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-100 rounded-3xl p-3 flex flex-col md:flex-row justify-between items-center gap-4 shadow-sm">
          
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-center">
            {/* Tab 1: News */}
            <button
              onClick={() => handleTabChange('news')}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'news'
                  ? 'bg-[#00B1A7] text-white shadow-md shadow-[#00B1A7]/15 scale-[1.02]'
                  : 'text-slate-600 hover:text-[#00B1A7] hover:bg-slate-50'
              }`}
            >
              <Newspaper className="w-4 h-4" />
              <span>Tin tức & Sự kiện</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${activeTab === 'news' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                {newsArticles.length}
              </span>
            </button>



            {/* Tab 3: Video */}
            <button
              onClick={() => handleTabChange('video')}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'video'
                  ? 'bg-[#00B1A7] text-white shadow-md shadow-[#00B1A7]/15 scale-[1.02]'
                  : 'text-slate-600 hover:text-[#00B1A7] hover:bg-slate-50'
              }`}
            >
              <Tv className="w-4 h-4" />
              <span>Thư viện video</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${activeTab === 'video' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                {videosData.length}
              </span>
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-slate-400">
            <Info className="w-4 h-4 text-[#00B1A7]" />
            <span>Mọi thông tin đều được GSM kiểm duyệt chính thức</span>
          </div>

        </div>
      </section>

      {/* 3. Dynamic Tab Content Render */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ==================================== */}
        {/* TAB 1: NEWS & EVENTS                 */}
        {/* ==================================== */}
        {activeTab === 'news' && (
          <div className="space-y-10 animate-in fade-in duration-300">
            {/* Search and News Filters Row */}
            <div className="flex flex-col lg:flex-row justify-between items-center gap-4 border-b border-slate-100 pb-6">
              {/* Categories Scrollbar */}
              <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none">
                {newsCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedNewsCategory(cat)}
                    className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      selectedNewsCategory === cat
                        ? 'bg-[#00B1A7] text-white font-bold shadow-sm shadow-[#00B1A7]/10'
                        : 'bg-white text-slate-600 hover:text-[#00B1A7] border border-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search bar */}
              <div className="relative w-full lg:w-80 shrink-0">
                <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={newsSearchQuery}
                  onChange={(e) => setNewsSearchQuery(e.target.value)}
                  placeholder="Tìm kiếm tin bài viết..."
                  className="w-full bg-white border border-slate-200 focus:border-[#00B1A7] rounded-2xl pl-10 pr-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none shadow-sm"
                />
              </div>
            </div>

            {/* Articles Grid */}
            {filteredArticles.length === 0 ? (
              <div className="py-20 text-center space-y-3 bg-white rounded-3xl border border-slate-100">
                <span className="text-4xl block">🔍</span>
                <h4 className="font-display font-bold text-slate-600 text-sm">Không tìm thấy bài viết phù hợp</h4>
                <p className="text-xs text-slate-400">Hãy thử nhập từ khóa khác hoặc chuyển sang chuyên mục "Tất cả".</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[28px]">
                {filteredArticles.map((art) => (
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
            )}
          </div>
        )}



        {/* ==================================== */}
        {/* TAB 3: VIDEO CENTER                  */}
        {/* ==================================== */}
        {activeTab === 'video' && (
          <div className="space-y-12 animate-in fade-in duration-300">
            
            {/* Theatre mode active player */}
            <div id="theatre-mode-player" className="bg-white border border-slate-100 rounded-[24px] lg:rounded-[32px] overflow-hidden shadow-md p-4 sm:p-6 space-y-4 max-w-5xl mx-auto">
              <span className="text-[9px] font-mono text-[#00B1A7] font-bold uppercase tracking-widest block flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping"></span>
                ĐANG PHÁT (THEATRE MODE PLAYER)
              </span>
              
              <div className="relative aspect-video bg-black rounded-2xl overflow-hidden border border-slate-100 shadow-inner">
                {playingVideo.videoUrl.includes('youtube.com') || playingVideo.videoUrl.includes('youtu.be') ? (
                  <iframe
                    src={`${getYoutubeEmbedUrl(playingVideo.videoUrl)}?autoplay=1`}
                    title={playingVideo.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full"
                  />
                ) : (
                  <video
                    ref={videoPlayerRef}
                    src={playingVideo.videoUrl}
                    controls
                    poster={playingVideo.thumbnail}
                    className="w-full h-full object-cover"
                    autoPlay={false}
                    muted={false}
                  />
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-t border-slate-50 pt-4 mt-2">
                <div>
                  <span className="bg-[#00B1A7]/10 text-[#00B1A7] font-mono text-[9px] font-bold px-2.5 py-1 rounded uppercase tracking-wider">
                    Chuyên mục: {playingVideo.category.toUpperCase()}
                  </span>
                  <h3 className="font-display font-black text-base sm:text-lg text-slate-900 mt-2">
                    {playingVideo.title}
                  </h3>
                </div>
                <div className="flex gap-4 text-xs text-slate-500 font-mono shrink-0 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-[#00B1A7]" /> Thời lượng: {playingVideo.duration}
                  </span>
                </div>
              </div>
            </div>

          </div>
        )}

      </section>

    </div>
  );
}
