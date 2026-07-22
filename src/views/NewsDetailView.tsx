import React, { useState } from 'react';
import { NewsArticle, PageId } from '../types';
import { ArrowLeft, Calendar, Clock, Share2, Check } from 'lucide-react';
import { newsArticles } from '../data/news';

interface NewsDetailViewProps {
  article: NewsArticle;
  setCurrentPage: (page: PageId) => void;
}

export default function NewsDetailView({ article, setCurrentPage }: NewsDetailViewProps) {
  const [copied, setCopied] = useState(false);

  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShareClick = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Get other 3 articles for recommended list
  const recommended = newsArticles.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <div id={`news-detail-container-${article.id}`} className="py-24 space-y-16 text-slate-900">
      
      {/* 1. Header Navigation */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <button
          onClick={() => navigateTo('news')}
          className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-emerald-600 font-semibold group transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Quay lại Trung tâm tin tức
        </button>
      </div>

      {/* 2. Article Meta & Title */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
        <span className="bg-emerald-50 border border-emerald-100 text-emerald-800 text-[9px] font-mono font-bold px-3 py-1 rounded-full uppercase tracking-widest">
          {article.category}
        </span>
        <h1 className="font-display font-black text-2xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
          {article.title}
        </h1>
        
        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-slate-100 py-4 text-xs text-slate-500 font-mono">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Calendar className="w-4 h-4 text-emerald-600" /> {article.date}</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-emerald-600" /> {article.readTime}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleShareClick}
              className="hover:text-emerald-600 transition-colors flex items-center gap-1.5 cursor-pointer font-bold text-[11px]"
              title="Chia sẻ bài viết"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-600">Đã sao chép!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  <span>Chia sẻ</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* 3. Hero Article Image */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-80 sm:h-[450px] object-cover rounded-3xl border border-slate-100 shadow-sm"
        />
      </div>

      {/* 4. Article content body */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Main Text */}
        <div className="lg:col-span-3 space-y-6">
          <p className="text-sm font-semibold text-slate-700 leading-relaxed font-sans border-l-2 border-emerald-600 pl-4 py-1 italic">
            "{article.summary}"
          </p>
          
          <div className="space-y-5 text-slate-600 text-xs sm:text-sm font-normal leading-relaxed font-sans">
            {article.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Copyright notice */}
          <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl text-[10px] text-slate-500 italic mt-8">
            Bài viết chính thức được biên soạn bởi Ban Truyền thông Tổng hợp, Công ty Cổ phần Di chuyển Xanh và Thông minh GSM. Vui lòng ghi rõ nguồn khi trích dẫn tài liệu.
          </div>
        </div>

        {/* Sidebar Recommended list */}
        <div className="lg:col-span-1 space-y-6">
          <h4 className="font-display font-bold text-xs text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-2">
            Đọc tiếp tin mới
          </h4>
          
          <div className="space-y-4">
            {recommended.map((rec) => (
              <div
                key={rec.id}
                onClick={() => navigateTo(rec.id)}
                className="group cursor-pointer space-y-2 border-b border-slate-100 pb-4"
              >
                <img
                  src={rec.image}
                  alt={rec.title}
                  className="w-full h-24 object-cover rounded-xl"
                />
                <span className="text-[9px] text-emerald-600 font-mono block">{rec.category}</span>
                <h5 className="text-[11px] font-bold text-slate-800 group-hover:text-emerald-600 line-clamp-2 leading-snug transition-colors">
                  {rec.title}
                </h5>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
