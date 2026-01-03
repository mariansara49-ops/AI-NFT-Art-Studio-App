
import React from 'react';
import { NFT } from '../types';
import NFTCard from './NFTCard';

interface CollectionProps {
  nfts: NFT[];
}

const Collection: React.FC<CollectionProps> = ({ nfts }) => {
  if (nfts.length === 0) {
    return (
      <div className="text-center py-24 glass rounded-3xl border-dashed border-2 border-white/5">
        <div className="max-w-xs mx-auto space-y-4">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <h3 className="text-xl font-bold font-heading">Empty Vault</h3>
          <p className="text-gray-500 text-sm">You haven't minted any AI creations yet. Start generating from the studio!</p>
          <a href="#/" className="inline-block text-indigo-400 font-medium hover:text-indigo-300 transition-colors">Go to Studio</a>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom duration-700">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-3xl font-bold">Your <span className="gradient-text">Collection</span></h2>
        <span className="text-sm text-gray-400">{nfts.length} Assets Found</span>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {nfts.map((nft) => (
          <NFTCard key={nft.id} nft={nft} />
        ))}
      </div>
    </div>
  );
};

export default Collection;
