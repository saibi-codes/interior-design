export type User = {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  role: 'USER' | 'DESIGNER' | 'ADMIN';
  createdAt: string;
};

export type Room = {
  id: string;
  userId: string;
  name: string;
  type: 'LIVING_ROOM' | 'BEDROOM' | 'KITCHEN' | 'BATHROOM' | 'OFFICE' | 'DINING_ROOM' | 'OUTDOOR';
  width: number;
  length: number;
  height: number;
  walls: Wall[];
  furniture: FurnitureItem[];
  style: string;
  createdAt: string;
  updatedAt: string;
};

export type Wall = {
  id: string;
  start: { x: number; z: number };
  end: { x: number; z: number };
  height: number;
  texture: string;
  hasWindow: boolean;
  hasDoor: boolean;
};

export type FurnitureItem = {
  id: string;
  productId: string;
  position: { x: number; y: number; z: number };
  rotation: { x: number; y: number; z: number };
  scale: { x: number; y: number; z: number };
  customColor?: string;
  customMaterial?: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  category: 'SOFA' | 'CHAIR' | 'TABLE' | 'BED' | 'STORAGE' | 'LIGHTING' | 'DECOR' | 'RUG' | 'CURTAIN';
  style: string[];
  price: number;
  currency: string;
  dimensions: { width: number; depth: number; height: number };
  colors: string[];
  materials: string[];
  modelUrl: string;
  thumbnailUrl: string;
  tags: string[];
  inStock: boolean;
  rating: number;
  reviewCount: number;
};

export type DesignProject = {
  id: string;
  userId: string;
  name: string;
  description: string;
  rooms: string[];
  style: string;
  budget: number;
  status: 'DRAFT' | 'IN_PROGRESS' | 'REVIEW' | 'COMPLETED';
  aiSuggestions: AISuggestion[];
  createdAt: string;
  updatedAt: string;
};

export type AISuggestion = {
  id: string;
  projectId: string;
  type: 'LAYOUT' | 'COLOR_PALETTE' | 'FURNITURE' | 'LIGHTING' | 'STYLE';
  title: string;
  description: string;
  confidence: number;
  data: Record<string, any>;
  accepted: boolean;
  createdAt: string;
};

export type DesignStyle = {
  id: string;
  name: string;
  description: string;
  colorPalette: string[];
  typicalMaterials: string[];
  keywords: string[];
  thumbnailUrl: string;
};

export const DESIGN_STYLES: DesignStyle[] = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean lines, minimal ornamentation, neutral colors',
    colorPalette: ['#FFFFFF', '#F5F5F5', '#E0E0E0', '#9E9E9E', '#212121'],
    typicalMaterials: ['Glass', 'Steel', 'Concrete', 'Leather'],
    keywords: ['minimalist', 'sleek', 'functional', 'open-space'],
    thumbnailUrl: '/styles/modern.jpg'
  },
  {
    id: 'scandinavian',
    name: 'Scandinavian',
    description: 'Light, airy, functional with natural elements',
    colorPalette: ['#FFFFFF', '#F5F5F5', '#E8E8E8', '#D4C4B0', '#8B7355'],
    typicalMaterials: ['Light Wood', 'Wool', 'Cotton', 'Ceramics'],
    keywords: ['hygge', 'natural-light', 'functional', 'cozy'],
    thumbnailUrl: '/styles/scandinavian.jpg'
  },
  {
    id: 'industrial',
    name: 'Industrial',
    description: 'Raw, unfinished look with exposed elements',
    colorPalette: ['#2D2D2D', '#4A4A4A', '#8B7355', '#C0A080', '#FFD700'],
    typicalMaterials: ['Exposed Brick', 'Metal', 'Reclaimed Wood', 'Concrete'],
    keywords: ['raw', 'exposed', 'urban', 'loft'],
    thumbnailUrl: '/styles/industrial.jpg'
  },
  {
    id: 'mid-century',
    name: 'Mid-Century Modern',
    description: 'Organic shapes, bold colors, tapered legs',
    colorPalette: ['#FF6B35', '#F7931E', '#FFD23F', '#06D6A0', '#118AB2'],
    typicalMaterials: ['Teak', 'Walnut', 'Plastic', 'Metal', 'Velvet'],
    keywords: ['retro', 'organic', 'bold', 'iconic'],
    thumbnailUrl: '/styles/mid-century.jpg'
  },
  {
    id: 'bohemian',
    name: 'Bohemian',
    description: 'Eclectic, colorful, layered textures and patterns',
    colorPalette: ['#8B4513', '#D2691E', '#FF7F50', '#FFD700', '#8FBC8F'],
    typicalMaterials: ['Rattan', 'Macrame', 'Textiles', 'Plants', 'Vintage'],
    keywords: ['eclectic', 'layered', 'global', 'free-spirited'],
    thumbnailUrl: '/styles/bohemian.jpg'
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Essential elements only, maximum functionality',
    colorPalette: ['#FFFFFF', '#F5F5F5', '#E0E0E0', '#9E9E9E', '#000000'],
    typicalMaterials: ['White Oak', 'Glass', 'Steel', 'Stone'],
    keywords: ['essential', 'clean', 'uncluttered', 'zen'],
    thumbnailUrl: '/styles/minimalist.jpg'
  }
];

export const ROOM_TYPES = [
  { id: 'LIVING_ROOM', name: 'Living Room', icon: '🛋️' },
  { id: 'BEDROOM', name: 'Bedroom', icon: '🛏️' },
  { id: 'KITCHEN', name: 'Kitchen', icon: '🍳' },
  { id: 'BATHROOM', name: 'Bathroom', icon: '🛁' },
  { id: 'OFFICE', name: 'Home Office', icon: '💻' },
  { id: 'DINING_ROOM', name: 'Dining Room', icon: '🍽️' },
  { id: 'OUTDOOR', name: 'Outdoor', icon: '🌿' }
];

export const FURNITURE_CATEGORIES = [
  'SOFA', 'CHAIR', 'TABLE', 'BED', 'STORAGE', 'LIGHTING', 'DECOR', 'RUG', 'CURTAIN'
] as const;