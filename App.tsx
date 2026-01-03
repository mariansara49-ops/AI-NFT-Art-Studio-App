
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import NFTGenerator from './components/NFTGenerator';
import Collection from './components/Collection';
import { NFT } from './types';

const App: React.FC = () => {
  const [collection, setCollection] = useState<NFT[]>([]);

  // Persist collection to local storage
  useEffect(() => {
    const saved = localStorage.getItem('nft_collection');
    if (saved) {
      try {
        setCollection(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load collection", e);
      }
    }
  }, []);

  const handleMinted = (nft: NFT) => {
    const newCollection = [nft, ...collection];
    setCollection(newCollection);
    localStorage.setItem('nft_collection', JSON.stringify(newCollection));
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-950 text-gray-50 selection:bg-indigo-500/30">
        <Header />
        
        <main className="pb-20">
          <Routes>
            <Route path="/" element={<NFTGenerator onMinted={handleMinted} />} />
            <Route 
              path="/collection" 
              element={
                <div className="max-w-7xl mx-auto px-6">
                  <Collection nfts={collection} />
                </div>
              } 
            />
          </Routes>
        </main>
        
        {/* Footer info */}
        <footer className="py-12 border-t border-white/5 text-center">
          <div className="flex flex-col items-center gap-4">
            <p className="text-gray-500 text-sm tracking-wide">
              Powered by <span className="font-bold text-gray-300">Google Gemini Multimodal AI</span>
            </p>
            <div className="flex gap-4">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-pink-500"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
