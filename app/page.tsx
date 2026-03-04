'use client'

import { useState } from 'react'
import Landing from '@/components/Landing'
import CameraCapture from '@/components/CameraCapture'
import MeasurementCalibration from '@/components/MeasurementCalibration'
import ChatInterface from '@/components/ChatInterface'
import ModelPreview from '@/components/ModelPreview'
import DemoMode from '@/components/DemoMode'

type AppState = 'landing' | 'demo' | 'calibrate' | 'capture' | 'chat' | 'preview'

export default function Home() {
  const [state, setState] = useState<AppState>('landing')
  const [capturedVideo, setCapturedVideo] = useState<Blob | null>(null)
  const [generatedModel, setGeneratedModel] = useState<string | null>(null)
  const [measurementScale, setMeasurementScale] = useState<number | null>(null)

  const handleStart = () => {
    setState('calibrate')
  }

  const handleDemo = () => {
    setState('demo')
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
    setState('landing')
  }

  const handleBack = () => {
    switch (state) {
      case 'calibrate':
        setState('landing')
        break
      case 'capture':
        setState('calibrate')
        break
      case 'chat':
        setState('capture')
        break
      case 'preview':
        setState('chat')
        break
    }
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
              Reset
            </button>
          </div>

          {/* Progress indicator */}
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
        </header>
      )}

      {/* Main Content */}
      <div className={state === 'landing' ? '' : 'px-4 py-6'}>
        {state === 'landing' && (
          <Landing onStart={handleStart} onDemo={handleDemo} />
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

        {state === 'chat' && capturedVideo && (
          <ChatInterface
            video={capturedVideo}
            onModelGenerated={handleModelGenerated}
          />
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
