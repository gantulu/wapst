const allowedOrigins=(Deno.env.get("ALLOWED_ORIGINS")??"").split(",").map(v=>v.trim()).filter(Boolean);
export function corsHeaders(origin:string|null):HeadersInit{
  const headers:Record<string,string>={"Access-Control-Allow-Headers":"authorization, apikey, content-type, x-hub-signature-256","Access-Control-Allow-Methods":"GET, POST, OPTIONS","Vary":"Origin"};
  if(origin&&allowedOrigins.includes(origin))headers["Access-Control-Allow-Origin"]=origin;
  return headers;
}
export function jsonResponse(body:unknown,status=200,origin:string|null=null):Response{
  return new Response(JSON.stringify(body),{status,headers:{"Content-Type":"application/json; charset=utf-8",...corsHeaders(origin)}});
}
export function constantTimeEqual(left:string,right:string):boolean{
  const a=new TextEncoder().encode(left),b=new TextEncoder().encode(right);
  if(a.length!==b.length)return false;let result=0;
  for(let i=0;i<a.length;i++)result|=a[i]^b[i];
  return result===0;
}
