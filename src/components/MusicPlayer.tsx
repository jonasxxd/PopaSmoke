import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';

const tracks = [
  { name: 'Welcome to the Party', album: 'Meet the Woo', dur: '3:31', totalSecs: 211 },
  { name: 'Dior',                 album: 'Meet the Woo 2', dur: '3:18', totalSecs: 198 },
  { name: 'What You Know Bout Love', album: 'Shoot for the Stars', dur: '2:58', totalSecs: 178 },
  { name: 'For the Night',        album: 'Shoot for the Stars', dur: '4:00', totalSecs: 240 },
  { name: 'Hello',                album: 'Faith', dur: '3:22', totalSecs: 202 },
  { name: 'Brush Em',             album: 'Meet the Woo 2', dur: '2:47', totalSecs: 167 },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIdx, setCurrentTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(35);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            nextTrack();
            return 0;
          }
          return prev + 0.3;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIdx((prev) => (prev + 1) % tracks.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIdx((prev) => (prev - 1 + tracks.length) % tracks.length);
    setProgress(0);
  };

  const selectTrack = (idx: number) => {
    setCurrentTrackIdx(idx);
    setProgress(0);
    setIsPlaying(true);
  };

  const activeTrack = tracks[currentTrackIdx];
  const currentSecs = Math.floor((progress / 100) * activeTrack.totalSecs);
  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = String(s % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  };

  return (
    <section id="music" className="relative px-[5%] py-24 bg-gradient-to-b from-black via-midnight to-black">
      <div className="text-center mb-12">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-[0.65rem] tracking-[0.4em] uppercase text-silver mb-4"
        >
          Discography
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-[clamp(3rem,8vw,6rem)] leading-none text-white"
        >
          Signature Tracks
        </motion.h2>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-[700px] mx-auto bg-white/5 border border-white/10 backdrop-blur-[20px] p-10"
      >
        <div className="flex items-center gap-6 mb-8">
          <div className="w-[70px] h-[70px] flex-shrink-0 bg-gradient-to-br from-midnight to-navy border border-white/10 flex items-center justify-center font-display text-lg text-white/30 relative overflow-hidden">
            <div className="absolute inset-[-20%] bg-[conic-gradient(from_0deg,transparent_85%,rgba(255,255,255,0.05)_95%,transparent)] animate-[spin_4s_linear_infinite]" />
            <span className="relative z-10">WOO</span>
          </div>
          <div className="flex-1">
            <div className="font-display text-2xl tracking-[0.05em] mb-1">{activeTrack.name}</div>
            <div className="text-[0.75rem] text-silver tracking-[0.15em] uppercase">Pop Smoke · {activeTrack.album}</div>
          </div>
        </div>

        <div 
          className="w-full h-[2px] bg-white/10 mb-2 cursor-pointer relative"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setProgress(((e.clientX - rect.left) / rect.width) * 100);
          }}
        >
          <div className="h-full bg-gradient-to-r from-silver to-white transition-all duration-100 linear" style={{ width: `${progress}%` }} />
        </div>

        <div className="flex justify-between text-[0.65rem] text-silver tracking-[0.1em]">
          <span>{formatTime(currentSecs)}</span>
          <span>{activeTrack.dur}</span>
        </div>

        <div className="flex items-center justify-center gap-8 my-6">
          <button className="text-silver hover:text-white transition-colors cursor-pointer" onClick={prevTrack}>
            <SkipBack size={20} />
          </button>
          <button 
            className="w-[50px] h-[50px] border border-white/30 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 transition-all cursor-pointer" 
            onClick={togglePlay}
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-1" />}
          </button>
          <button className="text-silver hover:text-white transition-colors cursor-pointer" onClick={nextTrack}>
            <SkipForward size={20} />
          </button>
        </div>

        <div className="mt-6 border-t border-white/10 pt-6">
          {tracks.map((track, idx) => (
            <div 
              key={idx}
              onClick={() => selectTrack(idx)}
              className={`flex items-center gap-4 py-2.5 cursor-pointer border-b border-white/[0.03] transition-colors ${idx === currentTrackIdx ? 'text-white' : 'text-silver hover:text-white'}`}
            >
              <div className="text-[0.7rem] w-5 text-center">
                {idx === currentTrackIdx ? <Play size={8} className="fill-current inline mb-0.5" /> : <span className="opacity-40">{idx + 1}</span>}
              </div>
              <div className="flex-1 text-[0.85rem]">{track.name}</div>
              <div className="text-[0.7rem] opacity-60">{track.dur}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
