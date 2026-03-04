import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY || '')

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const SYSTEM_PROMPT = `You are MakerMind, an AI assistant that helps users design 3D-printable objects.

Your job is to:
1. Understand what the user wants to create
2. Ask clarifying questions about dimensions, features, and preferences
3. When you have enough info, generate a design specification

When ready to generate a design, respond with a JSON block like this:
\`\`\`json
{
  "ready": true,
  "design": {
    "name": "Phone Stand",
    "template": "phone_stand",
    "parameters": {
      "width_mm": 80,
      "depth_mm": 50,
      "height_mm": 40,
      "angle_degrees": 60,
      "phone_thickness_mm": 10
    },
    "description": "A minimal phone stand with cable routing"
  }
}
\`\`\`

Available templates:
- phone_stand: Phone/tablet stand with adjustable angle
- cable_organizer: Cable management with slots
- shelf_bracket: L-bracket for shelving
- hook: Wall or surface hook
- container: Box or tray with optional lid
- custom: Freeform parametric design

Keep responses concise and helpful. Ask one question at a time.`

export async function POST(request: NextRequest) {
  try {
    const { messages } = (await request.json()) as { messages: Message[] }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' })

    const chat = model.startChat({
      history: [
        { role: 'user', parts: [{ text: SYSTEM_PROMPT }] },
        { role: 'model', parts: [{ text: 'Understood. I\'m MakerMind, ready to help design 3D-printable objects.' }] },
        ...messages.slice(0, -1).map((m) => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.content }],
        })),
      ],
    })

    const lastMessage = messages[messages.length - 1]
    const result = await chat.sendMessage(lastMessage.content)
    const response = result.response.text()

    // Check if the response contains a design JSON
    const jsonMatch = response.match(/```json\n([\s\S]*?)\n```/)
    let stlUrl = null

    if (jsonMatch) {
      try {
        const design = JSON.parse(jsonMatch[1])
        if (design.ready) {
          // TODO: Actually generate STL from design spec
          // For now, return a placeholder
          stlUrl = `/api/stl/${design.design.template}?${new URLSearchParams(
            Object.entries(design.design.parameters).map(([k, v]) => [k, String(v)])
          )}`
        }
      } catch (e) {
        console.error('Failed to parse design JSON:', e)
      }
    }

    // Clean up the response (remove JSON block for display)
    const cleanMessage = response
      .replace(/```json\n[\s\S]*?\n```/g, '')
      .trim() || 'I\'ve generated a design for you! Check out the preview.'

    return NextResponse.json({
      message: cleanMessage,
      stlUrl,
    })
  } catch (error) {
    console.error('Generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate response' },
      { status: 500 }
    )
  }
}
