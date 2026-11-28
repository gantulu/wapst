# System Architecture

```text
Browser (GitHub Pages)
  HTML / CSS / Vanilla JS / PWA
  Supabase JS client (public URL + publishable key only)
          |
          v
Supabase Edge Functions (Deno)
  webhook receiver (Meta signature verified)
  message send (currently fail-closed)
  authorized conversation APIs (not implemented)
          |
          +-- PostgreSQL (private RLS tables)
          +-- Storage (private media)
          +-- Realtime (after access policy)
          |
          v
Meta WhatsApp Cloud API
```

GitHub Pages is static hosting only. Supabase and Meta production configuration are separate operational deployments and are not changed by the Pages workflow.
