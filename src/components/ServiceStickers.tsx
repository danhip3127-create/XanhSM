import React from 'react';
import { Sparkles, Award, Zap, Shield, Key, Share2, GraduationCap, Building, Star, Car } from 'lucide-react';

interface StickerProps {
  className?: string;
  delayClass?: string;
}

// Direct URL for the premium 3D Claymorphic vehicle image provided by the user
const VEHICLE_IMAGE_URL = 'https://lh3.googleusercontent.com/d/1Vxc5i3aOOMyeqUw11K77lKHliRP8F3qQ';

// Reusable Premium 3D Claymorphic Card component
// Styles are designed to emulate cute Blender/Figma 3D toy-like illustrations:
// - Soft, rounded corners
// - Matte/glossy plastic texture with smooth lighting highlights
// - Realistic ambient occlusion underneath
// - Multi-layered 3D depth shadows
function ClaymorphicCard({
  className = '',
  delayClass = '',
  badgeText,
  badgeBg = 'bg-[#FBCD48] text-slate-900',
  badgeIcon: BadgeIcon,
  gradientFrom = 'from-[#00E5D5]',
  gradientTo = 'to-[#006E68]',
  glowColor = 'shadow-[#00B1A7]/30',
  imgTransform = 'scale-100',
  imageSrc = VEHICLE_IMAGE_URL,
  children,
}: {
  className?: string;
  delayClass?: string;
  badgeText: string;
  badgeBg?: string;
  badgeIcon?: React.ComponentType<any>;
  gradientFrom?: string;
  gradientTo?: string;
  glowColor?: string;
  imgTransform?: string;
  imageSrc?: string;
  children?: React.ReactNode;
}) {
  return (
    <div id={`sticker-card-${badgeText.toLowerCase().replace(/\s+/g, '-')}`} className={`relative w-full h-full flex items-center justify-center p-1.5 ${delayClass} ${className}`}>
      {/* 1. Realistic Ambient Occlusion Drop Shadow (soft dark radial gradient under the card) */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[85%] h-5 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-950/40 via-slate-950/10 to-transparent blur-[6px] rounded-full z-0 pointer-events-none" />

      {/* 2. Main 3D Claymorphic Card backplate */}
      <div className={`relative w-full h-full rounded-[24px] bg-gradient-to-br ${gradientFrom} ${gradientTo} p-3.5 flex flex-col items-center justify-between overflow-hidden border border-white/25 shadow-2xl ${glowColor} transition-all duration-500 hover:scale-[1.04] hover:shadow-3xl z-10 select-none group/sticker`}>
        {/* Transparent glass-like diagonal glare overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent opacity-70 pointer-events-none rounded-[24px]" />
        
        {/* Soft 3D inner top light reflection (specular glow) */}
        <div className="absolute top-0.5 left-3 right-3 h-2 bg-white/20 rounded-full blur-[1px] pointer-events-none" />

        {/* 3D dotted pattern for rich plastic-tech tactile backing */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />
        
        {/* Extra floating background elements */}
        {children}

        {/* Center 3D Claymorphic Vehicle Image with shadows and glowing rings */}
        <div className="relative w-full h-[58%] flex items-center justify-center my-auto z-20">
          {/* Glowing focal halo behind the vehicle to give depth and contrast */}
          <div className="absolute w-20 h-20 bg-white/10 rounded-full blur-xl pointer-events-none" />
          
          {/* Occlusion shadow directly under the vehicle wheels */}
          <div className="absolute bottom-1 w-[75%] h-3 bg-slate-950/35 blur-[3.5px] rounded-full z-10 pointer-events-none" />
          
          <img
            src={imageSrc}
            alt={badgeText}
            referrerPolicy="no-referrer"
            className={`w-auto h-[90%] object-contain drop-shadow-[0_10px_16px_rgba(0,0,0,0.3)] filter contrast-[1.06] brightness-[1.02] transform transition-transform duration-500 group-hover/sticker:scale-112 group-hover/sticker:-translate-y-2 group-hover/sticker:rotate-2 ${imgTransform}`}
          />
        </div>

        {/* Beautiful Glassmorphic 3D Footer Badge */}
        <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider shadow-md border border-white/30 backdrop-blur-sm z-30 transition-transform duration-300 group-hover/sticker:scale-105 ${badgeBg}`}>
          {BadgeIcon && <BadgeIcon className="w-2.5 h-2.5" />}
          <span>{badgeText}</span>
        </div>
      </div>
    </div>
  );
}

export function TaxiSticker({ className = '', delayClass = '' }: StickerProps) {
  return (
    <ClaymorphicCard
      className={className}
      delayClass={delayClass}
      badgeText="TAXI"
      badgeBg="bg-gradient-to-r from-[#00E5D5] to-[#00B1A7] text-white border-teal-300 font-extrabold"
      badgeIcon={Car}
      gradientFrom="from-[#00F0E4]"
      gradientTo="from-[#00B1A7] to-[#004D48]"
      glowColor="shadow-[#00B1A7]/35"
      imgTransform="scale-110 translate-y-[-2px] rotate-[-2deg]"
      imageSrc="https://lh3.googleusercontent.com/d/1Vxc5i3aOOMyeqUw11K77lKHliRP8F3qQ"
    >
      {/* Cute floating 3D spark icons in background */}
      <Sparkles className="absolute top-2.5 right-2.5 w-3.5 h-3.5 text-white/40 animate-pulse" />
      <div className="absolute bottom-10 left-3 w-1.5 h-1.5 bg-[#FBCD48] rounded-full opacity-60 animate-bounce" />
    </ClaymorphicCard>
  );
}

export function LuxurySticker({ className = '', delayClass = '' }: StickerProps) {
  return (
    <ClaymorphicCard
      className={className}
      delayClass={delayClass}
      badgeText="VIP LUXURY"
      badgeBg="bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 border-amber-300 font-extrabold"
      badgeIcon={Star}
      gradientFrom="from-[#0E443F]"
      gradientTo="from-[#042623] to-[#011412]"
      glowColor="shadow-[#FBCD48]/15"
      imgTransform="scale-110 translate-y-[-2px] rotate-[1deg]"
    >
      {/* Luxury gold sparkle ornaments */}
      <Sparkles className="absolute top-3 right-3 w-4 h-4 text-[#FBCD48] animate-pulse" />
      <Star className="absolute top-4 left-3.5 w-2.5 h-2.5 text-amber-300 opacity-50" />
      <div className="absolute top-[25%] left-2.5 w-1 h-1 bg-white rounded-full opacity-40 animate-pulse" />
      <div className="absolute bottom-12 right-3 w-1.5 h-1.5 bg-[#FBCD48] rounded-full opacity-55 animate-bounce" />
    </ClaymorphicCard>
  );
}

export function BikeSticker({ className = '', delayClass = '' }: StickerProps) {
  return (
    <ClaymorphicCard
      className={className}
      delayClass={delayClass}
      badgeText="FELIZ S ECO"
      badgeBg="bg-[#00B1A7] text-white"
      badgeIcon={Zap}
      gradientFrom="from-[#81E6D9]"
      gradientTo="from-[#00B1A7] to-[#004A46]"
      glowColor="shadow-teal-400/30"
      imgTransform="scale-100 rotate-[-5deg] translate-x-[-2px]"
    >
      {/* Speed lines or lightning theme */}
      <Zap className="absolute top-3 right-3 w-4 h-4 text-white/35 animate-pulse" />
      <div className="absolute top-10 left-3 w-2 h-0.5 bg-white/40 rounded-full" />
      <div className="absolute top-12 left-2 w-3 h-0.5 bg-[#FBCD48]/40 rounded-full" />
    </ClaymorphicCard>
  );
}

export function ExpressSticker({ className = '', delayClass = '' }: StickerProps) {
  return (
    <ClaymorphicCard
      className={className}
      delayClass={delayClass}
      badgeText="EXPRESS COURIER"
      badgeBg="bg-[#00B1A7] text-white"
      badgeIcon={Shield}
      gradientFrom="from-[#FFEFA6]"
      gradientTo="from-[#FBCD48] to-[#C9971D]"
      glowColor="shadow-[#FBCD48]/35"
      imgTransform="scale-105 rotate-[3deg] translate-x-[2px]"
    >
      {/* Speed elements */}
      <Sparkles className="absolute top-3 right-3 w-3.5 h-3.5 text-white/60" />
      <div className="absolute bottom-10 left-3 w-2 h-2 bg-white rounded-full opacity-40 animate-ping" />
    </ClaymorphicCard>
  );
}

export function PoolingSticker({ className = '', delayClass = '' }: StickerProps) {
  return (
    <ClaymorphicCard
      className={className}
      delayClass={delayClass}
      badgeText="AI POOLING"
      badgeBg="bg-blue-600 text-white"
      badgeIcon={Share2}
      gradientFrom="from-[#E0FDFB]"
      gradientTo="from-[#00B1A7] to-[#004440]"
      glowColor="shadow-cyan-400/20"
      imgTransform="scale-[0.98] rotate-[-1deg]"
    >
      {/* Collaboration / network graphics */}
      <Share2 className="absolute top-3 right-3 w-4 h-4 text-white/30 animate-pulse" />
      <div className="absolute top-12 left-3.5 w-1.5 h-1.5 bg-white rounded-full opacity-50 animate-pulse" />
    </ClaymorphicCard>
  );
}

export function ToGoSticker({ className = '', delayClass = '' }: StickerProps) {
  return (
    <ClaymorphicCard
      className={className}
      delayClass={delayClass}
      badgeText="TO-GO 24/7"
      badgeBg="bg-teal-950 text-[#81E6D9]"
      badgeIcon={Key}
      gradientFrom="from-[#4FD1C5]"
      gradientTo="from-[#1D4ED8] to-[#1E3A8A]"
      glowColor="shadow-blue-500/25"
      imgTransform="scale-105 rotate-[-4deg]"
    >
      {/* Tech indicators */}
      <Key className="absolute top-3 right-3 w-4 h-4 text-white/30 animate-pulse" />
      <div className="absolute bottom-12 left-4 w-2 h-2 bg-[#81E6D9] rounded-full opacity-60 animate-ping" />
    </ClaymorphicCard>
  );
}

export function CampusSticker({ className = '', delayClass = '' }: StickerProps) {
  return (
    <ClaymorphicCard
      className={className}
      delayClass={delayClass}
      badgeText="CAMPUS BUS"
      badgeBg="bg-emerald-600 text-white font-extrabold"
      badgeIcon={GraduationCap}
      gradientFrom="from-[#E6FFFA]"
      gradientTo="from-[#00A391] to-[#004D46]"
      glowColor="shadow-emerald-400/20"
      imgTransform="scale-[0.95] translate-y-[2px]"
    >
      {/* Educational safe theme */}
      <GraduationCap className="absolute top-3 right-3 w-4 h-4 text-[#00B1A7]/40 animate-bounce" />
      <div className="absolute bottom-11 left-4 w-1.5 h-1.5 bg-[#FBCD48] rounded-full opacity-70 animate-pulse" />
    </ClaymorphicCard>
  );
}

export function CorporateSticker({ className = '', delayClass = '' }: StickerProps) {
  return (
    <ClaymorphicCard
      className={className}
      delayClass={delayClass}
      badgeText="GSM CORP"
      badgeBg="bg-gradient-to-r from-slate-800 to-slate-900 text-amber-300 border-slate-700 font-extrabold"
      badgeIcon={Building}
      gradientFrom="from-[#1A202C]"
      gradientTo="from-[#2D3748] to-[#0F172A]"
      glowColor="shadow-slate-500/10"
      imgTransform="scale-105 rotate-[2deg]"
    >
      {/* Business executive theme */}
      <Building className="absolute top-3 right-3 w-4 h-4 text-[#FBCD48]/30 animate-pulse" />
      <div className="absolute top-12 left-3 w-2 h-2 bg-white/25 rounded" />
    </ClaymorphicCard>
  );
}

// Map IDs to premium 3D Claymorphic stickers easily
export function getStickerById(id: string, className = '', delayClass = '') {
  switch (id) {
    case 'services-taxi':
      return <TaxiSticker className={className} delayClass={delayClass} />;
    case 'services-luxury':
      return <LuxurySticker className={className} delayClass={delayClass} />;
    case 'services-bike':
      return <BikeSticker className={className} delayClass={delayClass} />;
    case 'services-express':
      return <ExpressSticker className={className} delayClass={delayClass} />;
    case 'upcoming-pooling':
      return <PoolingSticker className={className} delayClass={delayClass} />;
    case 'upcoming-togo':
      return <ToGoSticker className={className} delayClass={delayClass} />;
    case 'upcoming-campus':
      return <CampusSticker className={className} delayClass={delayClass} />;
    case 'services-corporate':
      return <CorporateSticker className={className} delayClass={delayClass} />;
    default:
      return <TaxiSticker className={className} delayClass={delayClass} />;
  }
}
