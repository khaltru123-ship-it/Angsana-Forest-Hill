// Publishable key aman di frontend selama RLS aktif. Jangan taruh secret key atau password di sini.
const SB_URL="https://ynmrurxfufopupmkjozb.supabase.co";
const SB_KEY="sb_publishable_FZUrKmnQS2jl5tkxQV-MEQ_z0hNAjGO";
const SB={
  async call(path,body){
    const r=await fetch(`${SB_URL}/rest/v1/${path}`,{method:body?"POST":"GET",headers:{apikey:SB_KEY,"Content-Type":"application/json",...(body&&!path.startsWith("rpc/")?{Prefer:"return=minimal"}:{})},body:body&&JSON.stringify(body)});
    if(!r.ok)throw new Error(await r.text());
    const t=await r.text();return t?JSON.parse(t):null;
  },
  ticket:p=>p+"-"+crypto.randomUUID().replace(/-/g,"").slice(0,12).toUpperCase()
};
