import { createClient } from "npm:@supabase/supabase-js@2";
import { constantTimeEqual, corsHeaders, jsonResponse } from "../_shared/http.ts";
async function sha256Hex(value:string):Promise<string>{
  const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map(byte=>byte.toString(16).padStart(2,"0")).join("");
}
async function verifySignature(rawBody:string,signature:string|null,secret:string):Promise<boolean>{
  if(!signature?.startsWith("sha256="))return false;
  const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  const signed=await crypto.subtle.sign("HMAC",key,new TextEncoder().encode(rawBody));
  const expected=[...new Uint8Array(signed)].map(byte=>byte.toString(16).padStart(2,"0")).join("");
  return constantTimeEqual(signature.slice(7).toLowerCase(),expected);
}
Deno.serve(async request=>{
  const origin=request.headers.get("origin");
  if(request.method==="OPTIONS")return new Response("ok",{status:200,headers:corsHeaders(origin)});
  if(request.method==="GET"){
    const url=new URL(request.url),mode=url.searchParams.get("hub.mode"),token=url.searchParams.get("hub.verify_token"),challenge=url.searchParams.get("hub.challenge");
    const verifyToken=Deno.env.get("WHATSAPP_VERIFY_TOKEN");
    if(mode==="subscribe"&&verifyToken&&token&&challenge&&constantTimeEqual(token,verifyToken))
      return new Response(challenge,{status:200,headers:{"Content-Type":"text/plain"}});
    return jsonResponse({error:{code:"WEBHOOK_VERIFICATION_FAILED",message:"Verification rejected."}},403,origin);
  }
  if(request.method!=="POST")return jsonResponse({error:{code:"METHOD_NOT_ALLOWED"}},405,origin);
  const appSecret=Deno.env.get("WHATSAPP_APP_SECRET"),serviceKey=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"),supabaseUrl=Deno.env.get("SUPABASE_URL");
  if(!appSecret||!serviceKey||!supabaseUrl)return jsonResponse({error:{code:"WEBHOOK_NOT_CONFIGURED"}},503,origin);
  const rawBody=await request.text();
  if(rawBody.length>1_000_000)return jsonResponse({error:{code:"PAYLOAD_TOO_LARGE"}},413,origin);
  if(!await verifySignature(rawBody,request.headers.get("x-hub-signature-256"),appSecret))
    return jsonResponse({error:{code:"INVALID_SIGNATURE"}},401,origin);
  let payload:unknown;
  try{payload=JSON.parse(rawBody);}catch{return jsonResponse({error:{code:"INVALID_JSON"}},400,origin);}
  const supabase=createClient(supabaseUrl,serviceKey,{auth:{persistSession:false,autoRefreshToken:false}});
  const eventKey=await sha256Hex(rawBody);
  const {error}=await supabase.from("webhook_events").upsert({event_key:eventKey,payload},{onConflict:"event_key",ignoreDuplicates:true});
  if(error){console.error("Webhook persistence failed:",error.message);return jsonResponse({error:{code:"EVENT_PERSISTENCE_FAILED"}},500,origin);}
  return jsonResponse({received:true},200,origin);
});
