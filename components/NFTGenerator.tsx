
import React, { useState, useCallback } from 'react';
import { GeminiService } from '../services/geminiService';
import { NFT, GenerationState, ImageQuality } from '../types';
import { NFT_STYLES, NFT_MEDIUMS } from '../constants';
import LoadingSpinner from './LoadingSpinner';
import NFTCard from './NFTCard';

interface NFTGeneratorProps {
  onMinted: (nft: NFT) => void;
}

const NFTGenerator: React.FC<NFTGeneratorProps> = ({ onMinted }) => {
  const [theme, setTheme] = useState('');
  const [style, setStyle] = useState(NFT_STYLES[0]);
  const [medium, setMedium] = useState(NFT_MEDIUMS[0]);
  const [quality, setQuality] = useState<ImageQuality>(ImageQuality.Standard);
  const [state, setState] = useState<GenerationState>({
    isGenerating: false,
    step: 'idle',
    error: null,
  });
  const [previewNFT, setPreviewNFT] = useState<NFT | null>(null);

  const handleQualityToggle = async () => {
    if (quality === ImageQuality.Standard) {
      // Check for AI Studio key selection for Pro model
      if (typeof window.aistudio !== 'undefined') {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        if (!hasKey) {
          await window.aistudio.openSelectKey();
        }
      }
      setQuality(ImageQuality.High);
    } else {
      setQuality(ImageQuality.Standard);
    }
  };

  const generate = async () => {
    if (!theme.trim()) return;

    setState({ isGenerating: true, step: 'analyzing', error: null });
    setPreviewNFT(null);

    try {
      // Step 1: Generate Metadata
      const metadata = await GeminiService.generateMetadata(theme, style, medium);
      
      setState(prev => ({ ...prev, step: 'designing' }));
      
      // Step 2: Generate Artwork
      const imageUrl = await GeminiService.generateArtwork(metadata, style, medium, quality);
      
      setState(prev => ({ ...prev, step: 'rendering' }));

      const newNft: NFT = {
        id: Math.random().toString(36).substr(2, 9),
        imageUrl,
        metadata,
        createdAt: Date.now()
      };

      setPreviewNFT(newNft);
      setState({ isGenerating: false, step: 'idle', error: null });
    } catch (err: any) {
      setState({ 
        isGenerating: false, 
        step: 'idle', 
        error: err.message || "Something went wrong during generation." 
      });
      
      if (err.message?.includes("Requested entity was not found")) {
        // Handle race condition/stale key for Pro model
        await window.aistudio.openSelectKey();
      }
    }
  };

  const mint = useCallback(() => {
    if (!previewNFT) return;
    
    setState(prev => ({ ...prev, isGenerating: true, step: 'minting' }));
    
    // Simulate blockchain delay
    setTimeout(() => {
      onMinted(previewNFT);
      setPreviewNFT(null);
      setTheme('');
      setState({ isGenerating: false, step: 'idle', error: null });
    }, 2000);
  }, [previewNFT, onMinted]);

  const stepMessages = {
    analyzing: "Analyzing artistic concept...",
    designing: "Crafting digital metadata...",
    rendering: "Rendering generative artwork...",
    minting: "Minting to digital ledger...",
    idle: ""
  };

  return (
    <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
      <div className="space-y-8 animate-in fade-in slide-in-from-left duration-700">
        <div>
          <h2 className="font-heading text-4xl font-bold mb-4">Create Your <span className="gradient-text">Masterpiece</span></h2>
          <p className="text-gray-400">Transform any idea into a unique digital asset using advanced multimodal AI reasoning.</p>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-300 block">Thematic Concept</label>
            <textarea
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              placeholder="e.g., A celestial fox roaming through a library of stars..."
              className="w-full h-32 bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder:text-gray-600 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all resize-none"
              disabled={state.isGenerating}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-300 block">Artistic Style</label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:ring-2 focus:ring-indigo-500/50 outline-none appearance-none cursor-pointer"
                disabled={state.isGenerating}
              >
                {NFT_STYLES.map(s => (
                  <option key={s} value={s} className="bg-gray-900">{s}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-300 block">Artistic Medium</label>
              <select
                value={medium}
                onChange={(e) => setMedium(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:ring-2 focus:ring-indigo-500/50 outline-none appearance-none cursor-pointer"
                disabled={state.isGenerating}
              >
                {NFT_MEDIUMS.map(m => (
                  <option key={m} value={m} className="bg-gray-900">{m}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-300 block">Generation Quality</label>
            <button
              onClick={handleQualityToggle}
              className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${
                quality === ImageQuality.High 
                  ? "bg-indigo-500/10 border-indigo-500 text-indigo-400" 
                  : "bg-white/5 border-white/10 text-gray-400"
              }`}
              disabled={state.isGenerating}
            >
              <span>{quality === ImageQuality.High ? "Pro (1K Resolution)" : "Standard (Flash)"}</span>
              <div className={`w-4 h-4 rounded-full ${quality === ImageQuality.High ? "bg-indigo-500 shadow-lg shadow-indigo-500/50" : "bg-gray-600"}`}></div>
            </button>
          </div>

          {state.error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
              {state.error}
            </div>
          )}

          <button
            onClick={generate}
            disabled={state.isGenerating || !theme.trim()}
            className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-xl shadow-white/5 active:scale-95"
          >
            {state.isGenerating ? (
              <div className="flex items-center justify-center gap-3">
                <LoadingSpinner size="sm" />
                <span>{stepMessages[state.step]}</span>
              </div>
            ) : "Generate AI Artwork"}
          </button>
        </div>
      </div>

      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
        <div className="relative glass rounded-3xl p-8 min-h-[500px] flex flex-col items-center justify-center border-white/10">
          {!previewNFT && !state.isGenerating && (
            <div className="text-center space-y-4 max-w-xs animate-pulse">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto border border-white/10">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-gray-500 font-medium">Your preview will appear here</p>
            </div>
          )}

          {state.isGenerating && state.step !== 'minting' && (
            <div className="text-center space-y-6">
              <LoadingSpinner size="lg" />
              <div className="space-y-2">
                <p className="text-xl font-bold font-heading">{stepMessages[state.step]}</p>
                <p className="text-sm text-gray-500">Processing with Gemini Intelligence</p>
              </div>
            </div>
          )}

          {previewNFT && (
            <div className="w-full space-y-8 animate-in zoom-in duration-500">
              <NFTCard nft={previewNFT} className="max-w-md mx-auto" />
              
              <button
                onClick={mint}
                disabled={state.isGenerating}
                className="w-full py-4 bg-gradient-to-r from-indigo-600 to-pink-500 text-white font-bold rounded-xl hover:opacity-90 disabled:opacity-50 transition-all shadow-lg shadow-indigo-500/20"
              >
                {state.step === 'minting' ? (
                  <div className="flex items-center justify-center gap-3">
                    <LoadingSpinner size="sm" color="white" />
                    <span>Confirming on Blockchain...</span>
                  </div>
                ) : "Mint as Unique NFT"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NFTGenerator;
