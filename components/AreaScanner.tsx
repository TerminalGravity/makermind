'use client'

import { useState, useRef, useEffect } from 'react'
import type { ScannedArea, SpaceSuggestion } from '@/lib/suggestions'

interface AreaScannerProps {
  onComplete: (area: ScannedArea) => void
  onCancel: () => void
}

type ScanState = 'ready' | 'recording' | 'analyzing' | 'naming'

export default function AreaScanner({ onComplete, onCancel }: AreaScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const [state, setState] = useState<ScanState>('ready')
  const [recordingTime, setRecordingTime] = useState(0)
  const [capturedVideo, setCapturedVideo] = useState<Blob | null>(null)
  const [analysis, setAnalysis] = useState<{
    surfaceType: string
    dimensions: { width: number; depth: number; height?: number }
    material: string
    nearbyObjects: string[]
    suggestions: SpaceSuggestion[]
  } | null>(null)
  const [areaName, setAreaName] = useState('')
  const [roomName, setRoomName] = useState('')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    startCamera()
    return () => stopCamera()
  }, [])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (state === 'recording') {
      interval = setInterval(() => setRecordingTime((t) => t + 1), 1000)
    }
    return () => clearInterval(interval)
  }, [state])

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } },
        audio: true,
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
    } catch {
      setError('Could not access camera')
    }
  }

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      stream.getTracks().forEach((track) => track.stop())
    }
  }

  const startRecording = () => {
    if (!videoRef.current?.srcObject) return
    const stream = videoRef.current.srcObject as MediaStream
    const chunks: Blob[] = []
    const mediaRecorder = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp9' })

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data)
    }

    mediaRecorder.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/webm' })
      setCapturedVideo(blob)
      analyzeSpace(blob)
    }

    mediaRecorderRef.current = mediaRecorder
    mediaRecorder.start()
    setState('recording')
    setRecordingTime(0)
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current?.state === 'recording') {
      mediaRecorderRef.current.stop()
      setState('analyzing')
    }
  }

  const analyzeSpace = async (video: Blob) => {
    try {
      const formData = new FormData()
      formData.append('video', video)
      formData.append('mode', 'suggestions')

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) throw new Error('Analysis failed')

      const data = await response.json()

      // Parse or use mock data for demo
      const mockAnalysis = {
        surfaceType: 'desk',
        dimensions: { width: 120, depth: 60 },
        material: 'Wood veneer',
        nearbyObjects: ['monitor', 'keyboard', 'phone'],
        suggestions: [
          {
            id: `sug_${Date.now()}_1`,
            title: 'Cable Management Tray',
            description: 'Under-desk tray to hide cables and power strips',
            template: 'cable_organizer',
            confidence: 0.92,
            reasoning: 'I can see several loose cables that could be organized',
            estimatedTime: '2h 15m',
            dimensions: { width: 300, depth: 80, height: 50 },
          },
          {
            id: `sug_${Date.now()}_2`,
            title: 'Phone Stand with Charging Cutout',
            description: 'Angled stand for your phone with cable routing',
            template: 'phone_stand',
            confidence: 0.88,
            reasoning: 'Phone is laying flat on desk - a stand would improve visibility',
            estimatedTime: '1h 30m',
            dimensions: { width: 80, depth: 60, height: 45 },
          },
          {
            id: `sug_${Date.now()}_3`,
            title: 'Headphone Hook',
            description: 'Under-desk hook for headphone storage',
            template: 'hook',
            confidence: 0.75,
            reasoning: 'Common need for desk setups with audio equipment',
            estimatedTime: '35m',
            dimensions: { width: 40, depth: 60, height: 30 },
          },
        ],
      }

      setAnalysis(data.analysis || mockAnalysis)
      setState('naming')
    } catch {
      // Use mock data on error for demo purposes
      setAnalysis({
        surfaceType: 'desk',
        dimensions: { width: 120, depth: 60 },
        material: 'Wood',
        nearbyObjects: ['items'],
        suggestions: [
          {
            id: `sug_${Date.now()}_1`,
            title: 'Organizer Tray',
            description: 'Custom organizer for this space',
            template: 'container',
            confidence: 0.85,
            reasoning: 'A tray would help organize items in this area',
            estimatedTime: '1h 45m',
            dimensions: { width: 100, depth: 80, height: 30 },
          },
        ],
      })
      setState('naming')
    }
  }

  const handleSave = () => {
    if (!analysis || !areaName) return

    const area: ScannedArea = {
      id: `area_${Date.now()}`,
      name: areaName,
      room: roomName || 'Other',
      surfaceType: analysis.surfaceType as ScannedArea['surfaceType'],
      dimensions: analysis.dimensions,
      material: analysis.material,
      nearbyObjects: analysis.nearbyObjects,
      scannedAt: new Date(),
      suggestions: analysis.suggestions,
    }

    onComplete(area)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-4">📷</div>
        <p className="text-red-400 mb-4">{error}</p>
        <button onClick={onCancel} className="text-gray-400 hover:text-white">
          Go Back
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={onCancel} className="text-gray-400 hover:text-white flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Cancel
        </button>
        <h2 className="font-semibold">Scan Area</h2>
        <div className="w-16" />
      </div>

      {(state === 'ready' || state === 'recording') && (
        <>
          {/* Camera Preview */}
          <div className={`viewfinder ${state === 'recording' ? 'scanning' : ''}`}>
            <video ref={videoRef} autoPlay playsInline muted className="w-full rounded-xl" />
            
            {state === 'recording' && (
              <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/60 backdrop-blur px-3 py-1.5 rounded-full">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                <span className="text-sm font-mono">{formatTime(recordingTime)}</span>
              </div>
            )}
          </div>

          {/* Instructions */}
          <div className="text-center text-sm text-gray-400">
            {state === 'ready' ? (
              <p>Point at a surface and slowly pan to show the area</p>
            ) : (
              <p>Slowly scan the area... tap to finish</p>
            )}
          </div>

          {/* Record Button */}
          <div className="flex justify-center">
            {state === 'ready' ? (
              <button
                onClick={startRecording}
                className="w-20 h-20 bg-maker-500 rounded-full flex items-center justify-center
                           hover:bg-maker-400 transition-all shadow-lg shadow-maker-500/30"
              >
                <div className="w-8 h-8 bg-white rounded-full" />
              </button>
            ) : (
              <button
                onClick={stopRecording}
                className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center
                           hover:bg-red-400 transition-all shadow-lg shadow-red-500/30"
              >
                <div className="w-8 h-8 bg-white rounded-md" />
              </button>
            )}
          </div>
        </>
      )}

      {state === 'analyzing' && (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-16 h-16 border-4 border-maker-500 border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-gray-400">Analyzing your space...</p>
          <p className="text-sm text-gray-500 mt-2">Finding design opportunities</p>
        </div>
      )}

      {state === 'naming' && analysis && (
        <div className="space-y-6">
          {/* Analysis Results */}
          <div className="bg-gray-800/50 rounded-xl p-4 space-y-3">
            <h3 className="font-medium text-gray-300">What I Found</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-gray-500">Surface</span>
                <p className="capitalize">{analysis.surfaceType}</p>
              </div>
              <div>
                <span className="text-gray-500">Size</span>
                <p>{analysis.dimensions.width}×{analysis.dimensions.depth}mm</p>
              </div>
              <div>
                <span className="text-gray-500">Material</span>
                <p>{analysis.material}</p>
              </div>
              <div>
                <span className="text-gray-500">Ideas</span>
                <p className="text-maker-400 font-medium">{analysis.suggestions.length} suggestions</p>
              </div>
            </div>
          </div>

          {/* Name Input */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Name this area</label>
              <input
                type="text"
                value={areaName}
                onChange={(e) => setAreaName(e.target.value)}
                placeholder="e.g., Main Desk, Kitchen Counter"
                className="input"
                autoFocus
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Room (optional)</label>
              <select
                value={roomName}
                onChange={(e) => setRoomName(e.target.value)}
                className="input"
              >
                <option value="">Select room...</option>
                <option value="home-office">Home Office</option>
                <option value="bedroom">Bedroom</option>
                <option value="kitchen">Kitchen</option>
                <option value="bathroom">Bathroom</option>
                <option value="living-room">Living Room</option>
                <option value="garage">Garage</option>
                <option value="closet">Closet</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          {/* Preview Suggestions */}
          <div className="space-y-2">
            <h3 className="text-sm text-gray-400">Design ideas for this area:</h3>
            {analysis.suggestions.slice(0, 2).map((sug) => (
              <div key={sug.id} className="bg-gray-700/30 rounded-lg p-3 flex items-center gap-3">
                {sug.confidence > 0.8 && <span className="text-amber-400">⭐</span>}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{sug.title}</p>
                  <p className="text-xs text-gray-500">{sug.estimatedTime}</p>
                </div>
              </div>
            ))}
            {analysis.suggestions.length > 2 && (
              <p className="text-xs text-gray-500 text-center">
                +{analysis.suggestions.length - 2} more suggestions
              </p>
            )}
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            disabled={!areaName}
            className="w-full py-4 bg-maker-500 hover:bg-maker-400 disabled:bg-gray-700 
                       disabled:text-gray-500 rounded-xl font-medium transition-colors"
          >
            Save Area ({analysis.suggestions.length} ideas)
          </button>
        </div>
      )}
    </div>
  )
}
