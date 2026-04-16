import React from 'react';
import { motion } from 'motion/react';

export const Footer: React.FC = () => {
  return (
    <footer className="px-[5%] pt-24 pb-12 bg-gradient-to-b from-black to-midnight text-center border-t border-white/5">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="font-display text-[clamp(2.5rem,8vw,6rem)] leading-none text-white mb-2"
      >
        Long Live<br />The Woo
      </motion.div>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-[0.75rem] tracking-[0.3em] text-silver uppercase mb-12"
      >
        Bashar Barakah Jackson · July 20, 1999 — February 19, 2020
      </motion.p>
      
      <motion.ul 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="flex flex-wrap gap-6 justify-center list-none mb-16"
      >
        {['Instagram', 'Spotify', 'YouTube', 'Twitter / X'].map((social) => (
          <li key={social}>
            <a 
              href="#" 
              className="inline-block px-6 py-2.5 border border-white/15 text-silver no-underline text-[0.65rem] tracking-[0.25em] uppercase transition-all duration-300 hover:text-white hover:border-white/50"
            >
              {social}
            </a>
          </li>
        ))}
      </motion.ul>
      
      <p className="text-[0.65rem] text-white/20 tracking-[0.15em]">
        Pop Smoke Tribute · Fan-made site · All rights reserved to respective owners
      </p>
    </footer>
  );
};
