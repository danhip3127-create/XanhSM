import React from 'react';
import { X, ChevronLeft, ChevronRight, Download } from 'lucide-react';

interface LightboxProps {
  images: { id: number; title: string; image: string }[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({ images, currentIndex, onClose, onPrev, onNext }: LightboxProps) {
  const currentImage = images[currentIndex];
  if (!currentImage) return null;

  return (
    <div id="lightbox-overlay" className="fixed inset-0 z-50 bg-slate-950/98 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6 select-none animate-in fade-in duration-300">
      
      {/* Header controls */}
      <div className="flex justify-between items-center w-full max-w-7xl mx-auto">
        <div>
          <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block">Thư Viện Xanh SM</span>
          <h5 className="text-sm font-semibold text-white truncate max-w-xs sm:max-w-md">{currentImage.title}</h5>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={currentImage.image}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors"
            title="Mở ảnh trong tab mới"
          >
            <Download className="w-5 h-5" />
          </a>
          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors"
            title="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Image Stage */}
      <div className="relative flex items-center justify-center flex-1 my-4 max-w-7xl mx-auto w-full">
        {/* Prev button */}
        <button
          onClick={onPrev}
          className="absolute left-2 sm:left-4 z-10 p-3 rounded-full bg-slate-900/80 border border-slate-800 text-slate-200 hover:text-white transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* The Image */}
        <img
          src={currentImage.image}
          alt={currentImage.title}
          className="max-h-[70vh] max-w-full rounded-2xl border border-slate-800 shadow-2xl object-contain animate-in zoom-in-95 duration-200"
        />

        {/* Next button */}
        <button
          onClick={onNext}
          className="absolute right-2 sm:right-4 z-10 p-3 rounded-full bg-slate-900/80 border border-slate-800 text-slate-200 hover:text-white transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Bottom info */}
      <div className="text-center w-full max-w-7xl mx-auto border-t border-slate-900 pt-4 flex flex-col sm:flex-row justify-between items-center gap-2">
        <span className="text-xs text-slate-400 font-mono">
          Hình ảnh {currentIndex + 1} / {images.length}
        </span>
        <span className="text-[10px] text-slate-500 italic">
          *Bản quyền hình ảnh thuộc về Công ty Cổ phần Di chuyển Xanh và Thông minh GSM.
        </span>
      </div>
    </div>
  );
}
