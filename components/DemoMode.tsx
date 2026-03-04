'use client'

import { useState } from 'react'
import { DEMO_ROOMS, type DemoRoom, type DemoSurface } from '@/lib/demo'
import DemoRoomPicker from './DemoRoomPicker'
import DemoSurfacePicker from './DemoSurfacePicker'
import DemoChat from './DemoChat'
import DemoResult from './DemoResult'

type DemoState = 'rooms' | 'surfaces' | 'chat' | 'result'

interface DemoModeProps {
  onExit: () => void
}

export default function DemoMode({ onExit }: DemoModeProps) {
  const [state, setState] = useState<DemoState>('rooms')
  const [selectedRoom, setSelectedRoom] = useState<DemoRoom | null>(null)
  const [selectedSurface, setSelectedSurface] = useState<DemoSurface | null>(null)

  const handleRoomSelect = (room: DemoRoom) => {
    setSelectedRoom(room)
    setState('surfaces')
  }

  const handleSurfaceSelect = (surface: DemoSurface) => {
    setSelectedSurface(surface)
    setState('chat')
  }

  const handleDesignComplete = () => {
    setState('result')
  }

  const handleBack = () => {
    switch (state) {
      case 'surfaces':
        setState('rooms')
        setSelectedRoom(null)
        break
      case 'chat':
        setState('surfaces')
        setSelectedSurface(null)
        break
      case 'result':
        setState('chat')
        break
    }
  }

  const handleReset = () => {
    setSelectedRoom(null)
    setSelectedSurface(null)
    setState('rooms')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-lg border-b border-gray-800">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={state === 'rooms' ? onExit : handleBack}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-sm">{state === 'rooms' ? 'Exit Demo' : 'Back'}</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 text-xs rounded-full font-medium">
              DEMO
            </span>
            <span className="font-medium text-sm">MakerMind</span>
          </div>

          <button
            onClick={handleReset}
            className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
          >
            Reset
          </button>
        </div>

        {/* Progress */}
        <div className="flex px-4 pb-2 gap-1">
          {['rooms', 'surfaces', 'chat', 'result'].map((step, i) => (
            <div
              key={step}
              className={`h-1 flex-1 rounded-full transition-colors ${
                ['rooms', 'surfaces', 'chat', 'result'].indexOf(state) >= i
                  ? 'bg-amber-500'
                  : 'bg-gray-700'
              }`}
            />
          ))}
        </div>
      </header>

      {/* Content */}
      <div className="px-4 py-6">
        {state === 'rooms' && (
          <DemoRoomPicker
            rooms={DEMO_ROOMS}
            onSelect={handleRoomSelect}
          />
        )}

        {state === 'surfaces' && selectedRoom && (
          <DemoSurfacePicker
            room={selectedRoom}
            onSelect={handleSurfaceSelect}
          />
        )}

        {state === 'chat' && selectedSurface && (
          <DemoChat
            surface={selectedSurface}
            onComplete={handleDesignComplete}
          />
        )}

        {state === 'result' && selectedSurface && (
          <DemoResult
            surface={selectedSurface}
            onTryReal={onExit}
          />
        )}
      </div>
    </div>
  )
}
