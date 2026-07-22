import React, { useEffect, useState } from 'react';
import { Leaf, Clover, Sprout, Wind } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface LeafParticle {
  id: number;
  x: number;
  y: number;
  destX: number;
  destY: number;
  rotation: number;
  destRotation: number;
  iconType: number;
  colorClass: string;
  fillClass: string;
}

const ICONS = [Leaf, Clover, Sprout, Wind];
const COLORS = [
  { text: 'text-emerald-500', fill: 'fill-emerald-500' },
  { text: 'text-green-500', fill: 'fill-green-500' },
  { text: 'text-lime-500', fill: 'fill-lime-500' },
  { text: 'text-teal-500', fill: 'fill-teal-500' },
];

export default function LeafEffect() {
  const [leaves, setLeaves] = useState<LeafParticle[]>([]);

  useEffect(() => {
    let leafId = 0;
    const handleClick = (e: MouseEvent) => {
      // Create 3 to 6 leaves on click for a better scatter effect
      const numLeaves = Math.floor(Math.random() * 4) + 3;
      
      const newLeaves: LeafParticle[] = [];
      for (let i = 0; i < numLeaves; i++) {
        // Calculate dispersion
        const angle = Math.random() * Math.PI * 2;
        const distance = 20 + Math.random() * 40; // Scatter distance
        
        const colorObj = COLORS[Math.floor(Math.random() * COLORS.length)];

        newLeaves.push({
          id: leafId++,
          x: e.clientX,
          y: e.clientY,
          destX: e.clientX + Math.cos(angle) * distance,
          destY: e.clientY + Math.sin(angle) * distance - 20, // Slight upward drift
          rotation: Math.random() * 360,
          destRotation: (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 360),
          iconType: Math.floor(Math.random() * ICONS.length),
          colorClass: colorObj.text,
          fillClass: colorObj.fill,
        });
      }

      setLeaves((prev) => [...prev, ...newLeaves]);
      
      // Remove leaf after animation completes
      setTimeout(() => {
        setLeaves((prev) => prev.filter((leaf) => !newLeaves.find(n => n.id === leaf.id)));
      }, 800);
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      <AnimatePresence>
        {leaves.map((leaf) => {
          const IconComponent = ICONS[leaf.iconType];
          // Wind icon doesn't look great with fill, so we can conditionally not use fill
          const useFill = leaf.iconType !== 3; 
          return (
            <motion.div
              key={leaf.id}
              initial={{ opacity: 1, scale: 0.2, x: leaf.x, y: leaf.y, rotate: leaf.rotation }}
              animate={{
                opacity: 0,
                scale: 1 + Math.random() * 0.5,
                x: leaf.destX,
                y: leaf.destY,
                rotate: leaf.rotation + leaf.destRotation,
              }}
              transition={{ duration: 0.5 + Math.random() * 0.3, ease: 'easeOut' }}
              className={`absolute ${leaf.colorClass} drop-shadow-sm`}
              style={{ left: -12, top: -12 }} // center the icon
            >
              <IconComponent className={`w-5 h-5 ${useFill ? leaf.fillClass : ''}`} />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
