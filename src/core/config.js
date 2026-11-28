export const APP_CONFIG = Object.freeze({
  supabaseUrl: "",
  supabasePublishableKey: "",
  // Never place Meta credentials, Supabase secret keys, or service-role keys here.
});
export const isBackendConfigured = Boolean(APP_CONFIG.supabaseUrl && APP_CONFIG.supabasePublishableKey);
