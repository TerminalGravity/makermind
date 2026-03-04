/**
 * MakerMind Type Definitions
 */

// ============================================================================
// App State
// ============================================================================

export type AppState = 'landing' | 'calibrate' | 'capture' | 'chat' | 'preview'

// ============================================================================
// Chat
// ============================================================================

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface Conversation {
  id: string
  messages: Message[]
  createdAt: Date
  updatedAt: Date
}

// ============================================================================
// Design
// ============================================================================

export interface DesignSpec {
  name: string
  template: DesignTemplate
  parameters: Record<string, number | string | boolean>
  description: string
  dimensions: Dimensions
}

export type DesignTemplate =
  | 'phone_stand'
  | 'cable_organizer'
  | 'hook'
  | 'shelf_bracket'
  | 'container'
  | 'custom'

export interface Dimensions {
  width: number  // mm
  depth: number  // mm
  height: number // mm
}

// ============================================================================
// Measurements
// ============================================================================

export interface Measurement {
  value: number      // in mm
  confidence: number // 0-1
  method: MeasurementMethod
}

export type MeasurementMethod =
  | 'lidar'
  | 'arkit_depth'
  | 'reference_object'
  | 'ai_estimation'
  | 'manual'

export interface ReferenceObject {
  name: string
  width_mm: number
  height_mm: number
  thickness_mm?: number
}

export interface CalibrationResult {
  scaleMMperPixel: number
  confidence: number
  referenceUsed: string
}

// ============================================================================
// Printer Settings
// ============================================================================

export interface PrintSettings {
  printer: PrinterModel
  plate: PlateType
  material: MaterialType
  quality: QualityLevel
  infill: number
  supports: SupportType
  brim: boolean
}

export type PrinterModel =
  | 'Bambu Lab A1 mini'
  | 'Bambu Lab A1'
  | 'Bambu Lab P1S'
  | 'Bambu Lab P1P'
  | 'Bambu Lab X1'
  | 'Bambu Lab X1-Carbon'
  | 'Bambu Lab X1E'

export type PlateType =
  | 'textured_pei'
  | 'smooth_pei'
  | 'engineering'
  | 'cool_plate'

export type MaterialType =
  | 'Bambu PLA Basic'
  | 'Bambu PLA Matte'
  | 'Bambu PLA Silk'
  | 'Bambu PLA-CF'
  | 'Bambu PETG Basic'
  | 'Bambu PETG-CF'
  | 'Bambu ABS'
  | 'Bambu ASA'
  | 'Bambu TPU 95A'
  | 'Bambu PA6-CF'
  | 'Bambu PC'
  | 'Generic PLA'
  | 'Generic PETG'

export type QualityLevel = 'draft' | 'standard' | 'fine' | 'extra_fine'

export type SupportType = 'none' | 'normal' | 'tree' | 'organic'

// ============================================================================
// Print Estimation
// ============================================================================

export interface PrintEstimate {
  time_minutes: number
  material_grams: number
  cost_usd: number
}

// ============================================================================
// 3MF Export
// ============================================================================

export interface ThreeMFProject {
  model: ThreeMFModel
  printSettings: PrintSettings
  thumbnail?: string
}

export interface ThreeMFModel {
  unit: 'millimeter'
  objects: ThreeMFObject[]
}

export interface ThreeMFObject {
  id: number
  name: string
  mesh: {
    vertices: [number, number, number][]
    triangles: [number, number, number][]
  }
  transform?: number[]
}

// ============================================================================
// API Responses
// ============================================================================

export interface AnalyzeResponse {
  analysis: string
  detectedSurface?: string
  estimatedDimensions?: Dimensions
}

export interface GenerateResponse {
  message: string
  designSpec?: DesignSpec
  stlUrl?: string
  threeMfUrl?: string
}

export interface ExportResponse {
  url: string
  filename: string
  format: 'stl' | '3mf' | 'step'
  fileSize: number
}
