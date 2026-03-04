# MakerMind

> The mind behind your makes. Scan your space, design what fits, print it.

A web app that uses your phone camera + Gemini 3.1 Pro to understand your physical space and generate custom 3D-printable objects that fit perfectly.

## 🎯 The Problem

- **3D printing is hard to start** — "What should I even make?"
- **Generic models don't fit** — Downloaded STLs are always the wrong size
- **Design tools are complex** — CAD software has a steep learning curve
- **No spatial context** — Existing tools don't understand YOUR space

## 💡 The Solution

Point your phone at any space. Tell MakerMind what you need. Get a custom 3D model that fits exactly.

```
📱 Point camera at desk corner
💬 "I need a stand for my AirPods and watch"
🤖 Gemini analyzes: 3.2" × 2.1" space, wood surface
🎨 Generates parametric design to exact dimensions
📦 Download STL → Print
```

## ✨ Features

- **Spatial AI** — Gemini 3.1 Pro understands 3D space from video
- **Voice + Video** — Talk naturally while showing your space
- **Parametric Design** — Models sized to your exact measurements
- **Browser-Based** — No app install, works on any phone
- **Instant Preview** — See the 3D model before downloading
- **Print-Ready** — STL export optimized for FDM/resin printing

## 🏗️ Architecture

```
┌─────────────────────────────────────────────┐
│  Browser (Mobile Safari/Chrome)             │
├─────────────────────────────────────────────┤
│  Camera capture (getUserMedia)              │
│  Voice input (Web Speech API)               │
│  3D preview (Three.js)                      │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│  Next.js API Routes                         │
├─────────────────────────────────────────────┤
│  Gemini 3.1 Pro → spatial understanding     │
│  OpenSCAD/CadQuery → parametric STL gen     │
└─────────────────────────────────────────────┘
```

## 📦 Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | Next.js 14 + Tailwind CSS |
| Camera | `navigator.mediaDevices.getUserMedia()` |
| AI | Gemini 3.1 Pro (video + text) |
| 3D Preview | Three.js + STL Loader |
| CAD Engine | OpenSCAD (server-side) |
| Hosting | Vercel |

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env.local
# Add your GOOGLE_AI_API_KEY

# Run development server
npm run dev

# Open on your phone (same network)
# http://<your-ip>:3000
```

## 📱 Usage

1. Open MakerMind on your phone
2. Grant camera permission
3. Point at the space where you want something
4. Describe what you need
5. Review the generated design
6. Download STL and print!

## 🛣️ Roadmap

### Phase 1: MVP ✅
- [x] Project setup
- [ ] Camera capture component
- [ ] Gemini video analysis
- [ ] Basic chat interface
- [ ] Parametric template system
- [ ] STL generation (5 templates)
- [ ] Three.js preview
- [ ] Download flow

### Phase 2: Core Features
- [ ] Voice input (hands-free)
- [ ] Design history
- [ ] Measurement refinement ("make it 0.5 inches taller")
- [ ] Multiple export formats (STL, 3MF, STEP)
- [ ] Print settings recommendations

### Phase 3: Advanced
- [ ] AR preview (place model in camera view)
- [ ] Community designs gallery
- [ ] Print service integration (Craftcloud, PCBWay)
- [ ] User accounts + saved spaces

### Phase 4: Scale
- [ ] API for third-party integrations
- [ ] Enterprise features
- [ ] Multi-language support
- [ ] Offline mode (PWA)

## 💰 Business Model

| Tier | Price | Includes |
|------|-------|----------|
| Free | $0 | 3 designs/month |
| Maker | $9/mo | Unlimited designs, priority |
| Pro | $29/mo | API access, team features |

## 📊 Viability: 90%

### ✅ Why This Works
- Gemini 3.1 Pro handles spatial reasoning natively
- Web-based = no App Store friction
- Clear pain point with existing 3D printing workflow
- Low cost per session (~$0.25-1.00)

### ⚠️ Risks
- STL generation quality (mitigate: start with templates)
- Measurement accuracy (mitigate: confirmation step)

## 🔗 Links

- Demo: Coming soon
- Discord: Coming soon
- Twitter: Coming soon

---

*MakerMind — The mind behind your makes.*
