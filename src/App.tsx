import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PageId } from './types';

// Components
import Header from './components/Header';
import Footer from './components/Footer';

// Data
import { servicesData } from './data/services';
import { upcomingServicesData } from './data/upcoming';
import { campaignsData } from './data/campaigns';
import { newsArticles } from './data/news';

// Views
import HomeView from './views/HomeView';
import ServiceDetailView from './views/ServiceDetailView';
import UpcomingDetailView from './views/UpcomingDetailView';
import CampaignDetailView from './views/CampaignDetailView';
import NewsHubView from './views/NewsHubView';
import NewsDetailView from './views/NewsDetailView';
import RoadmapView from './views/RoadmapView';
import AboutView from './views/AboutView';
import DownloadView from './views/DownloadView';
import LeafEffect from './components/LeafEffect';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [isDownloadModalActive, setIsDownloadModalActive] = useState(false);

  // Global click listener to intercept any "Tải ứng dụng", "Tải app", "App Store", "Google Play" button/link clicks
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const clickable = target.closest('a, button');
      if (!clickable) return;

      const text = (clickable.textContent || '').trim().toLowerCase();
      const ariaLabel = (clickable.getAttribute('aria-label') || '').trim().toLowerCase();
      const alt = (clickable.querySelector('img')?.getAttribute('alt') || '').trim().toLowerCase();
      const href = clickable.getAttribute('href');

      if (
        text.includes('tải ứng dụng') ||
        text.includes('tải app') ||
        text.includes('app store') ||
        text.includes('google play') ||
        ariaLabel.includes('tải ứng dụng') ||
        ariaLabel.includes('tải app') ||
        alt.includes('tải ứng dụng') ||
        alt.includes('tải app') ||
        href === '#appstore' ||
        href === '#download'
      ) {
        // Prevent default actions like navigation or opening blank pages
        e.preventDefault();
        e.stopPropagation();
        setIsDownloadModalActive(true);
      }
    };

    document.addEventListener('click', handleGlobalClick, true); // use capture to intercept first
    return () => {
      document.removeEventListener('click', handleGlobalClick, true);
    };
  }, []);

  // Sync body scroll bar lock with modal state
  useEffect(() => {
    if (isDownloadModalActive) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isDownloadModalActive]);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsDownloadModalActive(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Main routing controller
  const renderActiveView = () => {
    // 1. Home Page
    if (currentPage === 'home') {
      return <HomeView setCurrentPage={setCurrentPage} />;
    }

    // 2. Services Pages
    if (currentPage.startsWith('services-')) {
      const match = servicesData.find((s) => s.id === currentPage);
      if (match) {
        return <ServiceDetailView service={match} setCurrentPage={setCurrentPage} />;
      }
    }

    // 3. Upcoming Pages
    if (currentPage.startsWith('upcoming-')) {
      const match = upcomingServicesData.find((u) => u.id === currentPage);
      if (match) {
        return <UpcomingDetailView service={match} setCurrentPage={setCurrentPage} />;
      }
    }

    // 4. Campaigns Pages
    if (currentPage.startsWith('campaigns-')) {
      const match = campaignsData.find((c) => c.id === currentPage);
      if (match) {
        return <CampaignDetailView campaign={match} setCurrentPage={setCurrentPage} />;
      }
    }

    // 5. News Detail Pages
    if (currentPage.startsWith('news-')) {
      const match = newsArticles.find((a) => a.id === currentPage);
      if (match) {
        return <NewsDetailView article={match} setCurrentPage={setCurrentPage} />;
      }
    }

    // 6. News & Media Center Hub
    if (currentPage === 'news') {
      return <NewsHubView setCurrentPage={setCurrentPage} initialTab="news" />;
    }

    // 7. Gallery Center (now mapped to news)
    if (currentPage === 'gallery') {
      return <NewsHubView setCurrentPage={setCurrentPage} initialTab="news" />;
    }

    // 8. Video Center
    if (currentPage === 'video') {
      return <NewsHubView setCurrentPage={setCurrentPage} initialTab="video" />;
    }

    // 9. Roadmap Center
    if (currentPage === 'roadmap') {
      return <RoadmapView setCurrentPage={setCurrentPage} />;
    }

    // 10. About Corporate
    if (currentPage === 'about') {
      return <AboutView setCurrentPage={setCurrentPage} />;
    }

    // 11. Download Landing
    if (currentPage === 'download') {
      return <DownloadView setCurrentPage={setCurrentPage} />;
    }

    // Fallback default
    return <HomeView setCurrentPage={setCurrentPage} />;
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-slate-900 font-sans flex flex-col justify-between selection:bg-emerald-600 selection:text-white">
      <LeafEffect />
      
      {/* Sticky Header Navigation */}
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main Container with smooth exit/entrance viewport transitions */}
      <main className="flex-grow pt-[88px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage === 'contact' ? 'home' : currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Corporate Sitemap Footer */}
      <Footer setCurrentPage={setCurrentPage} />

      {/* App Download Poster Modal */}
      <div 
        className={`app-modal ${isDownloadModalActive ? 'active' : ''}`} 
        id="appDownloadModal"
      >
        <div 
          className="app-modal-backdrop" 
          onClick={() => setIsDownloadModalActive(false)}
        ></div>

        <div className="app-modal-content">
          <button 
            className="app-modal-close" 
            aria-label="Đóng popup"
            onClick={() => setIsDownloadModalActive(false)}
          >
            &times;
          </button>

          <img 
            src="https://lh3.googleusercontent.com/d/1ojvJlBLlbZdCZ3p6prLufflsC1YG7ts7"
            alt="Tải ứng dụng Xanh SM"
            className="app-modal-image"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </div>
  );
}
