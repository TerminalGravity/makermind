/**
 * MakerMind Measurement System
 * 
 * Precision measurement tools for accurate 3D prints
 */

export interface Measurement {
  value: number      // in mm (internal standard)
  confidence: number // 0-1, how confident we are
  method: MeasurementMethod
}

export type MeasurementMethod = 
  | 'lidar'           // iPhone Pro LiDAR (most accurate)
  | 'arkit_depth'     // ARKit depth estimation
  | 'reference_object'// Using known-size reference (credit card, coin)
  | 'ai_estimation'   // Gemini spatial estimation
  | 'manual'          // User-provided

export interface ReferenceObject {
  name: string
  width_mm: number
  height_mm: number
  thickness_mm?: number
}

// Common reference objects for calibration
export const REFERENCE_OBJECTS: Record<string, ReferenceObject> = {
  credit_card: {
    name: 'Credit/Debit Card',
    width_mm: 85.6,
    height_mm: 53.98,
    thickness_mm: 0.76,
  },
  us_quarter: {
    name: 'US Quarter',
    width_mm: 24.26,
    height_mm: 24.26,
    thickness_mm: 1.75,
  },
  us_dollar_bill: {
    name: 'US Dollar Bill',
    width_mm: 156.1,
    height_mm: 66.3,
  },
  iphone_15_pro: {
    name: 'iPhone 15 Pro',
    width_mm: 70.6,
    height_mm: 146.6,
    thickness_mm: 8.25,
  },
  airpods_pro_case: {
    name: 'AirPods Pro Case',
    width_mm: 45.2,
    height_mm: 60.6,
    thickness_mm: 21.7,
  },
  apple_watch_45mm: {
    name: 'Apple Watch 45mm',
    width_mm: 38.0,
    height_mm: 45.0,
    thickness_mm: 10.7,
  },
  post_it_3x3: {
    name: '3x3 Post-it Note',
    width_mm: 76.2,
    height_mm: 76.2,
  },
  a4_paper: {
    name: 'A4 Paper',
    width_mm: 210,
    height_mm: 297,
  },
  letter_paper: {
    name: 'Letter Paper (US)',
    width_mm: 215.9,
    height_mm: 279.4,
  },
}

// Bambu Lab build volumes
export const BAMBU_BUILD_VOLUMES = {
  a1_mini: { x: 180, y: 180, z: 180 },
  a1: { x: 256, y: 256, z: 256 },
  p1s: { x: 256, y: 256, z: 256 },
  p1p: { x: 256, y: 256, z: 256 },
  x1: { x: 256, y: 256, z: 256 },
  x1_carbon: { x: 256, y: 256, z: 256 },
  x1e: { x: 256, y: 256, z: 256 },
}

export type BambuPrinter = keyof typeof BAMBU_BUILD_VOLUMES

export interface DesignConstraints {
  max_dimensions: { x: number; y: number; z: number }
  min_wall_thickness: number
  min_feature_size: number
  tolerance: number // for fitting parts
}

// Get constraints based on printer + material
export function getConstraints(
  printer: BambuPrinter,
  material: 'pla' | 'petg' | 'abs' | 'tpu' | 'pa' | 'pc'
): DesignConstraints {
  const volume = BAMBU_BUILD_VOLUMES[printer]
  
  const tolerances: Record<string, number> = {
    pla: 0.2,   // PLA has good dimensional accuracy
    petg: 0.25, // Slightly more shrinkage
    abs: 0.3,   // More shrinkage, needs adjustment
    tpu: 0.4,   // Flexible, needs more clearance
    pa: 0.3,    // Nylon shrinks
    pc: 0.35,   // Polycarbonate
  }

  return {
    max_dimensions: volume,
    min_wall_thickness: material === 'tpu' ? 1.2 : 0.8,
    min_feature_size: 0.4, // Based on 0.4mm nozzle
    tolerance: tolerances[material] || 0.2,
  }
}

// Calculate scale factor from reference object in image
export function calculateScaleFromReference(
  referencePixelWidth: number,
  referenceActualMM: number
): number {
  return referenceActualMM / referencePixelWidth
}

// Apply tolerance to fitting dimensions
export function applyFitTolerance(
  dimension_mm: number,
  fit_type: 'clearance' | 'press' | 'sliding',
  tolerance: number
): number {
  switch (fit_type) {
    case 'clearance':
      return dimension_mm + tolerance * 2 // Loose fit
    case 'press':
      return dimension_mm - tolerance * 0.5 // Tight interference fit
    case 'sliding':
      return dimension_mm + tolerance // Snug but movable
    default:
      return dimension_mm
  }
}

// Round to printable precision (0.1mm for Bambu)
export function roundToPrintable(mm: number): number {
  return Math.round(mm * 10) / 10
}

// Validate design fits on printer
export function validateFitsPrinter(
  design: { width: number; depth: number; height: number },
  printer: BambuPrinter
): { fits: boolean; orientation?: string; issues: string[] } {
  const volume = BAMBU_BUILD_VOLUMES[printer]
  const issues: string[] = []
  
  // Check default orientation
  if (design.width <= volume.x && design.depth <= volume.y && design.height <= volume.z) {
    return { fits: true, orientation: 'default', issues: [] }
  }
  
  // Try rotations
  const orientations = [
    { x: design.width, y: design.depth, z: design.height, name: 'default' },
    { x: design.width, y: design.height, z: design.depth, name: 'rotate_x_90' },
    { x: design.depth, y: design.width, z: design.height, name: 'rotate_z_90' },
    { x: design.height, y: design.width, z: design.depth, name: 'standing' },
  ]
  
  for (const o of orientations) {
    if (o.x <= volume.x && o.y <= volume.y && o.z <= volume.z) {
      return { fits: true, orientation: o.name, issues: [] }
    }
  }
  
  issues.push(`Design exceeds ${printer} build volume (${volume.x}×${volume.y}×${volume.z}mm)`)
  return { fits: false, issues }
}
