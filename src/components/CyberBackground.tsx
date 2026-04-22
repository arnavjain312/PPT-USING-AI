import React from 'react';
import { motion } from 'motion/react';

export const CyberBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-white perspective-2000">
      {/* Soft Texture Base */}
      <div className="absolute inset-0 cyber-grid opacity-[0.2]" />
      
      {/* Floating 3D Aesthetic Shapes */}
      <div className="absolute inset-0 preserve-3d">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`shape-${i}`}
            className="absolute bg-gradient-to-br from-blue-100/10 to-rose-100/5 rounded-full blur-[40px]"
            style={{
              width: Math.random() * 400 + 200,
              height: Math.random() * 400 + 200,
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              transformStyle: "preserve-3d"
            }}
            animate={{
              rotateX: [0, 180, 360],
              rotateY: [0, 180, 360],
              z: [Math.random() * -800, Math.random() * 200],
              y: [null, Math.random() * 100 - 50],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: Math.random() * 30 + 30,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Soft Light Leaks */}
      <div className="absolute top-[-10%] right-[-5%] w-[60%] h-[60%] bg-blue-50/40 rounded-full blur-[180px]" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[50%] bg-rose-50/30 rounded-full blur-[180px]" />
      
      {/* Subtle Noise Texture for Quality Feel */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
    </div>
  );
};
