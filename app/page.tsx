'use client'

import { useState } from 'react'
import Landing from '@/components/Landing'
import CameraCapture from '@/components/CameraCapture'
import MeasurementCalibration from '@/components/MeasurementCalibration'
import ChatInterface from '@/components/ChatInterface'
import ModelPreview from '@/components/ModelPreview'
import DemoMode from '@/components/DemoMode'
import HouseScan from '@/components/HouseScan'
import AreaScanner from '@/components/AreaScanner'
import type { ScannedArea, SpaceSuggestion } from '@/lib/suggestions'

type AppState = 'landing' | 'demo' | 'house-scan' | 'area-scanner' | 'calibrate' | 'capture' | 'chat' | 'preview'

export default function Home() {
  const [state, setState] = useState<AppState>('landing')
  const [capturedVideo, setCapturedVideo] = useState<Blob | null>(null)
  const [generatedModel, setGeneratedModel] = useState<string | null>(null)
  const [measurementScale, setMeasurementScale] = useState<number | null>(null)
  
  // House scan state
  const [scannedAreas, setScannedAreas] = useState<ScannedArea[]>([])
  const [selectedSuggestion, setSelectedSuggestion] = useState<{
    area: ScannedArea
    suggestion: SpaceSuggestion
  } | null>(null)

  const handleStart = () => {
    setState('calibrate')
  }

  const handleDemo = () => {
    setState('demo')
  }

  const handleHouseScan = () => {
    setState('house-scan')
  }

  const handleExitDemo = () => {
    setState('landing')
  }

  const handleCalibrated = (scale: number) => {
    setMeasurementScale(scale)
    setState('capture')
  }

  const handleSkipCalibration = () => {
    setMeasurementScale(null)
    setState('capture')
  }

  const handleCapture = (video: Blob) => {
    setCapturedVideo(video)
    setState('chat')
  }

  const handleModelGenerated = (stlUrl: string) => {
    setGeneratedModel(stlUrl)
    setState('preview')
  }

  const handleReset = () => {
    setCapturedVideo(null)
    setGeneratedModel(null)
    setMeasurementScale(null)
    setSelectedSuggestion(null)
    setState('landing')
  }

  const handleBack = () => {
    switch (state) {
      case 'house-scan':
        setState('landing')
        break
      case 'area-scanner':
        setState('house-scan')
        break
      case 'calibrate':
        setState('landing')
        break
      case 'capture':
        setState('calibrate')
        break
      case 'chat':
        if (selectedSuggestion) {
          setState('house-scan')
          setSelectedSuggestion(null)
        } else {
          setState('capture')
        }
        break
      case 'preview':
        setState('chat')
        break
    }
  }

  // House scan handlers
  const handleScanNewArea = () => {
    setState('area-scanner')
  }

  const handleAreaScanned = (area: ScannedArea) => {
    setScannedAreas((prev) => [...prev, area])
    setState('house-scan')
  }

  const handleSelectSuggestion = (area: ScannedArea, suggestion: SpaceSuggestion) => {
    setSelectedSuggestion({ area, suggestion })
    // Go directly to chat with the suggestion pre-loaded
    setState('chat')
  }

  // Demo mode has its own layout
  if (state === 'demo') {
    return <DemoMode onExit={handleExitDemo} />
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black text-white">
      {/* Header - show on all pages except landing */}
      {state !== 'landing' && (
        <header className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-lg border-b border-gray-800">
          <div className="flex items-center justify-between px-4 py-3">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="text-sm">Back</span>
            </button>

            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-maker-500 rounded-md flex items-center justify-center">
                <span className="text-xs">🧠</span>
              </div>
              <span className="font-medium text-sm">MakerMind</span>
            </div>

            <button
              onClick={handleReset}
              className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
            >
              Home
            </button>
          </div>

          {/* Progress indicator - only for design flow */}
          {['calibrate', 'capture', 'chat', 'preview'].includes(state) && (
            <div className="flex px-4 pb-2 gap-1">
              {['calibrate', 'capture', 'chat', 'preview'].map((step, i) => (
                <div
                  key={step}
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    ['calibrate', 'capture', 'chat', 'preview'].indexOf(state) >= i
                      ? 'bg-maker-500'
                      : 'bg-gray-700'
                  }`}
                />
              ))}
            </div>
          )}
        </header>
      )}

      {/* Main Content */}
      <div className={state === 'landing' ? '' : 'px-4 py-6'}>
        {state === 'landing' && (
          <Landing 
            onStart={handleStart} 
            onDemo={handleDemo} 
            onHouseScan={handleHouseScan}
          />
        )}

        {state === 'house-scan' && (
          <HouseScan
            areas={scannedAreas}
            onScanNew={handleScanNewArea}
            onSelectSuggestion={handleSelectSuggestion}
          />
        )}

        {state === 'area-scanner' && (
          <AreaScanner
            onComplete={handleAreaScanned}
            onCancel={() => setState('house-scan')}
          />
        )}

        {state === 'calibrate' && (
          <MeasurementCalibration
            onCalibrated={handleCalibrated}
            onSkip={handleSkipCalibration}
          />
        )}

        {state === 'capture' && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h1 className="text-2xl font-bold">Scan Your Space</h1>
              <p className="text-gray-400 text-sm">
                Record the area where you want to create something
              </p>
              {measurementScale && (
                <p className="text-maker-400 text-xs">
                  ✓ Calibrated for precise measurements
                </p>
              )}
            </div>
            <CameraCapture onCapture={handleCapture} />
          </div>
        )}

        {state === 'chat' && (capturedVideo || selectedSuggestion) && (
          <div>
            {/* Show suggestion context if coming from house scan */}
            {selectedSuggestion && (
              <div className="bg-maker-500/10 border border-maker-500/30 rounded-xl p-4 mb-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💡</span>
                  <div>
                    <h3 className="font-medium">{selectedSuggestion.suggestion.title}</h3>
                    <p className="text-sm text-gray-400 mt-1">
                      For your {selectedSuggestion.area.name} • {selectedSuggestion.area.dimensions.width}×{selectedSuggestion.area.dimensions.depth}mm
                    </p>
                  </div>
                </div>
              </div>
            )}
            <ChatInterface
              video={capturedVideo || new Blob()}
              onModelGenerated={handleModelGenerated}
            />
          </div>
        )}

        {state === 'preview' && generatedModel && (
          <ModelPreview
            stlUrl={generatedModel}
            onBack={() => setState('chat')}
          />
        )}
      </div>
    </main>
  )
}
