import React from 'react';
import { motion } from 'motion/react';

const albums = [
  { 
    name: 'Meet the Woo', 
    year: '2019', 
    type: 'Mixtape', 
    theme: 'bg-gradient-to-br from-[#0a0a0a] to-[#1a0a2e]',
    glow: 'radial-gradient(circle, rgba(100,50,200,0.3), transparent)'
  },
  { 
    name: 'Meet the Woo 2', 
    year: '2020', 
    type: 'Mixtape', 
    theme: 'bg-gradient-to-br from-[#0d0d0d] to-[#0d1a2e]',
    glow: 'radial-gradient(circle, rgba(50,100,200,0.3), transparent)'
  },
  { 
    name: 'Shoot for the Stars', 
    year: '2020', 
    type: 'Album · #1', 
    theme: 'bg-gradient-to-br from-[#0a0a0a] to-[#2a1a08]',
    glow: 'radial-gradient(circle, rgba(200,120,30,0.3), transparent)'
  },
  { 
    name: 'Faith', 
    year: '2021', 
    type: 'Posthumous', 
    theme: 'bg-gradient-to-br from-[#0a0a0a] to-[#1a1a2e]',
    glow: 'radial-gradient(circle, rgba(80,80,200,0.3), transparent)'
  },
];

export const Discography: React.FC = () => {
  return (
    <section id="discography" className="relative z-1 px-[5%] py-32 bg-black">
      <div className="text-center mb-16">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-[0.65rem] tracking-[0.4em] uppercase text-silver mb-4"
        >
          Catalog
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-[clamp(3rem,8vw,6rem)] leading-none text-white"
        >
          Discography
        </motion.h2>
      </div>
      
      <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6">
        {albums.map((album, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.1 }}
            className="group relative overflow-hidden bg-navy cursor-pointer transition-transform duration-400 hover:-translate-y-1.5"
          >
            <div className={`relative w-full aspect-square overflow-hidden flex items-center justify-center ${album.theme}`}>
              <div className="font-display text-3xl text-white/15 relative">
                {album.name.split(' ').map(w => w[0]).join('')}
              </div>
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: album.glow }}
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 flex items-center justify-center bg-black/60 text-[0.7rem] tracking-[0.2em] uppercase text-white transition-opacity duration-300">
                Stream Now
              </div>
            </div>
            
            <div className="p-5 border-t border-white/6">
              <div className="font-display text-xl text-white tracking-[0.05em] mb-1">{album.name}</div>
              <div className="text-[0.7rem] text-silver tracking-[0.2em] uppercase">{album.year}</div>
              <div className="inline-block mt-2 px-2.5 py-1 bg-white/7 text-silver text-[0.65rem] tracking-[0.15em] uppercase">
                {album.type}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
