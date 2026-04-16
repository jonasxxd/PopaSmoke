import React, { useEffect } from 'react';

export const CursorTrail: React.FC = () => {
  useEffect(() => {
    if (window.innerWidth <= 768) return;

    const handleMouseMove = (e: MouseEvent) => {
      const dot = document.createElement('div');
      dot.style.cssText = `
        position:fixed; pointer-events:none; z-index:9999;
        width:4px; height:4px; border-radius:50%;
        background:rgba(255,255,255,0.4);
        left:${e.clientX - 2}px; top:${e.clientY - 2}px;
        transition: opacity 0.6s, transform 0.6s;
      `;
      document.body.appendChild(dot);
      
      requestAnimationFrame(() => {
        dot.style.opacity = '0';
        dot.style.transform = 'scale(3)';
      });
      
      setTimeout(() => dot.remove(), 600);
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return null;
};
