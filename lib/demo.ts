/**
 * MakerMind Demo Mode
 * 
 * Pre-loaded room scans and surfaces for demonstrating the app
 * without requiring camera access.
 */

export interface DemoRoom {
  id: string
  name: string
  description: string
  thumbnail: string
  surfaces: DemoSurface[]
}

export interface DemoSurface {
  id: string
  name: string
  type: SurfaceType
  dimensions: {
    width: number  // mm
    depth: number  // mm
    height?: number // mm (for vertical surfaces)
  }
  material: string
  suggestedDesigns: SuggestedDesign[]
  image: string
}

export type SurfaceType = 
  | 'desk_corner'
  | 'desk_edge'
  | 'shelf'
  | 'wall'
  | 'drawer'
  | 'nightstand'
  | 'kitchen_counter'

export interface SuggestedDesign {
  name: string
  template: string
  description: string
  estimatedTime: string
}

// ============================================================================
// Demo Rooms
// ============================================================================

export const DEMO_ROOMS: DemoRoom[] = [
  {
    id: 'home-office',
    name: 'Home Office',
    description: 'Modern desk setup with monitor, keyboard, and accessories',
    thumbnail: '/demo/rooms/home-office-thumb.jpg',
    surfaces: [
      {
        id: 'desk-corner-left',
        name: 'Left Desk Corner',
        type: 'desk_corner',
        dimensions: { width: 82, depth: 54 },
        material: 'Walnut veneer',
        image: '/demo/surfaces/desk-corner-left.jpg',
        suggestedDesigns: [
          {
            name: 'AirPods + Watch Stand',
            template: 'phone_stand',
            description: 'Combined charging dock for AirPods Pro and Apple Watch',
            estimatedTime: '1h 45m',
          },
          {
            name: 'Pen Holder',
            template: 'container',
            description: 'Minimal pen cup that fits the corner perfectly',
            estimatedTime: '45m',
          },
        ],
      },
      {
        id: 'desk-edge-back',
        name: 'Desk Back Edge',
        type: 'desk_edge',
        dimensions: { width: 450, depth: 25 },
        material: 'Walnut veneer',
        image: '/demo/surfaces/desk-edge-back.jpg',
        suggestedDesigns: [
          {
            name: 'Cable Management Bar',
            template: 'cable_organizer',
            description: '6-slot cable organizer for monitor, keyboard, and chargers',
            estimatedTime: '2h 15m',
          },
          {
            name: 'Monitor Light Mount',
            template: 'hook',
            description: 'Clip-on mount for LED light bar',
            estimatedTime: '55m',
          },
        ],
      },
      {
        id: 'under-desk',
        name: 'Under Desk',
        type: 'desk_edge',
        dimensions: { width: 300, depth: 50, height: 40 },
        material: 'Walnut veneer',
        image: '/demo/surfaces/under-desk.jpg',
        suggestedDesigns: [
          {
            name: 'Headphone Hook',
            template: 'hook',
            description: 'Under-desk hook for headphones',
            estimatedTime: '35m',
          },
          {
            name: 'USB Hub Mount',
            template: 'container',
            description: 'Tray to hold USB hub under desk',
            estimatedTime: '1h 10m',
          },
        ],
      },
    ],
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    description: 'Nightstand and closet organization',
    thumbnail: '/demo/rooms/bedroom-thumb.jpg',
    surfaces: [
      {
        id: 'nightstand-top',
        name: 'Nightstand Top',
        type: 'nightstand',
        dimensions: { width: 150, depth: 120 },
        material: 'White laminate',
        image: '/demo/surfaces/nightstand-top.jpg',
        suggestedDesigns: [
          {
            name: 'Phone + Watch Dock',
            template: 'phone_stand',
            description: 'Angled phone stand with Apple Watch puck holder',
            estimatedTime: '1h 30m',
          },
          {
            name: 'Catch-All Tray',
            template: 'container',
            description: 'Small tray for rings, AirPods, and daily carry',
            estimatedTime: '50m',
          },
        ],
      },
      {
        id: 'closet-shelf',
        name: 'Closet Shelf',
        type: 'shelf',
        dimensions: { width: 600, depth: 300 },
        material: 'Wire shelf',
        image: '/demo/surfaces/closet-shelf.jpg',
        suggestedDesigns: [
          {
            name: 'Shelf Dividers',
            template: 'shelf_bracket',
            description: 'Clip-on dividers for wire shelving',
            estimatedTime: '40m',
          },
          {
            name: 'Hat Stand',
            template: 'hook',
            description: 'Vertical hat organizer',
            estimatedTime: '1h 20m',
          },
        ],
      },
    ],
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    description: 'Counter space and cabinet organization',
    thumbnail: '/demo/rooms/kitchen-thumb.jpg',
    surfaces: [
      {
        id: 'counter-corner',
        name: 'Counter Corner',
        type: 'kitchen_counter',
        dimensions: { width: 200, depth: 200 },
        material: 'Granite',
        image: '/demo/surfaces/counter-corner.jpg',
        suggestedDesigns: [
          {
            name: 'Utensil Holder',
            template: 'container',
            description: 'Sectioned holder for spatulas and spoons',
            estimatedTime: '2h 30m',
          },
          {
            name: 'Tablet Stand',
            template: 'phone_stand',
            description: 'Recipe tablet stand with splash guard',
            estimatedTime: '1h 45m',
          },
        ],
      },
      {
        id: 'cabinet-inside',
        name: 'Inside Cabinet',
        type: 'shelf',
        dimensions: { width: 280, depth: 250, height: 300 },
        material: 'Melamine',
        image: '/demo/surfaces/cabinet-inside.jpg',
        suggestedDesigns: [
          {
            name: 'Spice Rack Insert',
            template: 'shelf_bracket',
            description: 'Tiered spice organizer',
            estimatedTime: '3h 15m',
          },
          {
            name: 'Lid Organizer',
            template: 'container',
            description: 'Vertical slots for pot lids',
            estimatedTime: '2h 45m',
          },
        ],
      },
    ],
  },
]

