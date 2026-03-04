/**
 * Bambu Lab Integration
 * 
 * 3MF export with Bambu Studio compatible settings
 */

export interface BambuPrintSettings {
  printer: BambuPrinter
  plate: 'textured_pei' | 'smooth_pei' | 'engineering' | 'cool_plate'
  material: BambuMaterial
  quality: 'draft' | 'standard' | 'fine' | 'extra_fine'
  infill: number // 0-100
  supports: 'none' | 'normal' | 'tree' | 'organic'
  brim: boolean
}

export type BambuPrinter = 
  | 'Bambu Lab A1 mini'
  | 'Bambu Lab A1'
  | 'Bambu Lab P1S'
  | 'Bambu Lab P1P'
  | 'Bambu Lab X1'
  | 'Bambu Lab X1-Carbon'
  | 'Bambu Lab X1E'

export type BambuMaterial =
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

// Layer heights for quality presets (in mm)
export const QUALITY_LAYER_HEIGHTS = {
  draft: 0.28,
  standard: 0.20,
  fine: 0.12,
  extra_fine: 0.08,
}

// Recommended settings per use case
export const RECOMMENDED_SETTINGS: Record<string, Partial<BambuPrintSettings>> = {
  functional_part: {
    material: 'Bambu PETG Basic',
    quality: 'standard',
    infill: 40,
    supports: 'tree',
  },
  decorative: {
    material: 'Bambu PLA Matte',
    quality: 'fine',
    infill: 15,
    supports: 'none',
  },
  snap_fit: {
    material: 'Bambu PETG Basic',
    quality: 'standard',
    infill: 30,
    supports: 'none',
  },
  flexible: {
    material: 'Bambu TPU 95A',
    quality: 'standard',
    infill: 20,
    supports: 'none',
  },
  high_strength: {
    material: 'Bambu PA6-CF',
    quality: 'standard',
    infill: 50,
    supports: 'tree',
  },
  organizer: {
    material: 'Bambu PLA Basic',
    quality: 'draft',
    infill: 15,
    supports: 'none',
  },
}

// 3MF file structure
export interface ThreeMFProject {
  model: ThreeMFModel
  printSettings: BambuPrintSettings
  thumbnail?: string // base64 PNG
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
  transform?: number[] // 4x4 matrix
}

/**
 * Generate 3MF XML content
 */
export function generate3MFModelXML(model: ThreeMFModel): string {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">
  <resources>
`

  for (const obj of model.objects) {
    xml += `    <object id="${obj.id}" name="${obj.name}" type="model">
      <mesh>
        <vertices>
`
    for (const [x, y, z] of obj.mesh.vertices) {
      xml += `          <vertex x="${x.toFixed(4)}" y="${y.toFixed(4)}" z="${z.toFixed(4)}" />\n`
    }
    xml += `        </vertices>
        <triangles>
`
    for (const [v1, v2, v3] of obj.mesh.triangles) {
      xml += `          <triangle v1="${v1}" v2="${v2}" v3="${v3}" />\n`
    }
    xml += `        </triangles>
      </mesh>
    </object>
`
  }

  xml += `  </resources>
  <build>
`
  for (const obj of model.objects) {
    xml += `    <item objectid="${obj.id}" />\n`
  }
  xml += `  </build>
</model>`

  return xml
}

/**
 * Generate Bambu Studio project settings
 */
export function generateBambuConfigXML(settings: BambuPrintSettings): string {
  const layerHeight = QUALITY_LAYER_HEIGHTS[settings.quality]
  
  return `<?xml version="1.0" encoding="UTF-8"?>
<config>
  <plate>
    <metadata key="printer_settings_id" value="${settings.printer}" />
    <metadata key="print_settings_id" value="${settings.quality}_${layerHeight}mm" />
    <metadata key="filament_settings_id" value="${settings.material}" />
  </plate>
  <settings>
    <setting key="layer_height" value="${layerHeight}" />
    <setting key="sparse_infill_density" value="${settings.infill}%" />
    <setting key="support_type" value="${settings.supports}" />
    <setting key="brim_type" value="${settings.brim ? 'outer_only' : 'no_brim'}" />
    <setting key="plate_type" value="${settings.plate}" />
  </settings>
</config>`
}

/**
 * Estimate print time and material usage
 */
export function estimatePrint(
  volumeMM3: number,
  settings: BambuPrintSettings
): { time_minutes: number; material_grams: number; cost_usd: number } {
  const layerHeight = QUALITY_LAYER_HEIGHTS[settings.quality]
  
  // Rough estimation based on typical print speeds
  const baseSpeedMM3perMin = 150 // mm³/min at standard settings
  const qualityMultiplier = {
    draft: 1.5,
    standard: 1.0,
    fine: 0.6,
    extra_fine: 0.35,
  }
  
  const effectiveSpeed = baseSpeedMM3perMin * qualityMultiplier[settings.quality]
  const infillVolume = volumeMM3 * (settings.infill / 100) * 0.8 // 80% of infill is actual material
  const shellVolume = volumeMM3 * 0.2 // Rough estimate for shells
  const totalVolume = infillVolume + shellVolume
  
  const time_minutes = Math.ceil(totalVolume / effectiveSpeed)
  
  // Material calculation (PLA density ~1.24 g/cm³)
  const densityGperMM3 = 0.00124
  const material_grams = Math.ceil(totalVolume * densityGperMM3)
  
  // Cost estimate ($20/kg average for Bambu filament)
  const costPerGram = 0.02
  const cost_usd = Math.round(material_grams * costPerGram * 100) / 100
  
  return { time_minutes, material_grams, cost_usd }
}

/**
 * Get recommended settings for a design type
 */
export function getRecommendedSettings(
  useCase: keyof typeof RECOMMENDED_SETTINGS,
  printer: BambuPrinter = 'Bambu Lab P1S'
): BambuPrintSettings {
  const base = RECOMMENDED_SETTINGS[useCase] || RECOMMENDED_SETTINGS.functional_part
  
  return {
    printer,
    plate: 'textured_pei',
    material: 'Bambu PLA Basic',
    quality: 'standard',
    infill: 20,
    supports: 'none',
    brim: false,
    ...base,
  }
}
