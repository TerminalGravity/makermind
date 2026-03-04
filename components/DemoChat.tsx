'use client'

import { useState, useEffect, useRef } from 'react'
import { getDemoConversation, type DemoSurface } from '@/lib/demo'

interface DemoChatProps {
  surface: DemoSurface
  onComplete: () => void
}

interface Message {
  role: 'user' | 'assistant'
  content: string
  isTyping?: boolean
}

export default function DemoChat({ surface, onComplete }: DemoChatProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [currentStep, setCurrentStep] = useState(0)
  const [isTyping, setIsTyping] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const conversation = getDemoConversation(surface.id)
  const demoMessages = conversation?.messages || [
    {
      role: 'assistant' as const,
      content: `I can see your ${surface.name.toLowerCase()} — it's ${surface.dimensions.width}mm × ${surface.dimensions.depth}mm of ${surface.material.toLowerCase()}. What would you like me to design?`,
      delay: 1500,
    },
  ]

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    // Start the demo conversation
    if (currentStep === 0) {
      setTimeout(() => {
        showNextMessage()
      }, 500)
    }
  }, [])

  const showNextMessage = () => {
    if (currentStep >= demoMessages.length) {
      // All messages shown, generate design
      setIsGenerating(true)
      setTimeout(() => {
        onComplete()
      }, 2500)
      return
    }

    const msg = demoMessages[currentStep]

    if (msg.role === 'assistant') {
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        setMessages((prev) => [...prev, { role: 'assistant', content: msg.content }])
        setCurrentStep((prev) => prev + 1)
      }, msg.delay || 1500)
    } else {
      // User message - show immediately then continue
      setMessages((prev) => [...prev, { role: 'user', content: msg.content }])
      setCurrentStep((prev) => prev + 1)
      setTimeout(() => {
        showNextMessage()
      }, 500)
    }
  }

  const handleContinue = () => {
    showNextMessage()
  }

  const canContinue = !isTyping && !isGenerating && currentStep < demoMessages.length

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)] animate-fade-in">
      {/* Surface info */}
      <div className="bg-gray-800/50 rounded-xl p-3 mb-4 flex items-center gap-3">
        <div 
          className="w-12 h-12 rounded-lg"
          style={{ background: 'linear-gradient(135deg, #4a3520 0%, #2d1f12 100%)' }}
        />
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm truncate">{surface.name}</p>
          <p className="text-xs text-gray-400">
            {surface.dimensions.width}×{surface.dimensions.depth}mm • {surface.material}
          </p>
        </div>
        <div className="text-maker-400 text-xs font-mono">
          ±0.1mm
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 pb-4">
        {messages.map((message, i) => (
          <div
            key={i}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}
          >
            <div
              className={`max-w-[85%] px-4 py-3 rounded-2xl whitespace-pre-line ${
                message.role === 'user'
                  ? 'bg-maker-500 text-white rounded-br-md'
                  : 'bg-gray-800 text-gray-100 rounded-bl-md'
              }`}
            >
              {message.content}
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex justify-start animate-fade-in">
            <div className="bg-gray-800 px-4 py-3 rounded-2xl rounded-bl-md">
              <div className="flex gap-1">
                <div className="typing-dot" />
                <div className="typing-dot" />
                <div className="typing-dot" />
              </div>
            </div>
          </div>
        )}

        {/* Generating indicator */}
        {isGenerating && (
          <div className="flex justify-start animate-fade-in">
            <div className="bg-gray-800 px-4 py-3 rounded-2xl rounded-bl-md">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-maker-500 border-t-transparent rounded-full animate-spin" />
                <span className="text-gray-300">Generating your design...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Demo Controls */}
      <div className="pt-4 border-t border-gray-800">
        {canContinue ? (
          <button
            onClick={handleContinue}
            className="w-full py-4 bg-amber-500 hover:bg-amber-400 rounded-xl font-medium
                       transition-colors flex items-center justify-center gap-2"
          >
            <span>Continue Demo</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        ) : (
          <div className="text-center text-gray-500 text-sm py-4">
            {isGenerating ? 'Creating your custom design...' : 'AI is thinking...'}
          </div>
        )}
      </div>
    </div>
  )
}
