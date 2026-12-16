import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
Deno.serve(async req=>{
  if(req.method==="OPTIONS")return new Response("ok",{headers:cors});
  if(req.method!=="POST")return json({error:"Method not allowed"},405);
  try{
    const body=await req.json();
    const fields=["name","email","title","details"];
    if(fields.some(k=>typeof body[k]!=="string"||!body[k].trim()))return json({error:"Please complete all required fields."},400);
    if(body.name.length>120||body.email.length>254||body.title.length>180||body.details.length>8000)return json({error:"One or more fields are too long."},400);
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email))return json({error:"Enter a valid email address."},400);
    if(body.website)return json({ok:true}); // honeypot
    const url=Deno.env.get("SUPABASE_URL")!,key=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const admin=createClient(url,key,{auth:{persistSession:false}});
    const reference="PS-"+new Date().getFullYear()+"-"+crypto.randomUUID().slice(0,8).toUpperCase();
    const {error}=await admin.from("project_requests").insert({reference,customer_name:body.name.trim(),email:body.email.trim(),phone:body.phone||null,country:body.country||null,institution:body.institution||null,title:body.title.trim(),category:body.category||"Other",requirements:body.details.trim(),preferred_platform:body.platform||null,budget:body.budget||null,requested_delivery:body.deadline||null,status:"new"});
    if(error){console.error(error);return json({error:"We couldn't save your request. Please try again later."},500)}
    return json({ok:true,reference});
  }catch(e){console.error(e);return json({error:"Invalid request."},400)}
});