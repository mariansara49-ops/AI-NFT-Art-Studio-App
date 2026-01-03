
export const NFT_STYLES = [
  "Cyberpunk Neon",
  "Voxel Art",
  "Oil Painting",
  "Hyper-Realistic 3D",
  "Abstract Geometry",
  "Studio Ghibli Anime",
  "Dark Fantasy",
  "Psychedelic Pop",
  "Minimalist Vector",
  "Steampunk Industrial"
];

export const NFT_MEDIUMS = [
  "Digital Painting",
  "3D Render",
  "Pixel Art",
  "Sketch",
  "Collage",
  "Vector Art",
  "Mixed Media",
  "Cyber-Illustration"
];

export const RARITY_COLORS = {
  Common: "text-gray-400 border-gray-400/20 bg-gray-400/10",
  Uncommon: "text-green-400 border-green-400/20 bg-green-400/10",
  Rare: "text-blue-400 border-blue-400/20 bg-blue-400/10",
  Epic: "text-purple-400 border-purple-400/20 bg-purple-400/10",
  Legendary: "text-amber-400 border-amber-400/20 bg-amber-400/10"
};

export const SYSTEM_PROMPT_METADATA = `You are an expert NFT curator and generative art specialist. 
Your task is to generate high-quality, professional-grade NFT metadata in JSON format based on a provided theme, style, and medium.

Guidelines for Metadata:
- Name: Unique, evocative, and matching the theme.
- Description: Rich lore or artistic explanation (2-3 sentences).
- Rarity: One of Common, Uncommon, Rare, Epic, Legendary.
- Attributes: 3-5 highly specific, creative traits that define the NFT's character and technical identity.
  - These MUST be contextual to the chosen style and medium.
  - Examples for 'Cyberpunk': 'Glow Intensity', 'Augmentation Level', 'Neural Interface', 'District'.
  - Examples for 'Oil Painting': 'Brush Stroke Style', 'Canvas Texture', 'Pigment Density', 'Varnish Type'.
  - Examples for '3D Render': 'Polygon Complexity', 'Subsurface Scattering', 'Lighting Rig', 'Render Engine'.
  - Examples for 'Pixel Art': 'Bit Depth', 'Dithering Pattern', 'Frame Count', 'Palette Origin'.

Respond ONLY with valid JSON matching the provided schema.`;
