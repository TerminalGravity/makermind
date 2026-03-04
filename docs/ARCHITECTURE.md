# MakerMind Architecture

## Overview

MakerMind is a web app that uses phone cameras + Gemini 3.1 Pro to understand physical spaces and generate custom 3D-printable objects.

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT (Browser)                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   Camera     │  │    Chat      │  │   3D         │          │
│  │   Capture    │  │   Interface  │  │   Preview    │          │
│  │              │  │              │  │   (Three.js) │          │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘          │
│         │                 │                 │                   │
│         └────────────┬────┴─────────────────┘                   │
│                      │                                          │
│              getUserMedia API                                   │
│              MediaRecorder API                                  │
│              WebGL                                              │
│                                                                 │
└──────────────────────────────┬──────────────────────────────────┘
                               │
                         HTTPS / WebSocket
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                      SERVER (Next.js API)                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │  /api/       │  │  /api/       │  │  /api/       │          │
│  │  analyze     │  │  generate    │  │  stl         │          │
│  │              │  │              │  │              │          │
│  │  Video →     │  │  Chat →      │  │  Params →    │          │
│  │  Analysis    │  │  Design Spec │  │  STL File    │          │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘          │
│         │                 │                 │                   │
│         └────────────┬────┴─────────────────┘                   │
│                      │                                          │
│                      ▼                                          │
│         ┌─────────────────────────┐                            │
│         │     Gemini 3.1 Pro      │                            │
│         │   (Video + Text AI)     │                            │
│         └─────────────────────────┘                            │
│                      │                                          │
│                      ▼                                          │
│         ┌─────────────────────────┐                            │
│         │      OpenSCAD           │                            │
│         │  (Parametric CAD)       │                            │
│         └─────────────────────────┘                            │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. Video Capture & Analysis

```
User records video
       ↓
MediaRecorder captures WebM
       ↓
POST /api/analyze (FormData with video blob)
       ↓
Convert to base64
       ↓
Send to Gemini with spatial analysis prompt
       ↓
Return natural language description of space
```

### 2. Design Conversation

```
User describes what they want
       ↓
POST /api/generate (conversation history)
       ↓
Gemini generates clarifying questions OR design spec
       ↓
If design spec: extract JSON, prepare STL generation
       ↓
Return message + optional STL URL
```

### 3. STL Generation

```
Design spec with parameters
       ↓
Select template (phone_stand, hook, etc.)
       ↓
Inject parameters into OpenSCAD template
       ↓
Render STL file
       ↓
Return downloadable file
```

## Key Technologies

| Component | Technology | Why |
|-----------|------------|-----|
| Frontend | Next.js 14 | Server components, API routes, fast |
| Styling | Tailwind CSS | Rapid UI development |
| Camera | getUserMedia | Browser-native, works on mobile |
| Video | MediaRecorder | Native WebM capture |
| 3D Preview | Three.js | Industry standard, performant |
| AI | Gemini 3.1 Pro | Best multimodal (video + text) |
| CAD | OpenSCAD | Parametric, scriptable, reliable |
| Hosting | Vercel | Edge functions, global CDN |

## Security Considerations

- Video is processed server-side, not stored permanently
- API keys are server-only (never exposed to client)
- HTTPS required for camera access
- No user data stored in MVP (stateless)

## Scaling Strategy

### MVP (Current)
- Single Vercel deployment
- Synchronous STL generation
- ~10s response time

### V2
- Redis for conversation caching
- Async STL generation with webhooks
- CDN for generated models

### V3
- Edge functions for low latency
- GPU workers for complex models
- User accounts + history
