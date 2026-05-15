import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Lead {
  id?: string;
  name: string;
  phone: string;
  environment: string;
  description: string;
  created_at?: string;
}

export async function saveLead(lead: Omit<Lead, 'id' | 'created_at'>): Promise<boolean> {
  try {
    const { error } = await supabase.from('leads').insert([lead]);
    if (error) throw error;
    return true;
  } catch {
    const existing = JSON.parse(localStorage.getItem('woodmodern_leads') || '[]');
    existing.push({ ...lead, id: crypto.randomUUID(), created_at: new Date().toISOString() });
    localStorage.setItem('woodmodern_leads', JSON.stringify(existing));
    return true;
  }
}
