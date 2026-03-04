/**
 * MakerMind Auth Helpers
 * 
 * Simple auth utilities using Supabase
 */

import { supabase } from './supabase'
import type { User } from './database.types'

// ============================================================================
// Auth Functions
// ============================================================================

export async function signInWithEmail(email: string) {
  const { data, error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${window.location.origin}/auth/callback`,
    },
  })
  
  if (error) throw error
  return data
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export async function getSession() {
  const { data: { session }, error } = await supabase.auth.getSession()
  if (error) throw error
  return session
}

export async function getUser() {
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error) throw error
  return user
}

// ============================================================================
// Profile Functions
// ============================================================================

export async function getProfile(userId: string): Promise<User | null> {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single()
  
  if (error) {
    console.error('Error fetching profile:', error)
    return null
  }
  
  return data
}

export async function createProfile(userId: string, email: string | null): Promise<User | null> {
  const { data, error } = await supabase
    .from('users')
    .insert({
      id: userId,
      email,
      tier: 'free',
      designs_this_month: 0,
    })
    .select()
    .single()
  
  if (error) {
    console.error('Error creating profile:', error)
    return null
  }
  
  return data
}

export async function updateProfile(userId: string, updates: Partial<User>): Promise<User | null> {
  const { data, error } = await supabase
    .from('users')
    .update(updates)
    .eq('id', userId)
    .select()
    .single()
  
  if (error) {
    console.error('Error updating profile:', error)
    return null
  }
  
  return data
}

// ============================================================================
// Usage Limits
// ============================================================================

export async function checkDesignLimit(userId: string): Promise<boolean> {
  const { data, error } = await supabase.rpc('check_design_limit', { p_user_id: userId })
  
  if (error) {
    console.error('Error checking design limit:', error)
    return false
  }
  
  return data as boolean
}

export async function incrementDesignCount(userId: string): Promise<void> {
  const { error } = await supabase.rpc('increment_design_count', { p_user_id: userId })
  
  if (error) {
    console.error('Error incrementing design count:', error)
  }
}

export async function getUsageStats(userId: string) {
  const profile = await getProfile(userId)
  
  if (!profile) return null
  
  const limits = {
    free: 3,
    maker: Infinity,
    pro: Infinity,
  }
  
  return {
    tier: profile.tier,
    used: profile.designs_this_month,
    limit: limits[profile.tier],
    remaining: Math.max(0, limits[profile.tier] - profile.designs_this_month),
  }
}
