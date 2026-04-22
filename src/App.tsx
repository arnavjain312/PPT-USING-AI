/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { CyberBackground } from './components/CyberBackground';
import { Slide } from './components/Slide';
import { 
  IntroSlide, 
  ContextSlide, 
  TimelineSlide, 
  AchievementsSlide, 
  FutureSlide, 
  ClosingSlide 
} from './components/SlideContent';
import { Volume2, VolumeX, ChevronDown } from 'lucide-react';

export default function App() {
  const [isAudioOn, setIsAudioOn] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Slide names for the side indicator
  const slides = [
    { id: 'intro', label: 'Start' },
    { id: 'context', label: 'Mission' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'impact', label: 'Impact' },
    { id: 'future', label: 'Future' },
    { id: 'end', label: 'Finish' },
  ];

  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 10]);
  const z = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div className="relative text-aesthetic-ink selection:bg-blue-100 perspective-2000 h-screen overflow-hidden">
      <CyberBackground />
      
      {/* HUD: Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-blue-500 origin-left z-50 shadow-[0_2px_10px_rgba(14,165,233,0.2)]"
        style={{ scaleX }}
      />

      {/* HUD: Side Navigation - Minimalist Dots */}
      <nav className="fixed right-12 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-8">
        {slides.map((slide, i) => (
          <a 
            key={slide.id} 
            href={`#${slide.id}`}
            className="group flex items-center justify-end gap-6"
          >
            <span className="text-[9px] font-bold uppercase tracking-[0.4em] opacity-0 group-hover:opacity-100 transition-all text-zinc-400 -translate-x-4 group-hover:translate-x-0 duration-500">
              {slide.label}
            </span>
            <div className="w-[3px] h-[3px] rounded-full bg-zinc-300 group-hover:bg-blue-500 group-hover:scale-[3] transition-all duration-500" />
          </a>
        ))}
      </nav>

      {/* HUD: Bottom Branding Section */}
      <div className="fixed bottom-12 left-12 z-40 flex items-center gap-12 font-bold text-[9px] tracking-[0.4em] text-zinc-300 uppercase">
        <div className="flex items-center gap-3">
          <div className="w-1 h-1 rounded-full bg-blue-400 animate-pulse" />
          <span className="text-zinc-500/60">RIYA GAUR × CYBERCUBE</span>
        </div>
        <div className="hidden md:block text-zinc-400/30">CONFIDENTIAL — Q1 2026</div>
        <button 
          onClick={() => setIsAudioOn(!isAudioOn)}
          className="hover:text-blue-500 transition-colors duration-500"
        >
          {isAudioOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Scroll Down Hint */}
      <motion.div 
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="fixed bottom-12 right-12 z-40 flex flex-col items-center gap-4 opacity-20 hover:opacity-100 transition-all duration-700 uppercase font-bold text-[9px] tracking-[0.5em] cursor-pointer text-zinc-400"
        onClick={() => {
          const context = document.querySelector('#context');
          context?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span className="rotate-90 origin-right translate-x-2">explore</span>
        <div className="w-px h-12 bg-zinc-200 mt-4" />
      </motion.div>

      {/* Slide Container - Hidden Scrollbar */}
      <motion.main 
        style={{ rotateX, z }}
        className="relative z-10 snap-y snap-mandatory scroll-smooth preserve-3d h-screen overflow-y-auto no-scrollbar"
      >
        <Slide id="intro">
          <IntroSlide />
        </Slide>
        
        <Slide id="context">
          <ContextSlide />
        </Slide>
        
        <Slide id="timeline">
          <TimelineSlide />
        </Slide>
        
        <Slide id="impact">
          <AchievementsSlide />
        </Slide>
        
        <Slide id="future">
          <FutureSlide />
        </Slide>
        
        <Slide id="end">
          <ClosingSlide />
        </Slide>
      </motion.main>

      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}

