import React from 'react';
import { motion } from 'motion/react';

const stats = [
  { number: '1B+', label: 'Streams worldwide' },
  { number: '#1', label: 'Billboard 200' },
  { number: '20', label: 'Years young' },
  { number: '∞', label: 'Cultural impact' },
];

export const LegacySection: React.FC = () => {
  return (
    <section id="legacy" className="relative z-1 px-[5%] py-32 bg-[radial-gradient(ellipse_at_80%_50%,rgba(4,13,22,0.9)_0%,transparent_60%),linear-gradient(180deg,black_0%,var(--color-navy)_30%,black_100%)] grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="flex items-center justify-center"
      >
        <div className="w-[min(320px,80vw)] aspect-square border border-white/8 flex items-center justify-center bg-[radial-gradient(circle,rgba(4,13,22,0.8),black)] relative overflow-hidden group">
          <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_80%,rgba(255,255,255,0.03)_90%,transparent_100%)] animate-[spin_8s_linear_infinite]" />
          <div className="font-display text-[6rem] text-white/8 relative z-1 tracking-[0.1em]">WOO</div>
        </div>
      </motion.div>
      
      <div className="md:pl-8">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-[0.65rem] tracking-[0.4em] uppercase text-silver mb-4"
        >
          Legacy
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-[clamp(3rem,8vw,6rem)] leading-none text-white mb-8"
        >
          The Voice of<br />Brooklyn
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base leading-[1.9] text-silver-light mb-6"
        >
          In just two years, Pop Smoke redefined what New York rap could sound like.
          Blending the dark, heavy bass of UK drill with Brooklyn street reality, he created
          a sound that was wholly his own — deep, menacing, and unmistakable.
        </motion.p>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-base leading-[1.9] text-silver-light mb-6"
        >
          From the streets of Canarsie to arenas worldwide, his rise was meteoric.
          "Welcome to the Party" became an anthem. "Dior" became a cultural moment.
          His debut album "Shoot for the Stars, Aim for the Moon" debuted at #1 on
          the Billboard 200 — weeks after his passing at just 20 years old.
        </motion.p>
        
        <div className="grid grid-cols-2 gap-6 mt-12">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 + idx * 0.1 }}
              className="p-6 bg-white/5 border border-white/10 backdrop-blur-[10px]"
            >
              <div className="font-display text-5xl text-white leading-none">{stat.number}</div>
              <div className="text-[0.7rem] text-silver tracking-[0.2em] uppercase mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
