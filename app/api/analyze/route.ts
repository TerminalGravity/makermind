import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'
import { SPACE_ANALYSIS_PROMPT } from '@/lib/suggestions'

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY || '')

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const video = formData.get('video') as Blob
    const mode = formData.get('mode') as string || 'chat'

    if (!video) {
      return NextResponse.json({ error: 'No video provided' }, { status: 400 })
    }

    // Convert video to base64 for Gemini
    const buffer = Buffer.from(await video.arrayBuffer())
    const base64Video = buffer.toString('base64')

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' })

    // Use different prompts based on mode
    const prompt = mode === 'suggestions' 
      ? SPACE_ANALYSIS_PROMPT 
      : `You are MakerMind, an AI that helps users design 3D-printable objects for their physical spaces.

Analyze this video of the user's space. Identify:
1. The type of surface/area shown (desk, shelf, wall, corner, etc.)
2. Approximate dimensions if visible
3. Nearby objects for context
4. The material/finish of the surface

Then introduce yourself and ask what they'd like to create for this space.

Keep your response conversational and under 100 words.`

    const result = await model.generateContent([
      {
        inlineData: {
          mimeType: 'video/webm',
          data: base64Video,
        },
      },
      { text: prompt },
    ])

    const responseText = result.response.text()

    // For suggestions mode, try to parse JSON
    if (mode === 'suggestions') {
      try {
        // Extract JSON from response
        const jsonMatch = responseText.match(/\{[\s\S]*\}/)
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0])
          return NextResponse.json({ analysis: parsed.analysis, suggestions: parsed.suggestions })
        }
      } catch {
        // Return raw analysis if JSON parsing fails
      }
    }

    return NextResponse.json({ analysis: responseText })
  } catch (error) {
    console.error('Analysis error:', error)
    return NextResponse.json(
      { error: 'Failed to analyze video' },
      { status: 500 }
    )
  }
}
