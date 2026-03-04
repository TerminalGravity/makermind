/**
 * Supabase Database Types
 * 
 * Generated types for MakerMind database schema
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string | null
          created_at: string
          updated_at: string
          tier: 'free' | 'maker' | 'pro'
          designs_this_month: number
          printer_model: string | null
          settings: Json | null
        }
        Insert: {
          id?: string
          email?: string | null
          created_at?: string
          updated_at?: string
          tier?: 'free' | 'maker' | 'pro'
          designs_this_month?: number
          printer_model?: string | null
          settings?: Json | null
        }
        Update: {
          id?: string
          email?: string | null
          created_at?: string
          updated_at?: string
          tier?: 'free' | 'maker' | 'pro'
          designs_this_month?: number
          printer_model?: string | null
          settings?: Json | null
        }
      }
      spaces: {
        Row: {
          id: string
          user_id: string
          name: string
          description: string | null
          created_at: string
          dimensions: Json | null
          material: string | null
          thumbnail_url: string | null
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          description?: string | null
          created_at?: string
          dimensions?: Json | null
          material?: string | null
          thumbnail_url?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          description?: string | null
          created_at?: string
          dimensions?: Json | null
          material?: string | null
          thumbnail_url?: string | null
        }
      }
      designs: {
        Row: {
          id: string
          user_id: string
          space_id: string | null
          name: string
          template: string
          parameters: Json
          dimensions: Json
          created_at: string
          updated_at: string
          stl_url: string | null
          threemf_url: string | null
          thumbnail_url: string | null
          print_settings: Json | null
          status: 'draft' | 'generated' | 'printed'
        }
        Insert: {
          id?: string
          user_id: string
          space_id?: string | null
          name: string
          template: string
          parameters: Json
          dimensions: Json
          created_at?: string
          updated_at?: string
          stl_url?: string | null
          threemf_url?: string | null
          thumbnail_url?: string | null
          print_settings?: Json | null
          status?: 'draft' | 'generated' | 'printed'
        }
        Update: {
          id?: string
          user_id?: string
          space_id?: string | null
          name?: string
          template?: string
          parameters?: Json
          dimensions?: Json
          created_at?: string
          updated_at?: string
          stl_url?: string | null
          threemf_url?: string | null
          thumbnail_url?: string | null
          print_settings?: Json | null
          status?: 'draft' | 'generated' | 'printed'
        }
      }
      conversations: {
        Row: {
          id: string
          user_id: string
          design_id: string | null
          messages: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          design_id?: string | null
          messages: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          design_id?: string | null
          messages?: Json
          created_at?: string
          updated_at?: string
        }
      }
      usage_logs: {
        Row: {
          id: string
          user_id: string
          action: string
          tokens_used: number | null
          cost_usd: number | null
          created_at: string
          metadata: Json | null
        }
        Insert: {
          id?: string
          user_id: string
          action: string
          tokens_used?: number | null
          cost_usd?: number | null
          created_at?: string
          metadata?: Json | null
        }
        Update: {
          id?: string
          user_id?: string
          action?: string
          tokens_used?: number | null
          cost_usd?: number | null
          created_at?: string
          metadata?: Json | null
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      user_tier: 'free' | 'maker' | 'pro'
      design_status: 'draft' | 'generated' | 'printed'
    }
  }
}

// Helper types
export type User = Database['public']['Tables']['users']['Row']
export type Space = Database['public']['Tables']['spaces']['Row']
export type Design = Database['public']['Tables']['designs']['Row']
export type Conversation = Database['public']['Tables']['conversations']['Row']
export type UsageLog = Database['public']['Tables']['usage_logs']['Row']
