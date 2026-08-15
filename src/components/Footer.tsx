import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#E4E3DF] text-[#1B1F3B] py-12 border-t border-[#1B1F3B]/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-mono font-bold uppercase tracking-widest">
        <div>
          <span>PLUTO GUILD — MADE BEYOND THE ORDINARY</span>
        </div>

        <div className="flex items-center gap-6">
          <a href="#" className="hover:opacity-60 transition-opacity">TWITTER / X</a>
          <a href="#" className="hover:opacity-60 transition-opacity">DISCORD</a>
          <a href="#" className="hover:opacity-60 transition-opacity">GITHUB</a>
          <a href="#" className="hover:opacity-60 transition-opacity">LINKEDIN</a>
        </div>
      </div>
    </footer>
  );
};
