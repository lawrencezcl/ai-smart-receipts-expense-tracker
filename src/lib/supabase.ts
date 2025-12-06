import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://vsqbtajhamlqqtxwszre.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZzcWJ0YWpoYW1scXF0eHdzenJlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI3NzY5MDAsImV4cCI6MjA3ODM1MjkwMH0.CNZ0Eyr_KpowozBHhiGxe9nsVV5OJucpYe-5ZxsSHBk";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Receipt {
  id: string;
  user_id: string;
  image_url: string;
  original_filename: string;
  file_size: number;
  mime_type: string;
  status: string;
  ocr_text: string;
  created_at: string;
  updated_at: string;
}

export interface Expense {
  id: string;
  user_id: string;
  receipt_id: string;
  merchant_name: string;
  amount: number;
  currency: string;
  category_id: string;
  expense_date: string;
  description: string;
  is_tax_deductible: boolean;
  tags: string[];
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  is_default: boolean;
}

export interface AIAnalysis {
  id: string;
  receipt_id: string;
  analysis_type: string;
  merchant_confidence: number;
  category_suggestion: string;
  category_confidence: number;
  tax_advice: string;
  budget_impact: string;
  savings_tips: string[];
  similar_transactions_count: number;
  spending_trend: string;
  is_premium: boolean;
  created_at: string;
}

export interface Payment {
  id: string;
  user_id: string;
  receipt_id: string;
  amount: number;
  currency: string;
  tx_hash: string;
  network: string;
  payer_address: string;
  status: string;
  feature_type: string;
  created_at: string;
}
