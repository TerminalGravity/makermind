<p align="center">
  <img src="docs/assets/logo.svg" alt="MakerMind" width="80" height="80">
</p>

<h1 align="center">MakerMind</h1>

<p align="center">
  <strong>The mind behind your makes.</strong><br>
  Scan your space. Design what fits. Print it.
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#quick-start">Quick Start</a> •
  <a href="#how-it-works">How It Works</a> •
  <a href="#supported-printers">Printers</a> •
  <a href="#roadmap">Roadmap</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-14-black?style=flat-square" alt="Next.js">
  <img src="https://img.shields.io/badge/Gemini-3.1_Pro-4285F4?style=flat-square" alt="Gemini">
  <img src="https://img.shields.io/badge/3MF-Bambu_Lab-00AE42?style=flat-square" alt="Bambu Lab">
  <img src="https://img.shields.io/badge/Precision-±0.1mm-blue?style=flat-square" alt="Precision">
</p>

---

## The Problem

You want to 3D print something for your space, but:

- Generic models from Thingiverse don't fit
- CAD software takes months to learn
- You're not sure what would even look good there
- Print settings are confusing

## The Solution

Point your phone. Describe what you need. Get a custom design that fits perfectly.

```
📱 "I need something to hold my AirPods in this corner"
   ↓
🤖 AI understands the 82mm × 54mm space
   ↓
🎨 Generates a custom stand with charging cutout
   ↓
📦 Download 3MF → Open in Bambu Studio → Print
```

---

## Features

### 🎯 Precision Measurements

| Method | Accuracy | How |
|--------|----------|-----|
| iPhone LiDAR | ±1mm | Automatic on Pro models |
| Reference Object | ±2mm | Place a credit card in frame |
| AI Estimation | ±5mm | Works everywhere |

### 🖨️ Bambu Lab Native

- **3MF export** with embedded print settings
- **Printer profiles** for A1 mini, A1, P1S, P1P, X1C
- **Material presets** optimized for each filament
- **Print estimates** before you commit

### 🧠 Spatial AI

Powered by Gemini 3.1 Pro:
- Understands depth and dimensions from video
- Identifies surfaces, materials, and constraints
- Suggests designs that make sense for your space

### ⚡ Zero Friction

- No app to install—runs in your browser
- No CAD experience needed
- Designs ready in under 60 seconds

---

## Quick Start

```bash
git clone https://github.com/TerminalGravity/makermind.git
cd makermind
npm install
```

Create `.env.local`:
```env
GOOGLE_AI_API_KEY=your_gemini_api_key
```

Run:
```bash
npm run dev
```

Open on your phone: `http://[your-local-ip]:3000`

---

## How It Works

```
┌─────────────────────────────────────────────────────────────┐
│                        YOUR PHONE                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   ┌─────────────┐    ┌─────────────┐    ┌─────────────┐   │
│   │   Camera    │ →  │    Chat     │ →  │  3D Preview │   │
│   │   Capture   │    │  Interface  │    │  (Three.js) │   │
│   └─────────────┘    └─────────────┘    └─────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      MAKERMIND API                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   Video Analysis          Design Generation         Export  │
│   (Gemini 3.1 Pro)   →   (Parametric CAD)    →    (3MF)   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

1. **Scan** — Record a few seconds of video showing your space
2. **Calibrate** — Optional: include a reference object for precision
3. **Describe** — Tell MakerMind what you want to create
4. **Refine** — Adjust dimensions, add features through conversation
5. **Export** — Download 3MF with your printer's optimal settings

---

## Supported Printers

### Bambu Lab (Native 3MF)

| Printer | Build Volume | Status |
|---------|-------------|--------|
| A1 mini | 180 × 180 × 180 mm | ✅ Full support |
| A1 | 256 × 256 × 256 mm | ✅ Full support |
| P1S | 256 × 256 × 256 mm | ✅ Full support |
| P1P | 256 × 256 × 256 mm | ✅ Full support |
| X1 Carbon | 256 × 256 × 256 mm | ✅ Full support |
| X1E | 256 × 256 × 256 mm | ✅ Full support |

### Other Printers (STL Export)

Works with any FDM printer via STL download.

---

## Design Templates

Ready-to-customize parametric designs:

| Template | Use Cases |
|----------|-----------|
| `phone_stand` | Phone/tablet stands, adjustable angles |
| `cable_organizer` | Cable management, desk organization |
| `hook` | Wall hooks, under-desk hooks, bag holders |
| `shelf_bracket` | L-brackets, floating shelf supports |
| `container` | Boxes, trays, drawer organizers |

Each template accepts parameters like width, depth, height, wall thickness, and fit tolerances.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14, React 18, Tailwind CSS |
| 3D Rendering | Three.js, React Three Fiber |
| AI | Google Gemini 3.1 Pro |
| CAD | OpenSCAD (parametric generation) |
| Export | 3MF (OPC), STL |
| Deployment | Vercel |

---

## Project Structure

```
makermind/
├── app/
│   ├── page.tsx              # Main app flow
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   └── api/
│       ├── analyze/          # Video → spatial analysis
│       └── generate/         # Chat → design generation
├── components/
│   ├── CameraCapture.tsx     # Video recording
│   ├── ChatInterface.tsx     # Conversation UI
│   ├── ModelPreview.tsx      # 3D viewer
│   ├── MeasurementCalibration.tsx
│   └── PrinterSettings.tsx   # Bambu config
├── lib/
│   ├── measurements.ts       # Precision measurement system
│   └── bambu.ts              # 3MF generation + profiles
├── templates/
│   ├── phone_stand.scad
│   ├── cable_organizer.scad
│   └── hook.scad
└── docs/
    └── ARCHITECTURE.md
```

---

## Roadmap

### v0.1 — MVP (Current)
- [x] Project architecture
- [x] Camera capture component
- [x] Gemini integration
- [x] Chat interface
- [x] Bambu printer profiles
- [x] Measurement calibration
- [ ] 3MF file generation
- [ ] Deploy to Vercel

### v0.2 — Polish
- [ ] Voice input (hands-free scanning)
- [ ] AR preview (see design in-place)
- [ ] More templates (10+)
- [ ] Design history

### v0.3 — Launch
- [ ] User accounts
- [ ] Community gallery
- [ ] Print service integration
- [ ] Subscription tiers

### v1.0 — Scale
- [ ] API for integrations
- [ ] Custom template builder
- [ ] Multi-language support
- [ ] Offline PWA mode

---

## Contributing

Contributions welcome! Please read our contributing guidelines first.

```bash
# Run tests
npm test

# Lint
npm run lint

# Type check
npm run typecheck
```

---

## License

MIT © 2026

---

<p align="center">
  <strong>MakerMind</strong> — The mind behind your makes.
</p>
