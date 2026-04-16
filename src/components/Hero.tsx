import React from 'react';
import { motion } from 'motion/react';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center text-center z-1 bg-[radial-gradient(ellipse_at_50%_60%,var(--color-midnight)_0%,black_70%)] overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="text-[0.7rem] tracking-[0.4em] uppercase text-silver mb-6"
      >
        Bashar Barakah Jackson · 1999 – 2020
      </motion.p>
      
      <motion.h1 
        initial={{ opacity: 0, skewX: -5 }}
        animate={{ opacity: 1, skewX: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
        data-text="POP SMOKE"
        className="glitch-text font-display text-[clamp(5rem,16vw,14rem)] leading-[0.9] tracking-[0.04em] text-white relative"
      >
        POP SMOKE
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="text-[clamp(0.75rem,1.5vw,1rem)] tracking-[0.5em] uppercase text-silver mt-6"
      >
        Meet the Woo · Brooklyn Drill
      </motion.p>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        className="mt-12"
      >
        <a 
          href="#legacy" 
          className="relative inline-block px-12 py-4 border border-white/30 text-white no-underline text-[0.75rem] tracking-[0.3em] uppercase bg-white/5 backdrop-blur-[10px] transition-all duration-400 hover:border-white/70 overflow-hidden group"
        >
          <span className="relative z-10">Enter the Woo</span>
          <div className="absolute inset-0 bg-white/8 -translate-x-full group-hover:translate-x-0 transition-transform duration-400" />
        </a>
      </motion.div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-silver text-[0.65rem] tracking-[0.2em] uppercase animate-bounce">
        <span>Scroll</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-transparent to-silver" />
      </div>
    </section>
  );
};
