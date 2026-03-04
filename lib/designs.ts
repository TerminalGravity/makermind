/**
 * MakerMind Design Storage
 * 
 * CRUD operations for saved designs
 */

import { supabase } from './supabase'
import type { Design, Space } from './database.types'

// ============================================================================
// Spaces
// ============================================================================

export async function getSpaces(userId: string): Promise<Space[]> {
  const { data, error } = await supabase
    .from('spaces')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  
  if (error) {
    console.error('Error fetching spaces:', error)
    return []
  }
  
  return data
}

export async function createSpace(space: {
  userId: string
  name: string
  description?: string
  dimensions?: { width: number; depth: number; height?: number }
  material?: string
}): Promise<Space | null> {
  const { data, error } = await supabase
    .from('spaces')
    .insert({
      user_id: space.userId,
      name: space.name,
      description: space.description,
      dimensions: space.dimensions,
      material: space.material,
    })
    .select()
    .single()
  
  if (error) {
    console.error('Error creating space:', error)
    return null
  }
  
  return data
}

export async function deleteSpace(spaceId: string): Promise<boolean> {
  const { error } = await supabase
    .from('spaces')
    .delete()
    .eq('id', spaceId)
  
  if (error) {
    console.error('Error deleting space:', error)
    return false
  }
  
  return true
}

// ============================================================================
// Designs
// ============================================================================

export async function getDesigns(userId: string): Promise<Design[]> {
  const { data, error } = await supabase
    .from('designs')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  
  if (error) {
    console.error('Error fetching designs:', error)
    return []
  }
  
  return data
}

export async function getDesign(designId: string): Promise<Design | null> {
  const { data, error } = await supabase
    .from('designs')
    .select('*')
    .eq('id', designId)
    .single()
  
  if (error) {
    console.error('Error fetching design:', error)
    return null
  }
  
  return data
}

export async function createDesign(design: {
  userId: string
  spaceId?: string
  name: string
  template: string
  parameters: Record<string, unknown>
  dimensions: { width: number; depth: number; height: number }
  printSettings?: Record<string, unknown>
}): Promise<Design | null> {
  const { data, error } = await supabase
    .from('designs')
    .insert({
      user_id: design.userId,
      space_id: design.spaceId,
      name: design.name,
      template: design.template,
      parameters: design.parameters,
      dimensions: design.dimensions,
      print_settings: design.printSettings,
      status: 'draft',
    })
    .select()
    .single()
  
  if (error) {
    console.error('Error creating design:', error)
    return null
  }
  
  return data
}

export async function updateDesign(
  designId: string, 
  updates: Partial<Design>
): Promise<Design | null> {
  const { data, error } = await supabase
    .from('designs')
    .update(updates)
    .eq('id', designId)
    .select()
    .single()
  
  if (error) {
    console.error('Error updating design:', error)
    return null
  }
  
  return data
}

export async function deleteDesign(designId: string): Promise<boolean> {
  const { error } = await supabase
    .from('designs')
    .delete()
    .eq('id', designId)
  
  if (error) {
    console.error('Error deleting design:', error)
    return false
  }
  
  return true
}

// ============================================================================
// File URLs
// ============================================================================

export async function getDesignFileUrl(
  designId: string, 
  format: 'stl' | '3mf'
): Promise<string | null> {
  const design = await getDesign(designId)
  if (!design) return null
  
  return format === 'stl' ? design.stl_url : design.threemf_url
}
