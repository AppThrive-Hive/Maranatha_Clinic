import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      patients: {
        Row: {
          id: number
          patient_id: string
          full_name: string
          date_of_birth: string
          gender: 'Male' | 'Female' | 'Other'
          phone: string | null
          email: string | null
          province: string | null
          llg: string | null
          medical_history: string | null
          residential_address: string | null
          marital_status: 'married' | 'divorced' | 'single' | 'separated' | null
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          registration_date: string
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['patients']['Row'], 'id' | 'registration_date' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['patients']['Insert']>
      }
      doctors: {
        Row: {
          id: number
          doctor_id: string
          full_name: string
          specialization: string | null
          phone: string | null
          email: string | null
          license_number: string | null
          department: string | null
          status: 'active' | 'inactive' | 'on_leave'
          working_hours: Record<string, string> | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['doctors']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['doctors']['Insert']>
      }
      appointments: {
        Row: {
          id: number
          appointment_id: string
          patient_id: string
          doctor_id: string
          appointment_date: string
          appointment_time: string
          duration_minutes: number
          status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled' | 'no_show'
          visit_type: string
          symptoms: string | null
          diagnosis: string | null
          treatment_notes: string | null
          prescription: string | null
          follow_up_date: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['appointments']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['appointments']['Insert']>
      }
      medicines: {
        Row: {
          id: number
          medicine_id: string
          name: string
          generic_name: string | null
          category: string | null
          dosage_form: string | null
          strength: string | null
          manufacturer: string | null
          batch_number: string | null
          expiry_date: string | null
          stock_quantity: number
          unit_price: number | null
          reorder_level: number
          supplier: string | null
          description: string | null
          is_prescription_only: boolean
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['medicines']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['medicines']['Insert']>
      }
      transactions: {
        Row: {
          id: number
          transaction_id: string
          patient_id: string
          appointment_id: string | null
          transaction_type: 'consultation_fee' | 'medication' | 'procedure' | 'test' | 'other'
          amount: number
          payment_method: 'cash' | 'card' | 'bank_transfer' | 'insurance' | 'other' | null
          payment_status: 'pending' | 'paid' | 'partially_paid' | 'cancelled' | 'refunded'
          description: string | null
          receipt_number: string | null
          transaction_date: string
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['transactions']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['transactions']['Insert']>
      }
    }
  }
}