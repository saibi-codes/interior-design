import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import type { User, Room, Product, DesignProject } from './types';

const DATA_DIR = join(process.cwd(), 'data');
const USERS_FILE = join(DATA_DIR, 'users.json');
const ROOMS_FILE = join(DATA_DIR, 'rooms.json');
const PRODUCTS_FILE = join(DATA_DIR, 'products.json');
const PROJECTS_FILE = join(DATA_DIR, 'projects.json');

function ensureDataDir() {
  if (!existsSync(DATA_DIR)) {
    mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJSON<T>(file: string, fallback: T): T {
  ensureDataDir();
  if (!existsSync(file)) return fallback;
  try {
    return JSON.parse(readFileSync(file, 'utf-8')) as T;
  } catch {
    return fallback;
  }
}

function writeJSON<T>(file: string, data: T) {
  ensureDataDir();
  writeFileSync(file, JSON.stringify(data, null, 2), 'utf-8');
}

const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Nordic Sofa',
    description: 'Minimalist 3-seater sofa with solid oak legs',
    category: 'SOFA',
    style: ['scandinavian', 'modern', 'minimalist'],
    price: 1299,
    currency: 'USD',
    dimensions: { width: 210, depth: 90, height: 75 },
    colors: ['#F5F5F5', '#E0E0E0', '#9E9E9E', '#212121'],
    materials: ['Fabric', 'Oak Wood'],
    modelUrl: '/models/nordic-sofa.glb',
    thumbnailUrl: '/products/nordic-sofa.jpg',
    tags: ['3-seater', 'oak-legs', 'minimalist'],
    inStock: true,
    rating: 4.8,
    reviewCount: 124
  },
  {
    id: 'prod-2',
    name: 'Eames Lounge Chair Replica',
    description: 'Iconic mid-century lounge chair with ottoman',
    category: 'CHAIR',
    style: ['mid-century', 'modern'],
    price: 899,
    currency: 'USD',
    dimensions: { width: 85, depth: 90, height: 85 },
    colors: ['#000000', '#8B4513', '#FFFFFF'],
    materials: ['Leather', 'Rosewood', 'Aluminum'],
    modelUrl: '/models/eames-chair.glb',
    thumbnailUrl: '/products/eames-chair.jpg',
    tags: ['iconic', 'lounge', 'ottoman'],
    inStock: true,
    rating: 4.9,
    reviewCount: 89
  },
  {
    id: 'prod-3',
    name: 'Industrial Coffee Table',
    description: 'Reclaimed wood top with black steel frame',
    category: 'TABLE',
    style: ['industrial', 'modern', 'minimalist'],
    price: 449,
    currency: 'USD',
    dimensions: { width: 120, depth: 70, height: 45 },
    colors: ['#8B7355', '#2D2D2D'],
    materials: ['Reclaimed Wood', 'Steel'],
    modelUrl: '/models/industrial-table.glb',
    thumbnailUrl: '/products/industrial-table.jpg',
    tags: ['reclaimed', 'steel-frame', 'industrial'],
    inStock: true,
    rating: 4.6,
    reviewCount: 67
  },
  {
    id: 'prod-4',
    name: 'Scandi Floor Lamp',
    description: 'Adjustable arc lamp with fabric shade',
    category: 'LIGHTING',
    style: ['scandinavian', 'modern', 'minimalist'],
    price: 189,
    currency: 'USD',
    dimensions: { width: 40, depth: 40, height: 180 },
    colors: ['#FFFFFF', '#F5F5F5', '#000000'],
    materials: ['Steel', 'Fabric', 'Marble Base'],
    modelUrl: '/models/scandi-lamp.glb',
    thumbnailUrl: '/products/scandi-lamp.jpg',
    tags: ['arc', 'adjustable', 'marble'],
    inStock: true,
    rating: 4.7,
    reviewCount: 53
  },
  {
    id: 'prod-5',
    name: 'Bohemian Area Rug',
    description: 'Handwoven jute and wool blend with geometric pattern',
    category: 'RUG',
    style: ['bohemian', 'scandinavian'],
    price: 279,
    currency: 'USD',
    dimensions: { width: 200, depth: 300, height: 1 },
    colors: ['#8B4513', '#D2691E', '#FFD700', '#8FBC8F'],
    materials: ['Jute', 'Wool'],
    modelUrl: '/models/boho-rug.glb',
    thumbnailUrl: '/products/boho-rug.jpg',
    tags: ['handwoven', 'geometric', 'natural'],
    inStock: true,
    rating: 4.5,
    reviewCount: 41
  },
  {
    id: 'prod-6',
    name: 'Modern Platform Bed',
    description: 'Low-profile bed frame with integrated nightstands',
    category: 'BED',
    style: ['modern', 'minimalist', 'scandinavian'],
    price: 899,
    currency: 'USD',
    dimensions: { width: 180, depth: 210, height: 30 },
    colors: ['#FFFFFF', '#F5F5F5', '#8B7355', '#2D2D2D'],
    materials: ['Solid Wood', 'Upholstered'],
    modelUrl: '/models/platform-bed.glb',
    thumbnailUrl: '/products/platform-bed.jpg',
    tags: ['platform', 'nightstands', 'low-profile'],
    inStock: true,
    rating: 4.8,
    reviewCount: 72
  },
  {
    id: 'prod-7',
    name: 'Mid-Century Sideboard',
    description: '9-drawer credenza with tapered legs',
    category: 'STORAGE',
    style: ['mid-century', 'modern'],
    price: 799,
    currency: 'USD',
    dimensions: { width: 180, depth: 45, height: 75 },
    colors: ['#8B4513', '#D2691E', '#000000'],
    materials: ['Walnut', 'Teak'],
    modelUrl: '/models/midcentury-sideboard.glb',
    thumbnailUrl: '/products/midcentury-sideboard.jpg',
    tags: ['credenza', '9-drawer', 'tapered-legs'],
    inStock: true,
    rating: 4.7,
    reviewCount: 38
  },
  {
    id: 'prod-8',
    name: 'Macrame Wall Hanging',
    description: 'Hand-knotted cotton wall art with wooden dowel',
    category: 'DECOR',
    style: ['bohemian', 'minimalist'],
    price: 89,
    currency: 'USD',
    dimensions: { width: 60, depth: 5, height: 80 },
    colors: ['#FFFFFF', '#F5F5F5', '#E8E8E8'],
    materials: ['Cotton', 'Wood'],
    modelUrl: '/models/macrame.glb',
    thumbnailUrl: '/products/macrame.jpg',
    tags: ['handmade', 'wall-art', 'cotton'],
    inStock: true,
    rating: 4.6,
    reviewCount: 29
  }
];

