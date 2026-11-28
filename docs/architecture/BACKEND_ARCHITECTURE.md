# Backend Architecture
- PostgreSQL is the durable source of truth.
- All application tables enable RLS and deny direct browser-role access by default.
- Edge Functions use server-side credentials only.
- Meta webhook endpoint authenticates GET with verification token and POST with raw-body HMAC signature.
- Message send fails closed until operator authorization is approved.
- Realtime and private Storage policies remain disabled until access control is documented and tested.
- No Supabase remote project, database, secrets, or function deployment was modified by this commit.
