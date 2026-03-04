'use client'

import type { DemoRoom } from '@/lib/demo'

interface DemoRoomPickerProps {
  rooms: DemoRoom[]
  onSelect: (room: DemoRoom) => void
}

export default function DemoRoomPicker({ rooms, onSelect }: DemoRoomPickerProps) {
  const roomIcons: Record<string, string> = {
    'home-office': '🖥️',
    'bedroom': '🛏️',
    'kitchen': '🍳',
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold">Demo Mode</h1>
        <p className="text-gray-400 text-sm">
          Explore pre-scanned rooms to see how MakerMind works
        </p>
      </div>

      {/* Info Card */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4">
        <div className="flex gap-3">
          <span className="text-2xl">💡</span>
          <div className="text-sm">
            <p className="text-amber-200 font-medium">Interactive Demo</p>
            <p className="text-amber-200/70">
              Select a room to explore surfaces and see AI-generated designs in action.
            </p>
          </div>
        </div>
      </div>

      {/* Room Cards */}
      <div className="space-y-3">
        <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wider">
          Choose a Room
        </h2>
        
        {rooms.map((room) => (
          <button
            key={room.id}
            onClick={() => onSelect(room)}
            className="w-full bg-gray-800/50 hover:bg-gray-800 border border-gray-700 
                       hover:border-gray-600 rounded-xl p-4 text-left transition-all
                       group"
          >
            <div className="flex items-center gap-4">
              {/* Icon */}
              <div className="w-14 h-14 bg-gray-700 rounded-xl flex items-center justify-center
                              group-hover:bg-gray-600 transition-colors text-2xl">
                {roomIcons[room.id] || '🏠'}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-white group-hover:text-maker-400 transition-colors">
                  {room.name}
                </h3>
                <p className="text-sm text-gray-400 truncate">
                  {room.description}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {room.surfaces.length} surfaces to explore
                </p>
              </div>

              {/* Arrow */}
              <svg 
                className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
