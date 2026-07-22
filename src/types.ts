/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId =
  | 'home'
  | 'services-taxi'
  | 'services-luxury'
  | 'services-bike'
  | 'services-express'
  | 'services-airport'
  | 'services-corporate'
  | 'services-family'
  | 'upcoming-pooling'
  | 'upcoming-togo'
  | 'upcoming-campus'
  | 'upcoming-weekend'
  | 'upcoming-weather'
  | 'upcoming-ai-scheduler'
  | 'campaigns-footprint'
  | 'campaigns-ride-save'
  | 'campaigns-earth-day'
  | 'campaigns-student'
  | 'news'
  | 'news-detail-1'
  | 'news-detail-2'
  | 'news-detail-3'
  | 'news-detail-4'
  | 'gallery'
  | 'video'
  | 'roadmap'
  | 'about'
  | 'contact'
  | 'download';

export interface ServiceDetail {
  id: PageId;
  name: string;
  tagline: string;
  heroImage: string;
  videoUrl: string;
  intro: string;
  highlights: string[];
  features: { title: string; desc: string; icon: string }[];
  process: { step: number; title: string; desc: string }[];
  areas: string[];
  pricing: { title: string; price: string; unit: string; details: string[] }[];
  faqs: { q: string; a: string }[];
  reviews: { name: string; rating: number; comment: string; avatar: string }[];
}

export interface UpcomingService {
  id: PageId;
  name: string;
  status: 'Đang phát triển' | 'Sắp ra mắt' | 'Thử nghiệm' | 'Dịch vụ thử nghiệm';
  launchDate: string;
  tagline: string;
  heroImage: string;
  intro: string;
  features: { title: string; desc: string }[];
  aiSimulationTitle?: string;
  aiSimulationDesc?: string;
  faqs: { q: string; a: string }[];
}

export interface CampaignDetail {
  id: PageId;
  name: string;
  tagline: string;
  heroImage: string;
  intro: string;
  timeline: string;
  rules: string[];
  rewards: { title: string; cost: string; image: string }[];
  newsRelated: { id: PageId; title: string; summary: string; image: string }[];
}

export interface NewsArticle {
  id: PageId;
  title: string;
  category: string;
  date: string;
  summary: string;
  content: string[];
  image: string;
  readTime: string;
  source?: string;
  url?: string;
}

export interface GalleryItem {
  id: number;
  category: 'taxi' | 'bike' | 'luxury' | 'express' | 'campaign' | 'event' | 'ev' | 'customer';
  title: string;
  image: string;
}

export interface VideoItem {
  id: number;
  category: 'tvc' | 'guide' | 'intro' | 'bts' | 'event';
  title: string;
  thumbnail: string;
  videoUrl: string;
  duration: string;
}