// User functions
export function findUserByEmail(email: string): User | undefined {
  return readJSON<User[]>(USERS_FILE, []).find(u => u.email.toLowerCase() === email.toLowerCase());
}

export function findUserById(id: string): User | undefined {
  return readJSON<User[]>(USERS_FILE, []).find(u => u.id === id);
}

export function createUser(name: string, email: string, passwordHash: string, role: User['role'] = 'USER'): User {
  const users = readJSON<User[]>(USERS_FILE, []);
  const user: User = {
    id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    email: email.toLowerCase(),
    name,
    passwordHash,
    role,
    createdAt: new Date().toISOString()
  };
  writeJSON(USERS_FILE, [...users, user]);
  return user;
}

export function getAllUsers(): User[] {
  return readJSON<User[]>(USERS_FILE, []);
}

// Room functions
export function getRooms(userId?: string): Room[] {
  const rooms = readJSON<Room[]>(ROOMS_FILE, []);
  if (userId) return rooms.filter(r => r.userId === userId);
  return rooms;
}

export function getRoom(id: string): Room | undefined {
  return getRooms().find(r => r.id === id);
}

export function createRoom(input: Omit<Room, 'id' | 'createdAt' | 'updatedAt'>): Room {
  const rooms = getRooms();
  const now = new Date().toISOString();
  const room: Room = {
    ...input,
    id: `room-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    walls: input.walls || [],
    furniture: input.furniture || [],
    createdAt: now,
    updatedAt: now
  };
  writeJSON(ROOMS_FILE, [...rooms, room]);
  return room;
}

export function updateRoom(id: string, updates: Partial<Room>): Room | undefined {
  const rooms = getRooms();
  const idx = rooms.findIndex(r => r.id === id);
  if (idx === -1) return undefined;
  const room: Room = { ...rooms[idx], ...updates, updatedAt: new Date().toISOString() };
  rooms[idx] = room;
  writeJSON(ROOMS_FILE, rooms);
  return room;
}

export function deleteRoom(id: string): boolean {
  const rooms = getRooms().filter(r => r.id !== id);
  const deleted = rooms.length !== getRooms().length;
  if (deleted) writeJSON(ROOMS_FILE, rooms);
  return deleted;
}

// Product functions
export function getProducts(filters?: { category?: string; style?: string; inStock?: boolean }): Product[] {
  let products = readJSON<Product[]>(PRODUCTS_FILE, []);
  if (products.length === 0) {
    products = SAMPLE_PRODUCTS;
    writeJSON(PRODUCTS_FILE, products);
  }
  if (filters?.category) products = products.filter(p => p.category === filters.category);
  if (filters?.style) products = products.filter(p => p.style.includes(filters.style!));
  if (filters?.inStock) products = products.filter(p => p.inStock);
  return products;
}

export function getProduct(id: string): Product | undefined {
  return getProducts().find(p => p.id === id);
}

export function createProduct(input: Omit<Product, 'id'>): Product {
  const products = getProducts();
  const product: Product = {
    ...input,
    id: `prod-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
  };
  writeJSON(PRODUCTS_FILE, [...products, product]);
  return product;
}

