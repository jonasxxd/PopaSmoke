import React from 'react';

export const Navigation: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] px-10 py-5 flex items-center justify-between bg-gradient-to-b from-black/85 to-transparent backdrop-blur-[2px]">
      <div className="font-display text-2xl tracking-[0.15em] text-white">WOO</div>
      <ul className="hidden md:flex gap-8 list-none">
        <li>
          <a href="#legacy" className="text-silver hover:text-white text-[0.75rem] tracking-[0.12em] uppercase transition-colors duration-300">
            Legacy
          </a>
        </li>
        <li>
          <a href="#discography" className="text-silver hover:text-white text-[0.75rem] tracking-[0.12em] uppercase transition-colors duration-300">
            Discography
          </a>
        </li>
        <li>
          <a href="#music" className="text-silver hover:text-white text-[0.75rem] tracking-[0.12em] uppercase transition-colors duration-300">
            Music
          </a>
        </li>
      </ul>
    </nav>
  );
};
