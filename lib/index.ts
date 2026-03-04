// MakerMind Library
// Clean exports for all utilities

// Re-export selectively to avoid conflicts
export * from './supabase'
export * from './auth'
export * from './designs'
export * from './demo'

// Export Bambu utilities
export {
  type BambuPrintSettings,
  type BambuPrinter,
  type BambuMaterial,
  QUALITY_LAYER_HEIGHTS,
  RECOMMENDED_SETTINGS,
  generate3MFModelXML,
  generateBambuConfigXML,
  estimatePrint,
  getRecommendedSettings,
} from './bambu'

// Export measurement utilities
export {
  type Measurement,
  type MeasurementMethod,
  type ReferenceObject,
  REFERENCE_OBJECTS,
  BAMBU_BUILD_VOLUMES,
  getConstraints,
  calculateScaleFromReference,
  applyFitTolerance,
  roundToPrintable,
  validateFitsPrinter,
} from './measurements'