// Project functions
export function getProjects(userId?: string): DesignProject[] {
  const projects = readJSON<DesignProject[]>(PROJECTS_FILE, []);
  if (userId) return projects.filter(p => p.userId === userId);
  return projects;
}

export function getProject(id: string): DesignProject | undefined {
  return getProjects().find(p => p.id === id);
}

export function createProject(input: Omit<DesignProject, 'id' | 'createdAt' | 'updatedAt'>): DesignProject {
  const projects = getProjects();
  const now = new Date().toISOString();
  const project: DesignProject = {
    ...input,
    id: `proj-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    rooms: input.rooms || [],
    aiSuggestions: input.aiSuggestions || [],
    createdAt: now,
    updatedAt: now
  };
  writeJSON(PROJECTS_FILE, [...projects, project]);
  return project;
}

export function updateProject(id: string, updates: Partial<DesignProject>): DesignProject | undefined {
  const projects = getProjects();
  const idx = projects.findIndex(p => p.id === id);
  if (idx === -1) return undefined;
  const project: DesignProject = { ...projects[idx], ...updates, updatedAt: new Date().toISOString() };
  projects[idx] = project;
  writeJSON(PROJECTS_FILE, projects);
  return project;
}

export function deleteProject(id: string): boolean {
  const projects = getProjects().filter(p => p.id !== id);
  const deleted = projects.length !== getProjects().length;
  if (deleted) writeJSON(PROJECTS_FILE, projects);
  return deleted;
}

// Seed functions
export function seedDemoData() {
  if (getProducts().length === 0) {
    writeJSON(PRODUCTS_FILE, SAMPLE_PRODUCTS);
  }
}

export function publicUser(user: User) {
  return { id: user.id, email: user.email, name: user.name, role: user.role };
}