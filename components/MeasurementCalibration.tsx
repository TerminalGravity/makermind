'use client'

import { useState } from 'react'
import { REFERENCE_OBJECTS, type ReferenceObject } from '@/lib/measurements'

interface MeasurementCalibrationProps {
  onCalibrated: (scaleMMperPixel: number) => void
  onSkip: () => void
}

export default function MeasurementCalibration({ 
  onCalibrated, 
  onSkip 
}: MeasurementCalibrationProps) {
  const [selectedRef, setSelectedRef] = useState<string>('credit_card')
  const [step, setStep] = useState<'select' | 'measure'>('select')

  const referenceOptions = Object.entries(REFERENCE_OBJECTS).map(([key, obj]) => ({
    key,
    ...obj,
  }))

  const handleMeasure = () => {
    // In real implementation, this would use computer vision to detect the reference object
    // For MVP, we'll estimate based on the frame width
    const estimatedScale = REFERENCE_OBJECTS[selectedRef].width_mm / 300 // Assume 300px reference
    onCalibrated(estimatedScale)
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-xl font-bold">Calibrate Measurements</h2>
        <p className="text-gray-400 text-sm">
          For precise dimensions, place a reference object in frame
        </p>
      </div>

      {step === 'select' && (
        <>
          {/* Reference Object Selection */}
          <div className="grid grid-cols-2 gap-3">
            {referenceOptions.slice(0, 6).map((ref) => (
              <button
                key={ref.key}
                onClick={() => setSelectedRef(ref.key)}
                className={`p-4 rounded-xl border-2 text-left transition-all ${
                  selectedRef === ref.key
                    ? 'border-maker-500 bg-maker-500/10'
                    : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                }`}
              >
                <div className="font-medium text-sm">{ref.name}</div>
                <div className="text-xs text-gray-500">
                  {ref.width_mm}×{ref.height_mm}mm
                </div>
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={onSkip}
              className="flex-1 py-3 px-4 bg-gray-800 rounded-xl text-gray-300
                         hover:bg-gray-700 transition-colors"
            >
              Skip (AI Estimate)
            </button>
            <button
              onClick={() => setStep('measure')}
              className="flex-1 py-3 px-4 bg-maker-500 rounded-xl font-medium
                         hover:bg-maker-400 transition-colors"
            >
              Use {REFERENCE_OBJECTS[selectedRef].name}
            </button>
          </div>
        </>
      )}

      {step === 'measure' && (
        <div className="space-y-4">
          <div className="bg-gray-800/50 rounded-xl p-4 text-center">
            <div className="text-4xl mb-2">📐</div>
            <p className="text-sm text-gray-300">
              Place your <strong>{REFERENCE_OBJECTS[selectedRef].name}</strong> in the camera view
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Make sure it's flat and fully visible
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setStep('select')}
              className="flex-1 py-3 px-4 bg-gray-800 rounded-xl text-gray-300
                         hover:bg-gray-700 transition-colors"
            >
              ← Back
            </button>
            <button
              onClick={handleMeasure}
              className="flex-1 py-3 px-4 bg-maker-500 rounded-xl font-medium
                         hover:bg-maker-400 transition-colors"
            >
              Capture & Calibrate
            </button>
          </div>
        </div>
      )}

      {/* Accuracy Note */}
      <div className="text-center text-xs text-gray-500">
        <p>
          💡 iPhone Pro users: LiDAR provides automatic precision measurements
        </p>
      </div>
    </div>
  )
}
