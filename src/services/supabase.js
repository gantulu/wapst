import { APP_CONFIG, isBackendConfigured } from "../core/config.js";
let client;
export function getSupabaseClient() {
  if (!isBackendConfigured) return null;
  if (!window.supabase?.createClient) throw new Error("Supabase JS SDK belum berhasil dimuat.");
  client ??= window.supabase.createClient(APP_CONFIG.supabaseUrl, APP_CONFIG.supabasePublishableKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  return client;
}
export async function invokeFunction(name, body) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Konfigurasi backend belum tersedia.");
  const { data, error } = await supabase.functions.invoke(name, { body });
  if (error) throw error;
  return data;
}
