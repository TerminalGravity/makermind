'use client'

import { useState } from 'react'
import CameraCapture from '@/components/CameraCapture'
import ChatInterface from '@/components/ChatInterface'
import ModelPreview from '@/components/ModelPreview'

type AppState = 'capture' | 'chat' | 'preview'

export default function Home() {
  const [state, setState] = useState<AppState>('capture')
  const [capturedVideo, setCapturedVideo] = useState<Blob | null>(null)
  const [generatedModel, setGeneratedModel] = useState<string | null>(null)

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
    setState('capture')
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Header */}
      <header className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-maker-500 rounded-lg flex items-center justify-center">
            <span className="text-lg">🧠</span>
          </div>
          <span className="font-semibold">MakerMind</span>
        </div>
        {state !== 'capture' && (
          <button
            onClick={handleReset}
            className="text-sm text-gray-400 hover:text-white"
          >
            Start Over
          </button>
        )}
      </header>

      {/* Main Content */}
      <div className="px-4 pb-8">
        {state === 'capture' && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h1 className="text-2xl font-bold">Scan Your Space</h1>
              <p className="text-gray-400">
                Point your camera at where you want to create something
              </p>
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
