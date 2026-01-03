
import React, { useState } from 'react';
import { NFT } from '../types';
import { RARITY_COLORS } from '../constants';

interface NFTCardProps {
  nft: NFT;
  className?: string;
}

const NFTCard: React.FC<NFTCardProps> = ({ nft, className = "" }) => {
  const [copied, setCopied] = useState(false);

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const shareData = {
      title: nft.metadata.name,
      text: `Check out my new AI-generated NFT: ${nft.metadata.name}! ${nft.metadata.description} #AINFT #GeminiAI`,
      url: window.location.origin + window.location.pathname,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          console.error('Error sharing:', err);
        }
      }
    } else {
      // Fallback: Copy to clipboard
      try {
        await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy:', err);
      }
    }
  };

  return (
    <div className={`glass rounded-2xl overflow-hidden group transition-all duration-500 hover:scale-[1.02] hover:nft-glow ${className}`}>
      <div className="relative aspect-square overflow-hidden bg-gray-900">
        <img 
          src={nft.imageUrl} 
          alt={nft.metadata.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute top-3 right-3 flex gap-2">
          <button 
            onClick={handleShare}
            className="p-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white/70 hover:text-white hover:bg-black/60 transition-all active:scale-90"
            title="Share NFT"
          >
            {copied ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                <polyline points="16 6 12 2 8 6" />
                <line x1="12" y1="2" x2="12" y2="15" />
              </svg>
            )}
          </button>
          <span className={`px-2 py-1 rounded-full text-xs font-bold border backdrop-blur-md ${RARITY_COLORS[nft.metadata.rarity]}`}>
            {nft.metadata.rarity}
          </span>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-heading text-lg font-bold truncate group-hover:gradient-text transition-colors">
            {nft.metadata.name}
          </h3>
        </div>
        <p className="text-gray-400 text-xs line-clamp-2 mb-4 h-8 leading-relaxed">
          {nft.metadata.description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {nft.metadata.attributes.slice(0, 3).map((attr, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 px-2 py-1 rounded text-[10px] uppercase tracking-wider">
              <span className="text-gray-500">{attr.trait_type}:</span> {attr.value}
            </div>
          ))}
          {nft.metadata.attributes.length > 3 && (
            <div className="bg-white/5 border border-white/10 px-2 py-1 rounded text-[10px] uppercase tracking-wider text-gray-500">
              +{nft.metadata.attributes.length - 3} more
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NFTCard;
