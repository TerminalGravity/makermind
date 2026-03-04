'use client'

import { useState } from 'react'
import { 
  type BambuPrinter, 
  type BambuMaterial,
  type BambuPrintSettings,
  QUALITY_LAYER_HEIGHTS,
  getRecommendedSettings,
  estimatePrint,
} from '@/lib/bambu'

interface PrinterSettingsProps {
  volumeMM3: number
  onSettingsChange: (settings: BambuPrintSettings) => void
}

const PRINTERS: { id: BambuPrinter; name: string; tier: string }[] = [
  { id: 'Bambu Lab A1 mini', name: 'A1 mini', tier: 'Entry' },
  { id: 'Bambu Lab A1', name: 'A1', tier: 'Entry' },
  { id: 'Bambu Lab P1S', name: 'P1S', tier: 'Core' },
  { id: 'Bambu Lab P1P', name: 'P1P', tier: 'Core' },
  { id: 'Bambu Lab X1-Carbon', name: 'X1 Carbon', tier: 'Pro' },
]

const MATERIALS: { id: BambuMaterial; name: string; type: string }[] = [
  { id: 'Bambu PLA Basic', name: 'PLA Basic', type: 'Easy' },
  { id: 'Bambu PLA Matte', name: 'PLA Matte', type: 'Easy' },
  { id: 'Bambu PETG Basic', name: 'PETG Basic', type: 'Functional' },
  { id: 'Bambu ABS', name: 'ABS', type: 'Functional' },
  { id: 'Bambu TPU 95A', name: 'TPU 95A', type: 'Flexible' },
  { id: 'Bambu PA6-CF', name: 'PA6-CF', type: 'Engineering' },
]

export default function PrinterSettings({ volumeMM3, onSettingsChange }: PrinterSettingsProps) {
  const [settings, setSettings] = useState<BambuPrintSettings>(
    getRecommendedSettings('functional_part', 'Bambu Lab P1S')
  )

  const estimate = estimatePrint(volumeMM3, settings)

  const updateSettings = (partial: Partial<BambuPrintSettings>) => {
    const newSettings = { ...settings, ...partial }
    setSettings(newSettings)
    onSettingsChange(newSettings)
  }

  return (
    <div className="space-y-6">
      {/* Printer Selection */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-300">Printer</label>
        <div className="grid grid-cols-3 gap-2">
          {PRINTERS.map((p) => (
            <button
              key={p.id}
              onClick={() => updateSettings({ printer: p.id })}
              className={`p-3 rounded-lg text-center transition-all ${
                settings.printer === p.id
                  ? 'bg-maker-500 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              <div className="font-medium text-sm">{p.name}</div>
              <div className="text-xs opacity-70">{p.tier}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Material Selection */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-300">Material</label>
        <div className="grid grid-cols-2 gap-2">
          {MATERIALS.map((m) => (
            <button
              key={m.id}
              onClick={() => updateSettings({ material: m.id })}
              className={`p-3 rounded-lg text-left transition-all ${
                settings.material === m.id
                  ? 'bg-maker-500 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              <div className="font-medium text-sm">{m.name}</div>
              <div className="text-xs opacity-70">{m.type}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Quality */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-300">Quality</label>
        <div className="grid grid-cols-4 gap-2">
          {Object.entries(QUALITY_LAYER_HEIGHTS).map(([quality, height]) => (
            <button
              key={quality}
              onClick={() => updateSettings({ quality: quality as BambuPrintSettings['quality'] })}
              className={`p-2 rounded-lg text-center transition-all ${
                settings.quality === quality
                  ? 'bg-maker-500 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              <div className="text-xs font-medium capitalize">{quality}</div>
              <div className="text-xs opacity-70">{height}mm</div>
            </button>
          ))}
        </div>
      </div>

      {/* Infill Slider */}
      <div className="space-y-2">
        <div className="flex justify-between">
          <label className="text-sm font-medium text-gray-300">Infill</label>
          <span className="text-sm text-maker-400">{settings.infill}%</span>
        </div>
        <input
          type="range"
          min="10"
          max="100"
          step="5"
          value={settings.infill}
          onChange={(e) => updateSettings({ infill: parseInt(e.target.value) })}
          className="w-full accent-maker-500"
        />
        <div className="flex justify-between text-xs text-gray-500">
          <span>Light</span>
          <span>Dense</span>
        </div>
      </div>

      {/* Supports */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-300">Supports</label>
        <div className="grid grid-cols-4 gap-2">
          {(['none', 'normal', 'tree', 'organic'] as const).map((type) => (
            <button
              key={type}
              onClick={() => updateSettings({ supports: type })}
              className={`p-2 rounded-lg text-center text-xs transition-all ${
                settings.supports === type
                  ? 'bg-maker-500 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {type === 'none' ? 'None' : type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Print Estimate */}
      <div className="bg-gray-800/50 rounded-xl p-4 space-y-3">
        <h3 className="font-medium text-gray-300">Print Estimate</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <div className="text-xs text-gray-500">Time</div>
            <div className="font-mono">
              {estimate.time_minutes < 60 
                ? `${estimate.time_minutes}m`
                : `${Math.floor(estimate.time_minutes / 60)}h ${estimate.time_minutes % 60}m`
              }
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500">Material</div>
            <div className="font-mono">{estimate.material_grams}g</div>
          </div>
          <div>
            <div className="text-xs text-gray-500">Cost</div>
            <div className="font-mono">${estimate.cost_usd.toFixed(2)}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
