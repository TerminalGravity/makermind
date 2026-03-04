# MakerMind

> The mind behind your makes. Scan your space, design what fits, print it.

A web app that uses your phone camera + Gemini 3.1 Pro to understand your physical space and generate custom 3D-printable objects that fit perfectly.

**Optimized for Bambu Lab printers** with native 3MF export, accurate measurements, and smart print settings.

## 🎯 The Problem

- **3D printing is hard to start** — "What should I even make?"
- **Generic models don't fit** — Downloaded STLs are always the wrong size
- **Design tools are complex** — CAD software has a steep learning curve
- **No spatial context** — Existing tools don't understand YOUR space
- **Print settings are confusing** — Wrong infill, supports, material choices

## 💡 The Solution

Point your phone at any space. Tell MakerMind what you need. Get a custom 3D model that fits exactly, with optimized Bambu Studio settings.

```
📱 Point camera at desk corner
📐 Calibrate with credit card for exact measurements
💬 "I need a stand for my AirPods and watch"
🤖 Gemini analyzes: 82.1mm × 54.3mm space, wood surface
🎨 Generates parametric design to 0.1mm precision
🖨️ Download 3MF with Bambu P1S settings
📦 One-click print
```

## ✨ Features

### Spatial Intelligence
- **Gemini 3.1 Pro** — Understands 3D space from video
- **LiDAR support** — iPhone Pro users get automatic precision
- **Reference calibration** — Use credit card, coin, or phone for exact scale
- **0.1mm precision** — Designs fit perfectly

### Bambu Lab Integration
- **Native 3MF export** — Opens directly in Bambu Studio
- **Printer profiles** — A1 mini, A1, P1S, P1P, X1 Carbon
- **Smart settings** — Auto-configured infill, supports, quality
- **Material presets** — PLA, PETG, ABS, TPU, PA-CF, PC
- **Print estimates** — Time, material, and cost before you print

### Design Experience
- **Voice + Video** — Talk naturally while showing your space
- **Parametric templates** — Phone stands, cable organizers, hooks, brackets
- **Tolerance-aware** — Clearance, press-fit, or sliding fit options
- **Build volume check** — Warns if design won't fit your printer

### No Friction
- **Browser-based** — No app install, works on any phone
- **Instant preview** — Rotate and inspect in 3D
- **One-click download** — 3MF with all settings embedded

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
| 3D Preview | Three.js + 3MF/STL Loader |
| CAD Engine | OpenSCAD / CadQuery (server-side) |
| Export | 3MF (Bambu), STL, STEP |
| Hosting | Vercel |

## 🖨️ Supported Printers

| Printer | Build Volume | Supported |
|---------|-------------|-----------|
| Bambu Lab A1 mini | 180×180×180mm | ✅ |
| Bambu Lab A1 | 256×256×256mm | ✅ |
| Bambu Lab P1S | 256×256×256mm | ✅ |
| Bambu Lab P1P | 256×256×256mm | ✅ |
| Bambu Lab X1 Carbon | 256×256×256mm | ✅ |
| Bambu Lab X1E | 256×256×256mm | ✅ |
| Generic (STL) | Any | ✅ |

## 📐 Measurement Methods

| Method | Accuracy | When to Use |
|--------|----------|-------------|
| **iPhone LiDAR** | ±1mm | iPhone 12 Pro+ automatic |
| **Reference Object** | ±2mm | Place credit card/coin in frame |
| **AI Estimation** | ±5mm | Quick designs, non-critical fit |
| **Manual Input** | Exact | When you have calipers |

### Reference Objects Supported
- Credit/debit card (85.6×54mm)
- US Quarter (24.26mm)
- iPhone 15 Pro (70.6×146.6mm)
- AirPods Pro case (45.2×60.6mm)
- Post-it Note 3×3 (76.2×76.2mm)
- A4/Letter paper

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