// ============================================================================
// Demo Conversations
// ============================================================================

export interface DemoConversation {
  surfaceId: string
  messages: Array<{
    role: 'user' | 'assistant'
    content: string
    delay: number // ms before showing
  }>
  resultDesign: {
    name: string
    dimensions: { width: number; depth: number; height: number }
    printTime: string
    material: string
    infill: number
  }
}

export const DEMO_CONVERSATIONS: DemoConversation[] = [
  {
    surfaceId: 'desk-corner-left',
    messages: [
      {
        role: 'assistant',
        content: "I can see your desk corner — it's about 82mm × 54mm of walnut veneer. What would you like me to design for this space?",
        delay: 1500,
      },
      {
        role: 'user',
        content: 'I need something to hold my AirPods and Apple Watch while charging',
        delay: 0,
      },
      {
        role: 'assistant',
        content: "Perfect! I'll design a combined charging stand. A few questions:\n\n1. **AirPods model?** Pro (case) or regular?\n2. **Watch size?** 41mm or 45mm?\n3. **Do you want a cable routing channel** underneath?",
        delay: 2000,
      },
      {
        role: 'user',
        content: 'AirPods Pro, 45mm watch, and yes cable routing please',
        delay: 0,
      },
      {
        role: 'assistant',
        content: "Got it! Here's what I'm designing:\n\n**AirPods + Watch Charging Stand**\n• Fits your 82mm × 54mm corner exactly\n• AirPods Pro case slot (47mm × 22mm)\n• 45mm Apple Watch puck recess\n• Hidden cable channel underneath\n• 15° angle for easy viewing\n\nGenerating your design...",
        delay: 2500,
      },
    ],
    resultDesign: {
      name: 'AirPods + Watch Stand',
      dimensions: { width: 80, depth: 52, height: 45 },
      printTime: '1h 45m',
      material: 'Bambu PLA Matte (Black)',
      infill: 20,
    },
  },
]

// ============================================================================
// Demo Helpers
// ============================================================================

export function getDemoRoom(id: string): DemoRoom | undefined {
  return DEMO_ROOMS.find((room) => room.id === id)
}

export function getDemoSurface(roomId: string, surfaceId: string): DemoSurface | undefined {
  const room = getDemoRoom(roomId)
  return room?.surfaces.find((s) => s.id === surfaceId)
}

export function getDemoConversation(surfaceId: string): DemoConversation | undefined {
  return DEMO_CONVERSATIONS.find((c) => c.surfaceId === surfaceId)
}

// Placeholder images (base64 gradients for demo)
export const DEMO_IMAGES = {
  'desk-corner-left': 'linear-gradient(135deg, #3d2914 0%, #5c4023 50%, #3d2914 100%)',
  'desk-edge-back': 'linear-gradient(180deg, #3d2914 0%, #2a1d0f 100%)',
  'nightstand-top': 'linear-gradient(135deg, #e8e8e8 0%, #d0d0d0 100%)',
}
