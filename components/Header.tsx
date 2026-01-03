
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 glass border-b border-white/5 py-4 px-6 mb-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </div>
          <h1 className="font-heading text-2xl font-bold tracking-tight">
            AI <span className="gradient-text">NFT</span> STUDIO
          </h1>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#/" className="text-white hover:text-indigo-400 transition-colors">Generator</a>
          <a href="#/collection" className="text-gray-400 hover:text-white transition-colors">My Collection</a>
          <div className="h-4 w-px bg-white/10"></div>
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            Gemini Core Active
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
