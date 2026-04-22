import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface SlideProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const Slide: React.FC<SlideProps> = ({ children, className, id }) => {
  return (
    <section 
      id={id}
      className={cn(
        "relative min-h-screen flex flex-col items-center justify-center snap-start overflow-hidden px-6 lg:px-20 py-20 perspective-1000",
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 120, rotateX: 15, z: -400 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0, z: 0 }}
        viewport={{ once: false, margin: "-15%" }}
        transition={{ 
          duration: 1.5, 
          ease: [0.19, 1, 0.22, 1],
          opacity: { duration: 1 }
        }}
        className="relative z-10 w-full max-w-7xl mx-auto preserve-3d"
      >
        {children}
      </motion.div>
      
      {/* Elegant Atmospheric Glow */}
      <motion.div 
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.4]"
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 0.4 }}
        transition={{ duration: 3, ease: "easeOut" }}
      >
        <div className="absolute top-[-20%] left-[-10%] w-[80%] h-[80%] bg-blue-100/30 rounded-full blur-[160px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[80%] h-[80%] bg-rose-50/20 rounded-full blur-[160px]" />
      </motion.div>
    </section>
  );
};
