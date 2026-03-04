'use client'

import type { DemoRoom, DemoSurface } from '@/lib/demo'

interface DemoSurfacePickerProps {
  room: DemoRoom
  onSelect: (surface: DemoSurface) => void
}

export default function DemoSurfacePicker({ room, onSelect }: DemoSurfacePickerProps) {
  const surfaceIcons: Record<string, string> = {
    desk_corner: '📐',
    desk_edge: '📏',
    shelf: '📚',
    wall: '🧱',
    drawer: '🗄️',
    nightstand: '🛋️',
    kitchen_counter: '🔪',
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold">{room.name}</h1>
        <p className="text-gray-400 text-sm">
          Select a surface to design something for
        </p>
      </div>

      {/* Surfaces */}
      <div className="space-y-4">
        {room.surfaces.map((surface) => (
          <button
            key={surface.id}
            onClick={() => onSelect(surface)}
            className="w-full bg-gray-800/50 hover:bg-gray-800 border border-gray-700 
                       hover:border-maker-500/50 rounded-xl overflow-hidden text-left 
                       transition-all group"
          >
            {/* Surface Preview */}
            <div 
              className="h-32 bg-gradient-to-br from-gray-700 to-gray-800 relative"
              style={{
                background: `linear-gradient(135deg, #4a3520 0%, #2d1f12 100%)`,
              }}
            >
              {/* Dimensions overlay */}
              <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur px-2 py-1 rounded text-xs font-mono">
                {surface.dimensions.width}×{surface.dimensions.depth}mm
              </div>

              {/* Icon */}
              <div className="absolute top-2 left-2 w-10 h-10 bg-black/40 backdrop-blur rounded-lg
                              flex items-center justify-center text-xl">
                {surfaceIcons[surface.type] || '📍'}
              </div>
            </div>

            {/* Info */}
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-white group-hover:text-maker-400 transition-colors">
                    {surface.name}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {surface.material}
                  </p>
                </div>
                <svg 
                  className="w-5 h-5 text-gray-500 group-hover:text-maker-400 transition-colors mt-1"
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>

              {/* Suggested designs */}
              <div className="mt-3 flex flex-wrap gap-2">
                {surface.suggestedDesigns.slice(0, 2).map((design, i) => (
                  <span 
                    key={i}
                    className="px-2 py-1 bg-gray-700/50 text-gray-300 text-xs rounded-md"
                  >
                    {design.name}
                  </span>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
