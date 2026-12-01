import { DesignProject, Room, Product, DESIGN_STYLES, AISuggestion } from './types';

const AI_PROVIDER = process.env.AI_PROVIDER || 'mock';
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

export async function generateDesignSuggestions(project: DesignProject, rooms: Room[]): Promise<AISuggestion[]> {
  if (AI_PROVIDER === 'openai' && OPENAI_API_KEY) {
    return generateWithOpenAI(project, rooms);
  }
  return generateMockSuggestions(project, rooms);
}

async function generateWithOpenAI(project: DesignProject, rooms: Room[]): Promise<AISuggestion[]> {
  const prompt = buildDesignPrompt(project, rooms);

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4-turbo-preview',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 2000
      })
    });

    const data = await response.json();
    return parseAIResponse(data.choices[0].message.content, project.id);
  } catch (error) {
    console.error('OpenAI error:', error);
    return generateMockSuggestions(project, rooms);
  }
}

function generateMockSuggestions(project: DesignProject, rooms: Room[]): AISuggestion[] {
  const suggestions: AISuggestion[] = [];
  const style = DESIGN_STYLES.find(s => s.id === project.style) || DESIGN_STYLES[0];

  suggestions.push({
    id: `ai-${Date.now()}-layout`,
    projectId: project.id,
    type: 'LAYOUT',
    title: 'Optimize Room Flow',
    description: `Based on your ${rooms.length} room(s), consider creating clear pathways between furniture pieces. Maintain at least 36" clearance for traffic flow.`,
    confidence: 0.92,
    data: { clearance: 36, priority: 'high' },
    accepted: false,
    createdAt: new Date().toISOString()
  });

  suggestions.push({
    id: `ai-${Date.now()}-color`,
    projectId: project.id,
    type: 'COLOR_PALETTE',
    title: `${style.name} Color Palette`,
    description: `For your ${style.name.toLowerCase()} style, use this curated palette: ${style.colorPalette.slice(0, 3).join(', ')} with ${style.colorPalette[3]} as accent.`,
    confidence: 0.88,
    data: { palette: style.colorPalette, accentIndex: 3 },
    accepted: false,
    createdAt: new Date().toISOString()
  });

  suggestions.push({
    id: `ai-${Date.now()}-furniture`,
    projectId: project.id,
    type: 'FURNITURE',
    title: 'Furniture Scale Optimization',
    description: 'Large rooms benefit from anchored seating groups. Consider a sectional sofa for living areas over 200 sq ft.',
    confidence: 0.85,
    data: { roomSizeThreshold: 200, recommendation: 'sectional' },
    accepted: false,
    createdAt: new Date().toISOString()
  });

  suggestions.push({
    id: `ai-${Date.now()}-lighting`,
    projectId: project.id,
    type: 'LIGHTING',
    title: 'Layered Lighting Plan',
    description: 'Combine ambient (ceiling), task (reading), and accent (artwork) lighting. Target 3-4 light sources per room.',
    confidence: 0.9,
    data: { layers: ['ambient', 'task', 'accent'], count: 3 },
    accepted: false,
    createdAt: new Date().toISOString()
  });

  return suggestions;
}

function buildDesignPrompt(project: DesignProject, rooms: Room[]): string {
  return `
Design Project: ${project.name}
Style: ${project.style}
Budget: $${project.budget}
Rooms: ${rooms.map(r => `${r.name} (${r.type}, ${r.width}x${r.length}ft)`).join(', ')}
Current Furniture: ${rooms.flatMap(r => r.furniture).length} pieces

Generate 4 AI suggestions covering: layout optimization, color palette, furniture selection, and lighting design.
Return as JSON array with: type, title, description, confidence (0-1), data object.
  `.trim();
}

function parseAIResponse(content: string, projectId: string): AISuggestion[] {
  try {
    const parsed = JSON.parse(content);
    return parsed.map((s: any, i: number) => ({
      id: `ai-${projectId}-${i}`,
      projectId,
      ...s,
      createdAt: new Date().toISOString()
    }));
  } catch {
    return [];
  }
}

const SYSTEM_PROMPT = `You are an expert interior designer AI. Generate practical, personalized design suggestions.
Return only valid JSON array with suggestions. Each suggestion must have: type (LAYOUT|COLOR_PALETTE|FURNITURE|LIGHTING|STYLE), title, description, confidence (0-1), data object.`;

export async function generateRoomLayout(room: Room, style: string): Promise<{ furniture: any[]; layout: string }> {
  if (AI_PROVIDER === 'openai' && OPENAI_API_KEY) {
    return generateLayoutWithAI(room, style);
  }
  return generateMockLayout(room, style);
}

function generateMockLayout(room: Room, style: string): { furniture: any[]; layout: string } {
  const baseLayout = `
  ${style.charAt(0).toUpperCase() + style.slice(1)} layout for ${room.name}:
  - Anchor furniture along longest wall
  - Create conversation areas with 36" clearance
  - Balance visual weight across the room
  - Use rugs to define zones
  `;

  return {
    furniture: [],
    layout: baseLayout
  };
}

async function generateLayoutWithAI(room: Room, style: string): Promise<{ furniture: any[]; layout: string }> {
  // Implementation for OpenAI layout generation
  return generateMockLayout(room, style);
}

export async function suggestColorPalette(roomType: string, style: string, preferences?: string[]): Promise<string[]> {
  const styleDef = DESIGN_STYLES.find(s => s.id === style) || DESIGN_STYLES[0];

  if (preferences && preferences.length > 0) {
    return preferences;
  }

  return styleDef.colorPalette;
}

export async function estimateProjectCost(project: DesignProject, products: Product[]): Promise<{
  estimatedCost: number;
  breakdown: { category: string; cost: number; items: number }[];
}> {
  const totalFurniture = products.filter(p => p.inStock).length;
  const avgPrice = products.reduce((sum, p) => sum + p.price, 0) / (products.length || 1);

  const breakdown = [
    { category: 'Furniture', cost: avgPrice * Math.min(totalFurniture, 10), items: Math.min(totalFurniture, 10) },
    { category: 'Lighting', cost: project.budget * 0.15, items: 3 },
    { category: 'Decor & Textiles', cost: project.budget * 0.1, items: 5 },
    { category: 'Installation', cost: project.budget * 0.1, items: 1 }
  ];

  const estimatedCost = breakdown.reduce((sum, b) => sum + b.cost, 0);

  return { estimatedCost, breakdown };
}