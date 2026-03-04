'use client'

import { useRef, useState, useEffect } from 'react'

interface CameraCaptureProps {
  onCapture: (video: Blob) => void
}

export default function CameraCapture({ onCapture }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const [isStreaming, setIsStreaming] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    startCamera()
    return () => stopCamera()
  }, [])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime((t) => t + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isRecording])

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment', // Back camera on mobile
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
        audio: true,
      })

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setIsStreaming(true)
      }
    } catch (err) {
      console.error('Camera error:', err)
      setError('Could not access camera. Please grant permission.')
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

    const mediaRecorder = new MediaRecorder(stream, {
      mimeType: 'video/webm;codecs=vp9',
    })

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) {
        chunks.push(e.data)
      }
    }

    mediaRecorder.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/webm' })
      onCapture(blob)
    }

    mediaRecorderRef.current = mediaRecorder
    mediaRecorder.start()
    setIsRecording(true)
    setRecordingTime(0)
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current?.state === 'recording') {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (error) {
    return (
      <div className="bg-red-900/50 border border-red-500 rounded-xl p-6 text-center">
        <p className="text-red-200">{error}</p>
        <button
          onClick={startCamera}
          className="mt-4 px-4 py-2 bg-red-600 rounded-lg hover:bg-red-500"
        >
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Video Preview */}
      <div className={`viewfinder ${isRecording ? 'scanning' : ''}`}>
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full rounded-xl"
        />

        {/* Recording indicator */}
        {isRecording && (
          <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/50 px-3 py-1.5 rounded-full">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            <span className="text-sm font-mono">{formatTime(recordingTime)}</span>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex justify-center">
        {!isRecording ? (
          <button
            onClick={startRecording}
            disabled={!isStreaming}
            className="w-20 h-20 bg-maker-500 rounded-full flex items-center justify-center
                       hover:bg-maker-400 disabled:opacity-50 disabled:cursor-not-allowed
                       transition-all shadow-lg shadow-maker-500/30"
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

      {/* Instructions */}
      <p className="text-center text-sm text-gray-400">
        {isRecording
          ? 'Show the space and describe what you need'
          : 'Tap to start recording'}
      </p>
    </div>
  )
}
