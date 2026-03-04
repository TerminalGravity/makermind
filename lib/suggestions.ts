/**
 * MakerMind AI Suggestions
 * 
 * Analyzes scanned spaces and suggests useful designs
 */

export interface SpaceSuggestion {
  id: string
  title: string
  description: string
  template: string
  confidence: number // 0-1, how confident AI is this would be useful
  reasoning: string
  estimatedTime: string
  dimensions?: {
    width: number
    depth: number
    height: number
  }
}

export interface ScannedArea {
  id: string
  name: string
  room: string
  surfaceType: SurfaceType
  dimensions: {
    width: number
    depth: number
    height?: number
  }
  material: string
  nearbyObjects: string[]
  videoUrl?: string
  thumbnailUrl?: string
  scannedAt: Date
  suggestions: SpaceSuggestion[]
}

export type SurfaceType =
  | 'desk'
  | 'shelf'
  | 'counter'
  | 'nightstand'
  | 'drawer'
  | 'wall'
  | 'floor'
  | 'cabinet'
  | 'closet'
  | 'bathroom'
  | 'garage'
  | 'other'

export interface HouseScan {
  id: string
  name: string
  createdAt: Date
  updatedAt: Date
  areas: ScannedArea[]
  totalSuggestions: number
}

// Gemini prompt for analyzing a space and suggesting designs
export const SPACE_ANALYSIS_PROMPT = `You are MakerMind, an AI that analyzes physical spaces and suggests useful 3D-printable objects.

Analyze this video of a space. Identify:
1. **Surface type** (desk, shelf, counter, nightstand, drawer, wall, floor, cabinet, closet, bathroom, garage, other)
2. **Approximate dimensions** in millimeters (width × depth, and height if vertical)
3. **Material/finish** (wood, metal, glass, plastic, laminate, etc.)
4. **Nearby objects** that provide context (monitor, phone, keys, etc.)
5. **Pain points** - what's messy, unorganized, or could be improved?

Then suggest 2-4 practical 3D-printable designs that would improve this space. For each suggestion, provide:
- A descriptive title
- Why it would be useful here (based on what you see)
- Which template it uses (phone_stand, cable_organizer, hook, shelf_bracket, container, or custom)
- Estimated print time
- Suggested dimensions that fit the space

Respond in this JSON format:
{
  "analysis": {
    "surfaceType": "desk",
    "dimensions": { "width": 150, "depth": 80 },
    "material": "walnut veneer",
    "nearbyObjects": ["monitor", "keyboard", "coffee mug", "phone"],
    "painPoints": ["cables are messy", "no place for phone", "pens scattered"]
  },
  "suggestions": [
    {
      "id": "suggestion-1",
      "title": "Cable Management Bar",
      "description": "A clip-on bar to route the 4+ cables behind your monitor",
      "template": "cable_organizer",
      "confidence": 0.95,
      "reasoning": "I can see multiple loose cables behind the monitor that would benefit from organization",
      "estimatedTime": "1h 45m",
      "dimensions": { "width": 200, "depth": 30, "height": 25 }
    }
  ]
}

Focus on practical, useful designs - not decorative items. Prioritize solving visible problems.`

// Map surface types to likely useful designs
export const SURFACE_DESIGN_MAP: Record<SurfaceType, string[]> = {
  desk: ['cable_organizer', 'phone_stand', 'container', 'hook'],
  shelf: ['shelf_bracket', 'container', 'hook'],
  counter: ['container', 'phone_stand', 'hook'],
  nightstand: ['phone_stand', 'container', 'hook'],
  drawer: ['container', 'divider'],
  wall: ['hook', 'shelf_bracket'],
  floor: ['container', 'stand'],
  cabinet: ['container', 'shelf_bracket', 'hook'],
  closet: ['hook', 'container', 'shelf_bracket', 'divider'],
  bathroom: ['container', 'hook', 'shelf_bracket'],
  garage: ['hook', 'container', 'shelf_bracket', 'tool_holder'],
  other: ['container', 'hook'],
}

// Common suggestions by room type
export const ROOM_SUGGESTIONS: Record<string, string[]> = {
  'home-office': [
    'Cable management under desk',
    'Phone/tablet charging stand',
    'Headphone hook',
    'Pen/stylus holder',
    'Webcam mount',
    'Monitor riser with storage',
  ],
  bedroom: [
    'Nightstand phone dock',
    'Jewelry/watch tray',
    'Glasses holder',
    'Cord management for chargers',
    'Closet shelf dividers',
    'Drawer organizers',
  ],
  kitchen: [
    'Utensil holder',
    'Spice rack insert',
    'Lid organizer',
    'Tablet recipe stand',
    'Under-cabinet hooks',
    'Bag clip holder',
  ],
  bathroom: [
    'Toothbrush holder',
    'Razor stand',
    'Towel hooks',
    'Shelf risers',
    'Cabinet organizers',
  ],
  garage: [
    'Tool hooks',
    'Cord wrap holders',
    'Small parts bins',
    'Wall-mount brackets',
    'Extension cord holders',
  ],
  'living-room': [
    'Remote control holder',
    'Coaster set',
    'Plant pot covers',
    'Cable management',
    'Bookshelf organizers',
  ],
}

// Helper to generate suggestion ID
export function generateSuggestionId(): string {
  return `sug_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

// Helper to estimate print time based on volume
export function estimatePrintTime(dimensions: { width: number; depth: number; height: number }): string {
  const volumeMM3 = dimensions.width * dimensions.depth * dimensions.height
  const volumeCC = volumeMM3 / 1000
  
  // Rough estimate: 10cc/hour at standard settings
  const hours = volumeCC / 10
  
  if (hours < 1) {
    return `${Math.round(hours * 60)}m`
  } else if (hours < 10) {
    const h = Math.floor(hours)
    const m = Math.round((hours - h) * 60)
    return `${h}h ${m}m`
  } else {
    return `${Math.round(hours)}h`
  }
}
