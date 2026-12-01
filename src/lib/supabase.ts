import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Lang, ServiceCode } from '../types';

export interface AppointmentRequestInput {
  name: string;
  email: string;
  serviceCode: ServiceCode;
  serviceLabel: string;
  message: string;
  lang: Lang;
}

const rawUrl = (import.meta.env.VITE_SUPABASE_URL ?? '')
  .trim()
  .replace(/\/rest\/v1\/?$/i, '')
  .replace(/\/+$/, '');
const rawAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim();

function isValidHttpsUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

let cachedClient: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return (
    isValidHttpsUrl(rawUrl) &&
    rawAnonKey.length >= 20 &&
    !rawAnonKey.startsWith('http') &&
    !rawAnonKey.startsWith('sb_secret_')
  );
}

function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!cachedClient) {
    cachedClient = createClient(rawUrl, rawAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }
  return cachedClient;
}

export async function saveAppointmentRequest(
  input: AppointmentRequestInput
): Promise<void> {
  const client = getSupabaseClient();
  if (!client) {
    throw new Error('Supabase client is not configured');
  }

  const { error } = await client.from('appointment_requests').insert({
    name: input.name,
    email: input.email,
    service_code: input.serviceCode,
    service_label: input.serviceLabel.slice(0, 160),
    message: input.message,
    lang: input.lang,
    status: 'new',
  });

  if (error) {
    throw new Error(error.message || 'Supabase insert failed');
  }
}
