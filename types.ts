
export interface NFTMetadata {
  name: string;
  description: string;
  rarity: 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary';
  attributes: Array<{
    trait_type: string;
    value: string | number;
  }>;
}

export interface NFT {
  id: string;
  imageUrl: string;
  metadata: NFTMetadata;
  createdAt: number;
}

export interface GenerationState {
  isGenerating: boolean;
  step: 'idle' | 'analyzing' | 'designing' | 'rendering' | 'minting';
  error: string | null;
}

export enum ImageQuality {
  Standard = 'STANDARD',
  High = 'HIGH'
}
