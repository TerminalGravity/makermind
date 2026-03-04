'use client'

import { useState } from 'react'
import type { ScannedArea, SpaceSuggestion } from '@/lib/suggestions'

interface HouseScanProps {
  areas: ScannedArea[]
  onScanNew: () => void
  onSelectSuggestion: (area: ScannedArea, suggestion: SpaceSuggestion) => void
}

export default function HouseScan({ areas, onScanNew, onSelectSuggestion }: HouseScanProps) {
  const [expandedArea, setExpandedArea] = useState<string | null>(null)
  const [filter, setFilter] = useState<'all' | 'high-confidence'>('all')

  const totalSuggestions = areas.reduce((sum, area) => sum + area.suggestions.length, 0)
  const highConfidenceSuggestions = areas.reduce(
    (sum, area) => sum + area.suggestions.filter((s) => s.confidence > 0.8).length,
    0
  )

  const filteredAreas = filter === 'high-confidence'
    ? areas.map((area) => ({
        ...area,
        suggestions: area.suggestions.filter((s) => s.confidence > 0.8),
      })).filter((area) => area.suggestions.length > 0)
    : areas

  const roomIcons: Record<string, string> = {
    'home-office': '🖥️',
    office: '🖥️',
    bedroom: '🛏️',
    kitchen: '🍳',
    bathroom: '🚿',
    garage: '🔧',
    'living-room': '🛋️',
    closet: '👔',
    default: '🏠',
  }

  const getIcon = (room: string) => roomIcons[room.toLowerCase()] || roomIcons.default

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">Your House</h1>
          <p className="text-gray-400 text-sm mt-1">
            {areas.length} areas scanned • {totalSuggestions} design ideas
          </p>
        </div>
        <button
          onClick={onScanNew}
          className="px-4 py-2 bg-maker-500 hover:bg-maker-400 rounded-xl text-sm font-medium
                     transition-colors flex items-center gap-2"
        >
          <span>+</span> Scan Area
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-gray-800/50 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-maker-400">{areas.length}</div>
          <div className="text-xs text-gray-500">Areas</div>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-maker-400">{totalSuggestions}</div>
          <div className="text-xs text-gray-500">Ideas</div>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-amber-400">{highConfidenceSuggestions}</div>
          <div className="text-xs text-gray-500">Top Picks</div>
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            filter === 'all'
              ? 'bg-maker-500 text-white'
              : 'bg-gray-800 text-gray-400 hover:text-white'
          }`}
        >
          All Ideas
        </button>
        <button
          onClick={() => setFilter('high-confidence')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
            filter === 'high-confidence'
              ? 'bg-amber-500 text-white'
              : 'bg-gray-800 text-gray-400 hover:text-white'
          }`}
        >
          <span>⭐</span> Top Picks
        </button>
      </div>

      {/* Areas */}
      {areas.length === 0 ? (
        <div className="bg-gray-800/30 border-2 border-dashed border-gray-700 rounded-xl p-8 text-center">
          <div className="text-4xl mb-3">📸</div>
          <h3 className="font-semibold mb-2">No areas scanned yet</h3>
          <p className="text-gray-400 text-sm mb-4">
            Walk around your house and scan different areas. AI will suggest useful designs for each spot.
          </p>
          <button
            onClick={onScanNew}
            className="px-6 py-3 bg-maker-500 hover:bg-maker-400 rounded-xl font-medium transition-colors"
          >
            Start Scanning
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredAreas.map((area) => (
            <div
              key={area.id}
              className="bg-gray-800/50 rounded-xl overflow-hidden border border-gray-700"
            >
              {/* Area Header */}
              <button
                onClick={() => setExpandedArea(expandedArea === area.id ? null : area.id)}
                className="w-full p-4 flex items-center gap-4 text-left hover:bg-gray-700/30 transition-colors"
              >
                <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center text-xl">
                  {getIcon(area.room)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold truncate">{area.name}</h3>
                    <span className="px-2 py-0.5 bg-gray-700 rounded text-xs text-gray-400">
                      {area.room}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400">
                    {area.dimensions.width}×{area.dimensions.depth}mm • {area.material}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-maker-400 font-medium">{area.suggestions.length}</div>
                  <div className="text-xs text-gray-500">ideas</div>
                </div>
                <svg
                  className={`w-5 h-5 text-gray-500 transition-transform ${
                    expandedArea === area.id ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Suggestions */}
              {expandedArea === area.id && (
                <div className="border-t border-gray-700 p-4 space-y-3">
                  {area.suggestions.map((suggestion) => (
                    <button
                      key={suggestion.id}
                      onClick={() => onSelectSuggestion(area, suggestion)}
                      className="w-full p-4 bg-gray-700/30 hover:bg-gray-700/50 rounded-xl text-left
                                 transition-colors group"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium group-hover:text-maker-400 transition-colors">
                              {suggestion.title}
                            </h4>
                            {suggestion.confidence > 0.8 && (
                              <span className="text-amber-400 text-sm">⭐</span>
                            )}
                          </div>
                          <p className="text-sm text-gray-400 mt-1">{suggestion.description}</p>
                          <p className="text-xs text-gray-500 mt-2 italic">
                            "{suggestion.reasoning}"
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-sm font-mono text-gray-400">{suggestion.estimatedTime}</div>
                          <div className="text-xs text-gray-500 mt-1">print time</div>
                        </div>
                      </div>
                    </button>
                  ))}

                  {/* Rescan button */}
                  <button className="w-full py-3 text-center text-sm text-gray-500 hover:text-gray-300 transition-colors">
                    ↻ Rescan this area
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
