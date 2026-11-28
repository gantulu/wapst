import { corsHeaders, jsonResponse } from "../_shared/http.ts";
Deno.serve(async request=>{
  const origin=request.headers.get("origin");
  if(request.method==="OPTIONS")return new Response("ok",{status:200,headers:corsHeaders(origin)});
  if(request.method!=="POST")return jsonResponse({error:{code:"METHOD_NOT_ALLOWED"}},405,origin);
  // Fail closed: a public static app has no approved secure operator credential
  // delivery mechanism. Never embed a shared key in frontend code or accept the
  // public Supabase publishable key as authorization for private messaging.
  return jsonResponse({error:{
    code:"OPERATOR_ACCESS_POLICY_NOT_CONFIGURED",
    message:"Message sending is disabled until an operator access policy is approved and configured."
  }},503,origin);
});
